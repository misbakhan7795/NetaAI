import CitizenForm from "@/components/citizen/CitizenForm";

export default function CitizenPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-900">
            Citizen Portal
          </h1>

          <p className="mt-3 text-slate-600">
            Report a civic issue. NetaAI will organize your report using AI before submitting it.
          </p>
        </div>

        <CitizenForm />
      </div>
    </main>
  );
}