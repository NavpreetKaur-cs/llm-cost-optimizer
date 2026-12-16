import type { ModelPricing } from "../config/model.ts";

export interface Workload {
  id: string;
  provider: string;
  model: string;

  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;

  taskType: string;
  qualityRequirement: string;

  repeatedPrefix: number;
  batchEligible: number;

  inferredFields?: string[];
}

export function calculateCurrentCost(
  workload: Workload,
  pricing: ModelPricing
) {

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const inputCost =
    (totalInputTokens * pricing.inputPrice) / 1_000_000;

  const outputCost =
    (totalOutputTokens * pricing.outputPrice) / 1_000_000;

  return {
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost
  };
}