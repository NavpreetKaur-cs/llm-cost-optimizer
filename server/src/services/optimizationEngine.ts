import { models } from "../config/model.js";

import {
  calculateCurrentCost,
  type Workload
} from "./costCalculator.js";

import { recommendModels } from "./modelRecommender.js";

import { calculateCachingSavings } from "./cachingCalculator.js";

import { calculateBatchSavings } from "./batchCalculator.js";

import { calculateRoutingSavings } from "./routingCalculator.js";


interface OptimizationOptions {
  simpleTrafficShare: number;
  committedCapacityDiscount: number;
}


export function optimizeWorkload(
  workload: Workload,

  options: OptimizationOptions = {
    simpleTrafficShare: 0.7,
    committedCapacityDiscount: 0.2
  }
) {

  const currentModel = models.find(
    model => model.id === workload.model
  );

  if (!currentModel) {
    throw new Error("Current model not found");
  }

  const currentCost = calculateCurrentCost(
    workload,
    currentModel
  ).totalCost;

  let remainingCost = currentCost;

  const steps: Record<string, number> = {};


  // STEP 1: MODEL DOWNGRADE

  const recommendations = recommendModels(workload);

  const cheapestRecommendation = recommendations[0];

  let selectedModel = currentModel;

  if (cheapestRecommendation) {

    remainingCost = Math.min(
      remainingCost,
      cheapestRecommendation.monthlyCost
    );

    if (
      cheapestRecommendation.monthlyCost < currentCost
    ) {
      selectedModel = cheapestRecommendation;
    }
  }

  steps.modelDowngrade =
    currentCost - remainingCost;


  // STEP 2: PROMPT CACHING

  const caching = calculateCachingSavings(
    workload,
    selectedModel
  );

  const cacheSavings = Math.min(
    remainingCost,
    caching.savings
  );

  remainingCost -= cacheSavings;

  steps.caching = cacheSavings;


  // STEP 3: BATCH PROCESSING

  const batch = calculateBatchSavings(
    workload,
    selectedModel,
    remainingCost
  );

  const batchSavings = Math.min(
    remainingCost,
    batch.savings
  );

  remainingCost -= batchSavings;

  steps.batch = batchSavings;


  // STEP 4: INTELLIGENT ROUTING

  const routing = calculateRoutingSavings(
    workload,
    selectedModel,
    remainingCost,
    {
      simpleTrafficShare: options.simpleTrafficShare
    }
  );

  const routingSavings = Math.min(
    remainingCost,
    routing.savings
  );

  remainingCost -= routingSavings;

  steps.routing = routingSavings;


  // STEP 5: COMMITTED CAPACITY

  const discount = Math.min(
    1,
    Math.max(0, options.committedCapacityDiscount)
  );

  const committedSavings =
    remainingCost * discount;

  remainingCost -= committedSavings;

  steps.committedCapacity = committedSavings;


  // FINAL RESULT

  const totalSavings =
    currentCost - remainingCost;

  const savingsPercentage =
    currentCost > 0
      ? (totalSavings / currentCost) * 100
      : 0;


  return {

    currentCost,

    optimizedCost: remainingCost,

    totalSavings,

    savingsPercentage,

    selectedModel: selectedModel.name,

    steps,

    recommendations,

    cachingSupported: caching.supported,

    batchSupported: batch.supported,

    routingSupported: routing.supported

  };
}