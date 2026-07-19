"use client";

interface Props {
  loading: boolean;
  summary?: {
    category: string;
    priority: string;
    department: string;
    location: string;
    summary: string;
  };
}

export default function AISummaryCard({
  loading,
  summary,
}: Props) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
        <p className="text-blue-700 font-medium">
          NetaAI is analyzing your report...
        </p>
      </div>
    );
  }

  if (!summary) return null;

  return (
    <div className="rounded-2xl border border-green-200 bg-green-50 p-6 space-y-4">
      <h2 className="text-xl font-semibold">
        AI Analysis
      </h2>

      <div>
        <strong>Category:</strong> {summary.category}
      </div>

      <div>
        <strong>Priority:</strong> {summary.priority}
      </div>

      <div>
        <strong>Department:</strong> {summary.department}
      </div>

      <div>
        <strong>Detected Location:</strong> {summary.location}
      </div>

      <div>
        <strong>Summary:</strong>

        <p className="mt-2 text-slate-700">
          {summary.summary}
        </p>
      </div>
    </div>
  );
}