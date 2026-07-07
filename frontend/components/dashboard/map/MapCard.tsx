export default function MapCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm h-full">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Constituency Map
        </h2>

        <p className="text-sm text-slate-500">
          Development hotspots identified from citizen submissions.
        </p>
      </div>

      <div className="flex h-[520px] items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
        <p className="text-slate-400">
          Interactive Google Map will appear here
        </p>
      </div>
    </div>
  );
}