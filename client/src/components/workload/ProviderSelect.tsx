interface Props {
  value: string;
  onChange: (value: string) => void;
}

const providers = [
  "OpenAI",
  "Anthropic",
  "Google",
  "DeepSeek",
  "Mistral",
  "Groq/Together"
];

const ProviderSelect = ({ value, onChange }: Props) => {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2">
        Provider
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-[#0d0e13] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-red-500"
      >
        <option value="">Select provider</option>

        {providers.map((provider) => (
          <option key={provider} value={provider}>
            {provider}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProviderSelect;