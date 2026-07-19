"use client";

interface AIReportBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export default function AIReportBox({
  value,
  onChange,
}: AIReportBoxProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-slate-900">
          Describe the Issue
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Just explain the problem naturally. NetaAI will understand the details automatically.
        </p>
      </div>

      <textarea
        rows={8}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Example: There are large potholes outside Presidency University Gate 2. Vehicles are getting damaged every day."
        className="w-full resize-none rounded-2xl border border-slate-300 p-5 text-base outline-none transition focus:border-blue-500"
      />
    </div>
  );
}