"use client";

export default function AssistantLoading() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl bg-slate-100 px-4 py-3 shadow-sm">
        <p className="text-xs font-semibold uppercase text-slate-500">
          NetaAI
        </p>

        <p className="mt-2 animate-pulse text-sm text-slate-600">
          Thinking...
        </p>
      </div>
    </div>
  );
}