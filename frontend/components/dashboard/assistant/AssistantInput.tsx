"use client";

import { Send } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  loading: boolean;
}

export default function AssistantInput({
  value,
  onChange,
  onSend,
  loading,
}: Props) {
  return (
    <div className="flex gap-3">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ask about complaints..."
        className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSend();
          }
        }}
      />

      <button
        onClick={onSend}
        disabled={loading || !value.trim()}
        className="rounded-xl bg-blue-600 px-5 text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        <Send size={18} />
      </button>
    </div>
  );
}