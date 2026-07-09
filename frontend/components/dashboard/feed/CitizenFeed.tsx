import CitizenFeedCard from "./CitizenFeedCard";
import { citizenFeed } from "@/data/citizenFeed";

export default function CitizenFeed() {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Citizen Intelligence Feed
        </h2>

        <p className="text-sm text-slate-500">
          Latest requests received across the constituency.
        </p>
      </div>

      <div className="space-y-4">
        {citizenFeed.map((item) => (
          <CitizenFeedCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}