import { models } from "../config/model.js";

import type { ModelPricing } from "../config/model.js";

import type { Workload } from "./costCalculator.js";

import { calculateCurrentCost } from "./costCalculator.js";


interface RoutingOptions {
  simpleTrafficShare: number;
}


export function calculateRoutingSavings(
  workload: Workload,
  originalPricing: ModelPricing,
  remainingCost: number,

  options: RoutingOptions = {
    simpleTrafficShare: 0.7
  }
) {

  if (
    workload.qualityRequirement === "Must stay frontier"
  ) {
    return {
      supported: false,
      savings: 0
    };
  }

  const share = Math.min(
    1,
    Math.max(0, options.simpleTrafficShare)
  );

  const smallModels = models.filter(
    model => model.qualityTier === "small"
  );

  if (!smallModels.length) {
    return {
      supported: false,
      savings: 0
    };
  }

  const cheapestModel = smallModels
    .map(model => ({
      model,

      cost: calculateCurrentCost(
        workload,
        model
      ).totalCost
    }))
    .sort((a, b) => a.cost - b.cost)[0];

  if (!cheapestModel) {
    return {
      supported: false,
      savings: 0
    };
  }

  const originalFullCost =
    calculateCurrentCost(
      workload,
      originalPricing
    ).totalCost;

  if (originalFullCost <= 0) {
    return {
      supported: false,
      savings: 0
    };
  }

  const savingsRatio = Math.max(
    0,
    1 - cheapestModel.cost / originalFullCost
  );

  return {
    supported: true,

    savings: remainingCost * share * savingsRatio,

    routedTo: cheapestModel.model.name,

    simpleTrafficShare: share
  };
}