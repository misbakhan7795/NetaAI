export default function Navbar() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-8">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          NetaAI
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-100">
          Notifications
        </button>

        <div className="h-10 w-10 rounded-full bg-slate-300"></div>
      </div>
    </header>
  );
}