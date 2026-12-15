import { ArrowRight, Zap, TrendingDown, ShieldCheck, BarChart3, CheckCircle2, Cpu, Layers, Sparkles} from "lucide-react";

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#08090c] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 md:px-16 py-6 border-b border-white/5">

        <Link to="/" className="text-2xl font-bold tracking-tight">
          Token<span className="text-red-500">Wise</span>
          <span className="text-red-500">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#how-it-works" className="hover:text-white transition">How it works</a>
          <a href="#providers" className="hover:text-white transition">Providers</a>
        </div>

        <Link
          to="/workload"
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2.5 rounded-lg text-sm font-medium transition"
        >
          Get Started <ArrowRight size={16} />
        </Link>

      </nav>


      {/* Hero */}
      <section className="px-8 md:px-16 pt-28 pb-32 max-w-7xl mx-auto">

        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 border border-red-500/20 bg-red-500/5 text-red-400 px-4 py-2 rounded-full text-sm mb-8">
            <Sparkles size={15} />
            Intelligent LLM Cost Optimization
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
            Stop overpaying
            <br />
            for <span className="text-red-500">AI.</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl mt-7 max-w-2xl leading-relaxed">
            Analyze your LLM workloads, compare model costs, and discover
            smarter ways to reduce your AI spending without compromising
            quality.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <Link
              to="/workload"
              className="flex items-center gap-3 bg-red-600 hover:bg-red-700 px-7 py-4 rounded-xl font-semibold transition"
            >
              Analyze My Costs
              <ArrowRight size={18} />
            </Link>

            <a
              href="#how-it-works"
              className="border border-white/10 hover:bg-white/5 px-7 py-4 rounded-xl font-medium transition"
            >
              How it works
            </a>

          </div>

          <div className="flex flex-wrap gap-6 mt-12 text-sm text-gray-500">

            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-500" />
              Multi-provider comparison
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-green-500" />
              Workload-based analysis
            </span>

          </div>

        </div>

      </section>


      {/* How it works */}
      <section id="how-it-works" className="px-8 md:px-16 py-24 bg-[#0d0e13]">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase">
              Simple process
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              How TokenWise works
            </h2>

            <p className="text-gray-400 mt-4">
              Three steps to smarter AI spending.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                icon: Layers,
                number: "01",
                title: "Define your workloads",
                description: "Enter your request volume, token usage, task type and quality requirements."
              },
              {
                icon: BarChart3,
                number: "02",
                title: "Analyze your usage",
                description: "Compare different LLM models and understand their cost implications."
              },
              {
                icon: TrendingDown,
                number: "03",
                title: "Optimize spending",
                description: "Discover cost-effective model alternatives for your workloads."
              }
            ].map((item) => (
              <div
                key={item.number}
                className="bg-[#12141b] border border-white/5 rounded-2xl p-8 hover:border-red-500/30 transition"
              >

                <div className="flex justify-between items-center mb-8">

                  <div className="p-3 bg-red-500/10 text-red-400 rounded-xl">
                    <item.icon size={24} />
                  </div>

                  <span className="text-gray-600 font-mono text-sm">
                    {item.number}
                  </span>

                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed text-sm">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* Features */}
      <section id="features" className="px-8 md:px-16 py-24">

        <div className="max-w-7xl mx-auto">

          <div className="mb-14">

            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase">
              Why TokenWise
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Make every token count.
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                icon: Zap,
                title: "Reduce AI costs",
                description: "Identify opportunities to lower your monthly LLM spending."
              },
              {
                icon: ShieldCheck,
                title: "Quality-aware choices",
                description: "Choose models according to your actual quality requirements."
              },
              {
                icon: Cpu,
                title: "Multi-model intelligence",
                description: "Evaluate different providers and models in one place."
              }
            ].map((item) => (
              <div key={item.title} className="p-6">

                <item.icon size={28} className="text-red-500 mb-6" />

                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* Providers */}
      <section id="providers" className="px-8 md:px-16 py-20 bg-[#0d0e13]">

        <div className="max-w-7xl mx-auto text-center">

          <p className="text-gray-500 uppercase tracking-widest text-sm font-semibold">
            Built for the AI ecosystem
          </p>

          <h2 className="text-3xl font-bold mt-4 mb-12">
            Compare across providers
          </h2>

          <div className="flex flex-wrap justify-center gap-5">

            {["OpenAI", "Anthropic", "Google", "DeepSeek", "Mistral"].map((provider) => (
              <div
                key={provider}
                className="px-8 py-4 rounded-xl border border-white/10 bg-[#12141b] text-gray-300 font-medium"
              >
                {provider}
              </div>
            ))}

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="px-8 md:px-16 py-24">

        <div className="max-w-5xl mx-auto text-center bg-[#12141b] border border-red-500/20 rounded-3xl p-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to optimize your AI spending?
          </h2>

          <p className="text-gray-400 mt-5 mb-9">
            Start by defining your workloads and discover where your money goes.
          </p>

          <Link
            to="/workload"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 px-7 py-4 rounded-xl font-semibold transition"
          >
            Analyze My Costs
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>


      {/* Footer */}
      <footer className="border-t border-white/5 px-8 md:px-16 py-8">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          <Link to="/" className="text-xl font-bold">
            Token<span className="text-red-500">Wise</span>.
          </Link>

          <p className="text-gray-500 text-sm">
            Making AI spending smarter, one token at a time.
          </p>

          <p className="text-gray-600 text-sm">
            © 2026 TokenWise
          </p>

        </div>

      </footer>

    </div>
  );
};

export default Home;