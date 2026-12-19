import { Router } from "express";

import rateLimit from "express-rate-limit";

import {
  extractWorkloadController
} from "../controllers/aiController.js";


const router = Router();


const aiLimiter = rateLimit({

  windowMs: 15 * 60 * 1000,

  limit: 10,

  standardHeaders: "draft-8",

  legacyHeaders: false,

  message: {
    message: "Too many AI requests. Try again later."
  }

});


router.post(
  "/extract-workload",
  aiLimiter,
  extractWorkloadController
);


export default router;