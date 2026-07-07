import RecommendationCard from "./RecommendationCard";
import { recommendations } from "./recommendationData";

export default function RecommendationsPanel() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Constituency Priorities
          </h2>

          <p className="text-sm text-slate-500">
            Ranked using citizen demand, demographic trends and infrastructure gaps.
          </p>
        </div>

        <button className="text-sm font-medium text-blue-600 hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-5">
        {recommendations.map((item) => (
          <RecommendationCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}