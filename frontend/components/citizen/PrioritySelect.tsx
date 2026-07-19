interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function PrioritySelect({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
    >
      <option>Low</option>
      <option>Medium</option>
      <option>High</option>
    </select>
  );
}