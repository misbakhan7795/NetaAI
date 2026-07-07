import { ArrowRight } from "lucide-react";

interface RecommendationCardProps {
  title: string;
  ward: string;
  priority: string;
  confidence: string;
  impact: string;
  budget: string;
  summary: string;
  icon: React.ElementType;
}

export default function RecommendationCard({
  title,
  ward,
  priority,
  confidence,
  impact,
  budget,
  summary,
  icon: Icon,
}: RecommendationCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="rounded-xl bg-blue-50 p-3">
            <Icon className="h-6 w-6 text-blue-600" />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {ward}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          {confidence}
        </span>
      </div>

      <p className="mt-5 text-sm leading-6 text-slate-600">
        {summary}
      </p>

      <div className="mt-6 flex items-center gap-6 text-sm">
        <div>
          <p className="text-slate-400">Impact</p>
          <p className="font-medium">{impact}</p>
        </div>

        <div>
          <p className="text-slate-400">Budget</p>
          <p className="font-medium">{budget}</p>
        </div>

        <div>
          <p className="text-slate-400">Priority</p>
          <p className="font-medium text-red-600">{priority}</p>
        </div>
      </div>

      <button className="mt-6 flex items-center gap-2 font-medium text-blue-600 transition hover:gap-3">
        Review Proposal
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}