import type { ModelPricing } from "../config/model.js";

import type { Workload } from "./costCalculator.js";


export function calculateCachingSavings(
  workload: Workload,
  pricing: ModelPricing
) {

  if (
    pricing.cacheReadPrice === undefined || pricing.cacheMinTokens === undefined
  ) {
    return {
      supported: false,
      savings: 0,
      eligibleTokens: 0
    };
  }

  const repeatedTokensPerRequest =
    workload.inputTokens *
    (workload.repeatedPrefix / 100);

  if (
    repeatedTokensPerRequest < pricing.cacheMinTokens
  ) {
    return {
      supported: true,
      savings: 0,
      eligibleTokens: 0
    };
  }

  const totalRepeatedTokens =
    repeatedTokensPerRequest *
    workload.requestsPerMonth;

  const regularCost =
    (totalRepeatedTokens * pricing.inputPrice) /
    1_000_000;

  const cacheReadCost =
    (totalRepeatedTokens * pricing.cacheReadPrice) /
    1_000_000;

  // Simplified estimate: one cache write per request.

  const cacheWriteCost = pricing.cacheWritePrice !== undefined
    ? (
        totalRepeatedTokens *
        pricing.cacheWritePrice
      ) / 1_000_000
    : 0;

  const savings = Math.max(
    0,
    regularCost - cacheReadCost - cacheWriteCost
  );

  return {
    supported: true,
    savings,
    eligibleTokens: totalRepeatedTokens
  };
}