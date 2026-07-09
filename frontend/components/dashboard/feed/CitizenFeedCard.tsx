interface CitizenFeedCardProps {
  category: string;
  ward: string;
  priority: string;
  time: string;
  message: string;
}

export default function CitizenFeedCard({
  category,
  ward,
 priority,
  time,
  message,
}: CitizenFeedCardProps) {
  const priorityColor =
    priority === "High"
      ? "bg-red-100 text-red-700"
      : "bg-amber-100 text-amber-700";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-800">
          {category}
        </span>

        <span className={`rounded-full px-3 py-1 text-xs font-medium ${priorityColor}`}>
          {priority}
        </span>
      </div>

      <p className="mt-2 text-sm text-slate-500">
        {ward} • {time}
      </p>

      <p className="mt-4 text-sm leading-6 text-slate-700">
        {message}
      </p>
    </div>
  );
}