"use client";

import CitizenFeedCard from "./CitizenFeedCard";
import { useComplaints } from "@/hooks/useComplaints";

export default function CitizenFeed() {
  const { complaints, loading } = useComplaints();

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Citizen Intelligence Feed
        </h2>

        <p className="text-sm text-slate-500">
          Latest citizen complaints analyzed by AI.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center text-slate-500">
          Loading complaints...
        </div>
      ) : complaints.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center text-slate-500">
          No complaints found.
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map((complaint) => (
            <CitizenFeedCard
              key={complaint.id}
              category={complaint.category}
              location={complaint.location}
              priority={complaint.priority}
              summary={complaint.summary}
              createdAt={complaint.createdAt}
            />
          ))}
        </div>
      )}
    </section>
  );
}