interface Props {
  value: string;
  onChange: (value: string) => void;
}

const categories = [
  "Roads",
  "Water",
  "Education",
  "Healthcare",
  "Electricity",
  "Sanitation",
  "Other",
];

export default function CategorySelect({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
    >
      {categories.map((category) => (
        <option
          key={category}
          value={category}
        >
          {category}
        </option>
      ))}
    </select>
  );
}