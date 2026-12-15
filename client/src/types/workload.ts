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
}