interface QuickActionProps {
  title: string;
}

export default function QuickAction({ title }: QuickActionProps) {
  return (
    <button className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:bg-blue-50">
      {title}
    </button>
  );
}