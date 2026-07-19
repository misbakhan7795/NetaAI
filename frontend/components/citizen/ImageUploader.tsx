"use client";

import { ImagePlus } from "lucide-react";

export default function ImageUploader() {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 transition hover:border-blue-500 hover:bg-blue-50"
    >
      <ImagePlus className="h-6 w-6 text-blue-600" />

      <div className="text-left">
        <p className="font-medium">
          Upload a Photo
        </p>

        <p className="text-sm text-slate-500">
          Help AI understand the issue better.
        </p>
      </div>
    </button>
  );
}