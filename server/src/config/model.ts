export interface ModelPricing {
  id: string;
  provider: string;
  name: string;

  inputPrice: number;
  outputPrice: number;

  cacheReadPrice?: number;
  cacheWritePrice?: number;
  cacheMinTokens?: number;

  batchDiscount?: number;

  qualityTier: "frontier" | "mid" | "small";
}

export const models: ModelPricing[] = [

  // OPENAI

  {
    id: "gpt-6.3-astra",
    provider: "OpenAI",
    name: "GPT-6.3 Astra",
    inputPrice: 8,
    outputPrice: 40,
    cacheReadPrice: 0.4,
    cacheWritePrice: 10,
    cacheMinTokens: 1024,
    batchDiscount: 0.5,
    qualityTier: "frontier"
  },

  {
    id: "gpt-6.2-sol",
    provider: "OpenAI",
    name: "GPT-6.2 Sol",
    inputPrice: 2,
    outputPrice: 10,
    cacheReadPrice: 0.1,
    cacheWritePrice: 2.5,
    cacheMinTokens: 1024,
    batchDiscount: 0.5,
    qualityTier: "mid"
  },

  {
    id: "gpt-6-luna",
    provider: "OpenAI",
    name: "GPT-6 Luna",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cacheReadPrice: 0.01,
    cacheWritePrice: 0.125,
    cacheMinTokens: 1024,
    batchDiscount: 0.5,
    qualityTier: "small"
  },


  // ANTHROPIC

  {
    id: "claude-fable-5.2",
    provider: "Anthropic",
    name: "Claude Fable 5.2",
    inputPrice: 8,
    outputPrice: 40,
    cacheReadPrice: 0.2,
    cacheWritePrice: 10,
    cacheMinTokens: 1024,
    batchDiscount: 0.5,
    qualityTier: "frontier"
  },

  {
    id: "claude-opus-5.5",
    provider: "Anthropic",
    name: "Claude Opus 5.5",
    inputPrice: 4,
    outputPrice: 20,
    cacheReadPrice: 0.2,
    cacheWritePrice: 5,
    cacheMinTokens: 1024,
    batchDiscount: 0.5,
    qualityTier: "mid"
  },

  {
    id: "claude-haiku-5.5",
    provider: "Anthropic",
    name: "Claude Haiku 5.5",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cacheReadPrice: 0.01,
    cacheWritePrice: 0.125,
    cacheMinTokens: 1024,
    batchDiscount: 0.5,
    qualityTier: "small"
  },


  // GOOGLE

  {
    id: "gemini-3.1-pro",
    provider: "Google",
    name: "Gemini 3.1 Pro",
    inputPrice: 2,
    outputPrice: 12,
    cacheReadPrice: 0.2,
    qualityTier: "frontier"
  },

  {
    id: "gemini-3.5-flash",
    provider: "Google",
    name: "Gemini 3.5 Flash",
    inputPrice: 2.7,
    outputPrice: 16.2,
    qualityTier: "mid"
  },

  {
    id: "gemini-3.1-flash-lite",
    provider: "Google",
    name: "Gemini 3.1 Flash-Lite",
    inputPrice: 0.45,
    outputPrice: 2.7,
    qualityTier: "small"
  },


  // MISTRAL

  {
    id: "mistral-large-4",
    provider: "Mistral",
    name: "Mistral Large 4",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cacheReadPrice: 0.07,
    qualityTier: "frontier"
  },

  {
    id: "mistral-small-4",
    provider: "Mistral",
    name: "Mistral Small 4",
    inputPrice: 0.15,
    outputPrice: 0.6,
    cacheReadPrice: 0.015,
    qualityTier: "mid"
  },

  {
    id: "ministral-3-3b",
    provider: "Mistral",
    name: "Ministral 3 3B",
    inputPrice: 0.1,
    outputPrice: 0.1,
    qualityTier: "small"
  },


  // DEEPSEEK

  {
    id: "deepseek-v4-pro",
    provider: "DeepSeek",
    name: "DeepSeek V4 Pro",
    inputPrice: 1.32,
    outputPrice: 3.96,
    cacheReadPrice: 0.044,
    cacheMinTokens: 1,
    qualityTier: "frontier"
  },

  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    name: "DeepSeek Flash",
    inputPrice: 0.3,
    outputPrice: 1.2,
    cacheReadPrice: 0.006,
    cacheMinTokens: 1,
    qualityTier: "small"
  },


  // TOGETHER-HOSTED OPEN WEIGHT MODELS

  {
    id: "glm-5.3",
    provider: "Groq/Together",
    name: "GLM 5.3",
    inputPrice: 1.26,
    outputPrice: 3.96,
    cacheReadPrice: 0.234,
    qualityTier: "frontier"
  },

  {
    id: "glm-5.3-flash",
    provider: "Groq/Together",
    name: "GLM 5.3 Flash",
    inputPrice: 0.15,
    outputPrice: 0.5,
    cacheReadPrice: 0.03,
    qualityTier: "mid"
  },

  {
    id: "qwen3.5-9b",
    provider: "Groq/Together",
    name: "Qwen 3.5 9B",
    inputPrice: 0.17,
    outputPrice: 0.25,
    qualityTier: "small"
  }

];