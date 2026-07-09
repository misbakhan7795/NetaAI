"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import QuickAction from "./QuickAction";
import { generateBrief } from "@/services/gemini";

export default function CommandCenter() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const suggestions = [
    "Which ward needs immediate intervention?",
    "Summarize this week's citizen priorities.",
    "Compare Ward 8 and Ward 14.",
    "Generate briefing for tomorrow's meeting.",
  ];

  async function handleGenerate() {
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      setResponse("");

      const result = await generateBrief(prompt);

      setResponse(result);
    } catch (error) {
      console.error(error);
      setResponse("Unable to generate AI briefing. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-blue-100 p-2">
          <Sparkles className="h-5 w-5 text-blue-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            MP Command Center
          </h2>

          <p className="text-sm text-slate-500">
            Ask NetaAI about your constituency.
          </p>
        </div>
      </div>

      <textarea
        rows={5}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask something like: Which ward needs immediate intervention?"
        className="mt-6 w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-500"
      />

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="mt-4 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Generating..." : "Generate AI Brief"}
      </button>

      {response && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="mb-3 text-lg font-semibold">
            AI Brief
          </h3>

          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {response}
          </p>
        </div>
      )}

      <div className="mt-8">
        <p className="mb-3 text-sm font-semibold text-slate-500">
          Suggested Questions
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          {suggestions.map((question) => (
            <div
              key={question}
              onClick={() => setPrompt(question)}
              className="cursor-pointer"
            >
              <QuickAction title={question} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}