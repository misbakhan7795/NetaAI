import {
  FileText,
  MapPinned,
  Building2,
  Brain,
} from "lucide-react";

import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Citizen Requests"
        value="247"
        subtitle="Submitted in the last 24 hours"
        icon={FileText}
      />

      <StatCard
        title="Priority Hotspots"
        value="12"
        subtitle="Require immediate review"
        icon={MapPinned}
      />

      <StatCard
        title="Development Projects"
        value="38"
        subtitle="Currently being monitored"
        icon={Building2}
      />

      <StatCard
        title="AI Confidence"
        value="94%"
        subtitle="Recommendation accuracy"
        icon={Brain}
      />
    </section>
  );
}