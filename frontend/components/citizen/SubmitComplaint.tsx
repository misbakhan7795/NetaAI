"use client";

interface Props {
  disabled?: boolean;
  loading?: boolean;
  onSubmit: () => void;
}

export default function SubmitComplaint({
  disabled,
  loading,
  onSubmit,
}: Props) {
  return (
    <button
      type="button"
      onClick={onSubmit}
      disabled={disabled || loading}
      className="w-full rounded-2xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? "Submitting..." : "Submit Complaint"}
    </button>
  );
}