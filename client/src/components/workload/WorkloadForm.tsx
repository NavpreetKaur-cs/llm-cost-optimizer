import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import type { Workload } from "../../types/workload";
import WorkloadCard from "./WorkloadCard";

const createWorkload = (): Workload => ({
  id: crypto.randomUUID(),
  provider: "",
  model: "",
  requestsPerMonth: 1000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "",
  qualityRequirement: "",
  repeatedPrefix: 0,
  batchEligible: 0
});

const WorkloadForm = () => {

  const [workloads, setWorkloads] = useState<Workload[]>([
    createWorkload()
  ]);

  const updateWorkload = (updated: Workload) => {
    setWorkloads((prev) =>
      prev.map((item) =>
        item.id === updated.id ? updated : item
      )
    );
  };

  const addWorkload = () => {
    setWorkloads((prev) => [...prev, createWorkload()]);
  };

  const removeWorkload = (id: string) => {
    setWorkloads((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const clearWorkloads = () => {
    setWorkloads([createWorkload()]);
  };

  return (
    <div className="space-y-6">

      <div className="flex flex-wrap justify-between items-center gap-4">

        <div>
          <h2 className="text-2xl font-bold">Your Workloads</h2>
          <p className="text-gray-400 text-sm mt-1">
            Configure your monthly LLM usage.
          </p>
        </div>

        <button
          onClick={clearWorkloads}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400"
        >
          <Trash2 size={16} />
          Clear all
        </button>

      </div>

      {workloads.map((workload, index) => (
        <div key={workload.id}>

          <p className="text-sm text-red-400 mb-3">
            Workload {index + 1}
          </p>

          <WorkloadCard
            workload={workload}
            onChange={updateWorkload}
            onRemove={() => removeWorkload(workload.id)}
            canRemove={workloads.length > 1}
          />

        </div>
      ))}

      <button
        onClick={addWorkload}
        className="w-full border border-dashed border-white/20 hover:border-red-500/50 rounded-xl py-4 flex justify-center items-center gap-2 text-gray-400 hover:text-white transition"
      >
        <Plus size={18} />
        Add Another Workload
      </button>

    </div>
  );
};

export default WorkloadForm;