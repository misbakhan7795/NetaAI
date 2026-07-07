import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface NavItemProps {
  href: string;
  label: string;
  icon: LucideIcon;
  active?: boolean;
}

export default function NavItem({
  href,
  label,
  icon: Icon,
  active = false,
}: NavItemProps) {
  return (
    <Link href={href}>
      <div
        className={`
          flex items-center gap-3 rounded-2xl px-4 py-3
          transition-all duration-200
          ${
            active
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }
        `}
      >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
      </div>
    </Link>
  );
}