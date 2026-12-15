import type { Workload } from "../../types/workload";
import ProviderSelect from "./ProviderSelect";
import ModelSelect from "./ModelSelect";
import { Trash2 } from "lucide-react";

interface Props {
  workload: Workload;
  onChange: (updated: Workload) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const WorkloadCard = ({
  workload,
  onChange,
  onRemove,
  canRemove
}: Props) => {

  const updateField = (field: keyof Workload, value: string | number) => {
    onChange({
      ...workload,
      [field]: value
    });
  };

  const inputClass =
    "w-full bg-[#0d0e13] border border-white/10 rounded-lg p-3 text-white outline-none focus:border-red-500";

  const labelClass = "block text-sm text-gray-400 mb-2";

  return (
    <div className="bg-[#12141b] border border-white/10 rounded-2xl p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-lg font-semibold">
          Workload Configuration
        </h2>

        {canRemove && (
          <button
            onClick={onRemove}
            className="text-red-400 hover:text-red-300"
          >
            <Trash2 size={18} />
          </button>
        )}

      </div>

      <div className="grid md:grid-cols-2 gap-5">

        <ProviderSelect
          value={workload.provider}
          onChange={(value) => {
            onChange({
              ...workload,
              provider: value,
              model: ""
            });
          }}
        />

        <ModelSelect
          provider={workload.provider}
          value={workload.model}
          onChange={(value) => updateField("model", value)}
        />

        <div>
          <label className={labelClass}>Requests / Month</label>
          <input
            type="number"
            min="0"
            value={workload.requestsPerMonth}
            onChange={(e) =>
              updateField("requestsPerMonth", Number(e.target.value))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Input Tokens / Request</label>
          <input
            type="number"
            min="0"
            value={workload.inputTokens}
            onChange={(e) =>
              updateField("inputTokens", Number(e.target.value))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Output Tokens / Request</label>
          <input
            type="number"
            min="0"
            value={workload.outputTokens}
            onChange={(e) =>
              updateField("outputTokens", Number(e.target.value))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Task Type</label>

          <select
            value={workload.taskType}
            onChange={(e) => updateField("taskType", e.target.value)}
            className={inputClass}
          >
            <option value="">Select task</option>
            <option value="Chat">Chat</option>
            <option value="Classification/extraction">Classification / Extraction</option>
            <option value="Summarisation">Summarisation</option>
            <option value="Code generation">Code Generation</option>
            <option value="RAG/Q&A">RAG / Q&A</option>
            <option value="Agentic/multi-step">Agentic / Multi-step</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Quality Requirement</label>

          <select
            value={workload.qualityRequirement}
            onChange={(e) =>
              updateField("qualityRequirement", e.target.value)
            }
            className={inputClass}
          >
            <option value="">Select requirement</option>
            <option value="Must stay frontier">Must stay frontier</option>
            <option value="Good enough is fine">Good enough is fine</option>
            <option value="Cheapest that works">Cheapest that works</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Repeated Prefix (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={workload.repeatedPrefix}
            onChange={(e) =>
              updateField("repeatedPrefix", Number(e.target.value))
            }
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Batch Eligible (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={workload.batchEligible}
            onChange={(e) =>
              updateField("batchEligible", Number(e.target.value))
            }
            className={inputClass}
          />
        </div>

      </div>

    </div>
  );
};

export default WorkloadCard;