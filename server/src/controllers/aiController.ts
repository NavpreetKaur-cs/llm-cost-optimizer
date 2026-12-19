import type {
  Request,
  Response
} from "express";

import { randomUUID } from "node:crypto";

import { extractWorkload } from "../services/aiService.js";

import {
  reserveBudget,
  settleBudget,
  releaseBudget
} from "../services/usageLedger.js";


const INPUT_PRICE = 0.25;
const OUTPUT_PRICE = 1.5;

const MAX_OUTPUT_TOKENS = 500;

const MAX_INPUT_LENGTH = 3000;


export async function extractWorkloadController(
  req: Request,
  res: Response
) {

  let reservation = 0;

  try {

    const { description } = req.body;


    if (
      typeof description !== "string" ||
      !description.trim()
    ) {

      return res.status(400).json({
        message: "Description is required"
      });

    }


    if (description.length > MAX_INPUT_LENGTH) {

      return res.status(400).json({
        message: "Maximum description length is 3000 characters"
      });

    }


    // Conservative token estimate.

    const estimatedInputTokens =
      Math.ceil(description.length / 4) + 1000;


    reservation = (
      estimatedInputTokens * INPUT_PRICE +
      MAX_OUTPUT_TOKENS * OUTPUT_PRICE
    ) / 1_000_000;


    await reserveBudget(reservation);


    const workload = await extractWorkload(description);


    // Conservative estimated charge.
    // Replace with actual Gemini usage metadata
    // when accurate reconciliation is implemented.

    await settleBudget(
      reservation,
      reservation
    );

    reservation = 0;


    return res.json({

      workload: {
        id: randomUUID(),
        ...workload
      },

      inferredFields: workload.inferredFields

    });


  } catch (error) {

    if (reservation > 0) {
      await releaseBudget(reservation);
    }


    const message =
      error instanceof Error
        ? error.message
        : "AI extraction failed";


    const status = message.includes("spending limit")
      ? 429
      : 500;


    return res.status(status).json({
      message
    });

  }

}