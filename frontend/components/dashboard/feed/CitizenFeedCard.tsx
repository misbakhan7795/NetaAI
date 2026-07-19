interface CitizenFeedCardProps {
  category: string;
  location: string;
  priority: string;
  summary: string;
  createdAt: Date;
}

export default function CitizenFeedCard({
  category,
  location,
  priority,
  summary,
  createdAt,
}: CitizenFeedCardProps) {
  const priorityColor =
    priority === "High"
      ? "bg-red-100 text-red-700"
      : priority === "Medium"
      ? "bg-amber-100 text-amber-700"
      : "bg-green-100 text-green-700";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-800">
          {category}
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${priorityColor}`}
        >
          {priority}
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-500">
        {location} • {createdAt.toLocaleString()}
      </p>

      <p className="mt-4 text-sm leading-6 text-slate-700">
        {summary}
      </p>
    </div>
  );
}