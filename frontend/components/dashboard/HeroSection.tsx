import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl">
      <div className="flex items-center gap-3">
        <Sparkles className="h-8 w-8" />

        <h2 className="text-3xl font-bold">
          Good Morning, Rajesh Kumar
        </h2>
      </div>

      <p className="mt-4 max-w-2xl text-lg text-blue-100">
        Here's your constituency briefing for today.
        NetaAI analyzed <strong>247 citizen submissions</strong> overnight and
        identified <strong>3 high-priority development opportunities</strong>.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50">
          Executive Brief
        </button>

        <button className="rounded-xl border border-white/30 px-6 py-3 transition hover:bg-white/10">
          View Hotspots
        </button>
      </div>
    </section>
  );
}