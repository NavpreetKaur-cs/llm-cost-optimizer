# TokenWise Pricing Sources

All prices are in USD per 1 million tokens.

Last checked: 16 December 2026.

## OpenAI

| Model | Input | Output | Cache Read | Batch |
|---|---:|---:|---:|---:|
| GPT-6.3 Astra | 8.00 | 40.00 | 0.40 | 50% |
| GPT-6.2 Sol | 2.00 | 10.00 | 0.10 | 50% |
| GPT-6 Luna | 0.10 | 0.50 | 0.01 | 50% |

Source: https://developers.openai.com/api/docs/pricing

## Anthropic

| Model | Input | Output | Cache Read | Batch |
|---|---:|---:|---:|---:|
| Claude Fable 5.2 | 8.00 | 40.00 | 0.20 | 50% |
| Claude Opus 5.5 | 4.00 | 20.00 | 0.20 | 50% |
| Claude Haiku 5.5 | 0.10 | 0.50 | 0.01 | 50% |

Source: https://platform.claude.com/docs/en/about-claude/pricing

## Google

| Model | Input | Output | Cache Read | Batch |
|---|---:|---:|---|---|
| Gemini 3.1 Pro | 2.00 | 12.00 | 0.20 | Verify |
| Gemini 3.5 Flash | 2.70 | 16.20 | Unsupported | Verify |
| Gemini 3.1 Flash-Lite | 0.45 | 2.70 | Unsupported | Verify |

Source: https://cloud.google.com/model-garden/pricing

## Mistral

| Model | Input | Output | Cache Read | Batch |
|---|---:|---:|---:|---|
| Mistral Large 4 | 0.70 | 2.10 | 0.07 | Unsupported |
| Mistral Small 4 | 0.15 | 0.60 | 0.015 | Unsupported |
| Ministral 3 3B | 0.10 | 0.10 | Unsupported | Unsupported |

Source: https://docs.mistral.ai/inference/pricing

## DeepSeek

| Model | Input | Output | Cache Read | Batch |
|---|---:|---:|---:|---|
| DeepSeek V4 Pro | 1.32 | 3.96 | 0.044 | Unsupported |
| DeepSeek Flash | 0.30 | 1.20 | 0.006 | Unsupported |

Note: Peak-hour pricing.

Source: https://api-docs.deepseek.com/quick_start/pricing/

## Together

| Model | Input | Output | Cache Read | Batch |
|---|---:|---:|---:|---|
| GLM 5.3 | 1.26 | 3.96 | 0.234 | Verify |
| GLM 5.3 Flash | 0.15 | 0.50 | 0.03 | Verify |
| Qwen 3.5 9B | 0.17 | 0.25 | Unsupported | Verify |

Source: https://www.together.ai/pricing

## Assumptions

- Prices are USD per million tokens.
- Pricing is based on the listed provider.
- Unsupported caching is never assumed.
- Unsupported batch discounts are never applied.
- DeepSeek uses peak pricing.
- Prices may change.
- Estimates are not guaranteed invoices.