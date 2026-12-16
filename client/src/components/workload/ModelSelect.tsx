interface Props {
  provider: string;
  value: string;
  onChange: (value: string) => void;
}

const models: Record<string, string[]> = {
  "OpenAI": [
    "GPT-4.1",
    "GPT-4.1 mini",
    "GPT-4.1 nano",
    "GPT-4o",
    "GPT-4o mini"
  ],

  "Anthropic": [
    "Claude Sonnet 4",
    "Claude Haiku 4.5",
    "Claude Opus 4.1"
  ],

  "Google": [
    "Gemini 2.5 Pro",
    "Gemini 2.5 Flash",
    "Gemini 2.5 Flash-Lite"
  ],

  "DeepSeek": [
    "DeepSeek V3",
    "DeepSeek R1"
  ],

  "Mistral": [
    "Mistral Large",
    "Mistral Small",
    "Codestral"
  ],
  "Groq/Together": [
    "Groq Together Model A",
    "Groq Together Model B"
  ]
};

const ModelSelect = ({ provider, value, onChange }: Props) => {
  const availableModels = models[provider] || [];

  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">
        Model
      </label>

      <select
        value={value}
        disabled={!provider}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#0d0e13] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-red-500 disabled:opacity-40"
      >
        <option value="">Select model</option>

        {availableModels.map((model) => (
          <option key={model} value={model}>
            {model}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ModelSelect;