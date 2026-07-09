"use client";

import dynamic from "next/dynamic";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
});

export default function MapCard() {
  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Constituency Map
        </h2>

        <p className="text-sm text-slate-500">
          Development hotspots identified from citizen submissions.
        </p>
      </div>

      <div className="min-h-[420px] overflow-hidden rounded-xl">
        <InteractiveMap />
      </div>
    </div>
  );
}