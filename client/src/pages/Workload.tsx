import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import WorkloadForm from "../components/workload/WorkloadForm";

const Workload = () => {
  return (
    <div className="min-h-screen bg-[#08090c] text-white">

      <nav className="border-b border-white/5 px-8 md:px-16 py-6">

        <Link to="/" className="text-2xl font-bold">
          Token<span className="text-red-500">Wise</span>.
        </Link>

      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">

        <Link
          to="/"
          className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <div className="mb-10">

          <p className="text-red-500 text-sm font-semibold uppercase tracking-widest">
            Step 01 / Workload Configuration
          </p>

          <h1 className="text-4xl font-bold mt-4">
            Define your <span className="text-red-500">workloads.</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Tell us how your applications use LLMs. We'll use this
            information to understand your usage and identify
            optimization opportunities.
          </p>

        </div>

        <WorkloadForm />

      </main>

    </div>
  );
};

export default Workload;