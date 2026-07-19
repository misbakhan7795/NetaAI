"use client";

import {
  FileText,
  AlertTriangle,
  Building2,
  Brain,
} from "lucide-react";

import StatCard from "./StatCard";
import { useComplaints } from "@/hooks/useComplaints";

export default function StatsGrid() {
  const { complaints, loading } = useComplaints();

  const totalComplaints = complaints.length;

  const highPriority = complaints.filter(
    (c) => c.priority === "High"
  ).length;

  const departments = new Set(
    complaints.map((c) => c.department)
  ).size;

  return (
    <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Citizen Requests"
        value={loading ? "..." : totalComplaints.toString()}
        subtitle="Total complaints received"
        icon={FileText}
      />

      <StatCard
        title="High Priority"
        value={loading ? "..." : highPriority.toString()}
        subtitle="Require immediate attention"
        icon={AlertTriangle}
      />

      <StatCard
        title="Departments"
        value={loading ? "..." : departments.toString()}
        subtitle="Government departments involved"
        icon={Building2}
      />

      <StatCard
        title="AI Processed"
        value={
          loading
            ? "..."
            : totalComplaints === 0
            ? "0%"
            : "100%"
        }
        subtitle="Complaints analyzed by AI"
        icon={Brain}
      />
    </section>
  );
}