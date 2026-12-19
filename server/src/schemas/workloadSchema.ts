import { z } from "zod";

export const WorkloadSchema = z.object({

  provider: z.string().min(1),

  model: z.string().min(1),

  requestsPerMonth: z.number().positive(),

  inputTokens: z.number().positive(),

  outputTokens: z.number().nonnegative(),

  taskType: z.string().min(1),

  qualityRequirement: z.enum([
    "Must stay frontier",
    "Good enough is fine",
    "Cheapest that works"
  ]),

  repeatedPrefix: z.number().min(0).max(100),

  batchEligible: z.number().min(0).max(100),

  inferredFields: z.array(z.string())

});


export type ExtractedWorkload =
  z.infer<typeof WorkloadSchema>;