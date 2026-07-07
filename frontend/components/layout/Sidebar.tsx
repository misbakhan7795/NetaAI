"use client";

import {
  LayoutDashboard,
  Sparkles,
  FileText,
  Building2,
  BarChart3,
  Settings,
} from "lucide-react";

import NavItem from "./sidebar/NavItem";

const navigation = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    label: "Planning Assistant",
    href: "/copilot",
    icon: Sparkles,
  },
  {
    label: "Citizen Requests",
    href: "/citizen",
    icon: FileText,
  },
  {
    label: "Development Projects",
    href: "/projects",
    icon: Building2,
  },
  {
    label: "Insights",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 border-r border-slate-200 bg-white">
      <div className="flex h-full flex-col">
        
        {/* Logo */}
        <div className="border-b border-slate-200 px-8 py-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
              N
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                NetaAI
              </h2>

              <p className="text-sm text-slate-500">
                AI for Constituency Planning
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-5">
          {navigation.map((item) => (
            <NavItem
              key={item.label}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={item.active}
            />
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-slate-200 p-5">
          <div className="rounded-2xl bg-slate-100 p-4">
            <p className="text-sm font-medium text-slate-900">
              Constituency Workspace
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Bengaluru South
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}