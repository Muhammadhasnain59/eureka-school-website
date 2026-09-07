"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  CalendarCheck,
  Bell,
  LogOut,
  User,
  ChevronDown,
  ShieldCheck,
  Receipt,
  Clock,
} from "lucide-react";
import { Crest } from "@/components/shared/Crest";

const CHILDREN = [
  { id: "st-1", name: "Muhammad Ibrahim", class: "Grade 3 (Green)", campus: "Main Campus" },
  { id: "st-2", name: "Zainab Ibrahim", class: "Montessori (Blue)", campus: "Main Campus" },
];

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedChild, setSelectedChild] = useState(CHILDREN[0]);
  const [parentName, setParentName] = useState("Tariq Mehmood");

  useEffect(() => {
    const stored = localStorage.getItem("eureka_user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.name) setParentName(parsed.name);
      } catch {}
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("eureka_user");
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-[#faf7ef] flex flex-col font-body">
      {/* Top Parent Navigation Header */}
      <header className="bg-[#12233f] text-white border-b border-gold/30 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/parent" className="flex items-center gap-3 group">
            <Crest size={40} />
            <div>
              <span className="font-display font-extrabold text-base tracking-tight text-white block uppercase leading-none">
                EUREKA SCHOOL SYSTEM
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#b8924f] mt-1 block">
                Parents Portal
              </span>
            </div>
          </Link>

          {/* Child Switcher Dropdown */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/20 text-xs">
              <User className="w-4 h-4 text-[#b8924f]" />
              <div>
                <span className="text-[10px] text-slate-300 block leading-none">Viewing Child:</span>
                <span className="font-bold text-white">{selectedChild.name}</span>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" /> Log Out
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="bg-[#0a1626] border-t border-white/10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto py-2">
            {[
              { label: "Child Overview", href: "/parent", icon: LayoutDashboard },
              { label: "Report Card & Exam Results", href: "/parent/results", icon: GraduationCap },
              { label: "Attendance History", href: "/parent/attendance", icon: CalendarCheck },
              { label: "Timetable & Date Sheet", href: "/parent/timetable", icon: Clock },
              { label: "Fee Slips & Receipts", href: "/parent/fees", icon: Receipt },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                    active
                      ? "bg-[#9c2b3d] text-white shadow-md"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#b8924f]"}`} />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Parent Portal Content */}
      <main className="max-w-7xl mx-auto w-full flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        {children}
      </main>
    </div>
  );
}
