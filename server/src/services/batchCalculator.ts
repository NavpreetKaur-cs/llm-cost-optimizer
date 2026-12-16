import type { ModelPricing } from "../config/model.js";

import type { Workload } from "./costCalculator.js";


export function calculateBatchSavings(
  workload: Workload,
  pricing: ModelPricing,
  remainingCost: number
) {

  if (pricing.batchDiscount === undefined) {
    return {
      supported: false,
      savings: 0
    };
  }

  const eligiblePercentage =
    Math.min(
      100,
      Math.max(0, workload.batchEligible)
    ) / 100;

  const eligibleCost =
    remainingCost * eligiblePercentage;

  const savings =
    eligibleCost * pricing.batchDiscount;

  return {
    supported: true,
    savings
  };
}