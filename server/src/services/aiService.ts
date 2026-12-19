import { GoogleGenAI } from "@google/genai";

import {
  WorkloadSchema,
  type ExtractedWorkload
} from "../schemas/workloadSchema.js";


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});


export async function extractWorkload(
  description: string
): Promise<ExtractedWorkload> {

  const prompt = `

You are a workload extraction assistant for TokenWise.

Extract LLM workload information from the user's description.

Return ONLY valid JSON.

Required fields:

{
  "provider": "string",
  "model": "string",
  "requestsPerMonth": number,
  "inputTokens": number,
  "outputTokens": number,
  "taskType": "string",
  "qualityRequirement": "Must stay frontier | Good enough is fine | Cheapest that works",
  "repeatedPrefix": number,
  "batchEligible": number,
  "inferredFields": []
}

Rules:

1. Never invent exact usage values.

2. If a numeric value is missing, use a reasonable
   default and add its field name to inferredFields.

3. Use supported provider names:
   OpenAI, Anthropic, Google, Mistral,
   DeepSeek, Groq/Together.

4. Keep model names as close to the user's description
   as possible.

5. Percentages must be between 0 and 100.

6. If quality is not specified, use
   "Good enough is fine".

7. Infer task type from the description.

8. Add every inferred field to inferredFields.

9. Never silently discard user-provided information.

10. Do not include markdown formatting.

User description:

${description}

`;


  const response = await ai.models.generateContent({

    model: "gemini-3.1-flash-lite",

    contents: prompt,

    config: {
      responseMimeType: "application/json",
      maxOutputTokens: 500
    }

  });


  const responseText = response.text;

  if (!responseText) {
    throw new Error("Gemini returned an empty response");
  }


  const parsed = JSON.parse(responseText);

  return WorkloadSchema.parse(parsed);

}