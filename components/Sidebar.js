
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Timer,
  BookOpen,
  ClipboardList,
  ChartNoAxesCombined,
  BrainCircuit,
  Settings,
  GraduationCap,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Focus Timer",
    path: "/timer",
    icon: Timer,
  },
  {
    title: "My Subjects",
    path: "/subjects",
    icon: BookOpen,
  },
  {
    title: "Tasks & Assignments",
    path: "/tasks",
    icon: ClipboardList,
  },
  {
    title: "Study Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "AI Study Coach",
    path: "/ai-coach",
    icon: BrainCircuit,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5">

      {/* Logo */}
      <Link href="/" className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-blue-600 p-2.5 text-white">
          <GraduationCap size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-blue-800">
            StudyPulse
          </h1>

          <p className="text-xs text-slate-400">
            Learn. Track. Improve.
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Main Menu
      </p>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.path ||
            pathname.startsWith(item.path + "/");

          return (
            <Link
              key={item.path}
              href={item.path}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-slate-100 pt-4">
        <Link
          href="/settings"
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
            pathname === "/settings"
              ? "bg-blue-600 text-white"
              : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
          }`}
        >
          <Settings size={19} />
          Settings
        </Link>
      </div>

      {/* Bottom information */}
      <div className="mt-5 rounded-xl bg-blue-50 p-4">
        <p className="text-sm font-semibold text-blue-800">
          Stay consistent!
        </p>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          Small daily study sessions can create great academic results.
        </p>
      </div>
    </aside>
  );
}
