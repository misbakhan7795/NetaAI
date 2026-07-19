"use client";

import { useState } from "react";

import AIReportBox from "./AIReportBox";
import ImageUploader from "./ImageUploader";
import LocationButton from "./LocationButton";
import AISummaryCard from "./AISummaryCard";
import SubmitComplaint from "./SubmitComplaint";

import { addComplaint } from "@/lib/firestore";
import { geocodeLocation } from "@/lib/geocode";
import { Complaint } from "@/types/complaint";

interface AIAnalysis {
  category:
    | "Roads"
    | "Water"
    | "Education"
    | "Healthcare"
    | "Electricity"
    | "Sanitation"
    | "Public Safety"
    | "Other";

  priority: "Low" | "Medium" | "High";

  department: string;

  location: string;

  summary: string;
}

export default function CitizenForm() {
  const [report, setReport] = useState("");

  const [loading, setLoading] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [aiSummary, setAiSummary] =
    useState<AIAnalysis | null>(null);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  async function analyzeComplaint() {
    if (!report.trim()) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          report,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "AI analysis failed."
        );
      }

      setAiSummary(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "AI analysis failed.";

      setError(message);
      setAiSummary(null);
    } finally {
      setLoading(false);
    }
  }

  async function submitComplaint() {
    if (!aiSummary) return;

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const coordinates = await geocodeLocation(
        aiSummary.location
      );

      console.log("Location:", aiSummary.location);
      console.log("Coordinates:", coordinates);

      const complaint: Complaint = {
        report,
        summary: aiSummary.summary,
        category: aiSummary.category,
        priority: aiSummary.priority,
        department: aiSummary.department,
        location: aiSummary.location,
        imageUrl: "",
        citizenName: "",
        status: "Pending",
        createdAt: new Date(),
      };

      if (coordinates) {
        complaint.latitude = coordinates.latitude;
        complaint.longitude = coordinates.longitude;
      }

      await addComplaint(complaint);

      setSuccess("✅ Complaint submitted successfully!");

      setReport("");
      setAiSummary(null);
    } catch (err) {
      console.error(err);

      const message =
        err instanceof Error
          ? err.message
          : "Failed to submit complaint.";

      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6 rounded-3xl bg-white p-8 shadow-lg">
      <AIReportBox
        value={report}
        onChange={setReport}
      />

      <button
        onClick={analyzeComplaint}
        disabled={
          loading ||
          submitting ||
          !report.trim()
        }
        className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        {loading
          ? "Analyzing..."
          : "✨ Analyze with AI"}
      </button>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <ImageUploader />
        <LocationButton />
      </div>

      <AISummaryCard
        loading={loading}
        summary={aiSummary}
      />

      <SubmitComplaint
        disabled={!aiSummary || submitting}
        loading={submitting}
        onSubmit={submitComplaint}
      />
    </div>
  );
}