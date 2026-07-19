interface Props {
  loading: boolean;
}

export default function SubmitButton({
  loading,
}: Props) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 disabled:opacity-60"
    >
      {loading ? "Submitting..." : "Submit Complaint"}
    </button>
  );
}