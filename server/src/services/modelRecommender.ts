import {
  models,
  type ModelPricing
} from "../config/model.js";

import {
  calculateCurrentCost,
  type Workload
} from "./costCalculator.js";


function getAllowedTiers(requirement: string) {

  if (requirement === "Must stay frontier") {
    return ["frontier"];
  }

  if (requirement === "Good enough is fine") {
    return ["frontier", "mid"];
  }

  return ["frontier", "mid", "small"];
}


export function recommendModels(
  workload: Workload,
  availableModels: ModelPricing[] = models
) {

  const currentModel = availableModels.find(
    model => model.id === workload.model
  );

  if (!currentModel) {
    throw new Error("Current model pricing not found");
  }

  const currentCost = calculateCurrentCost(
    workload,
    currentModel
  ).totalCost;

  const allowedTiers = getAllowedTiers(
    workload.qualityRequirement
  );

  return availableModels

    .filter(model =>
      allowedTiers.includes(model.qualityTier)
    )

    .filter(model =>
      model.id !== currentModel.id
    )

    .map(model => {

      const cost = calculateCurrentCost(
        workload,
        model
      ).totalCost;

      return {
        ...model,

        monthlyCost: cost,

        monthlySavings: currentCost - cost,

        savingsPercentage:
          currentCost > 0
            ? ((currentCost - cost) / currentCost) * 100
            : 0
      };

    })

    .filter(model =>
      model.monthlySavings > 0
    )

    .sort((a, b) =>
      a.monthlyCost - b.monthlyCost
    )

    .slice(0, 3);
}