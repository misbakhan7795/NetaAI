"use client";

import { MapPin } from "lucide-react";

export default function LocationButton() {
  return (
    <button
      type="button"
      className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-medium text-white transition hover:bg-blue-700"
    >
      <MapPin className="h-5 w-5" />

      Use Current Location
    </button>
  );
}