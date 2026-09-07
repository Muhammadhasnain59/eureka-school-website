"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  UserCheck,
  ClipboardCheck,
  UserPlus,
  GraduationCap,
  Bell,
  FileSpreadsheet,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
  QrCode,
  Receipt,
  Inbox,
  Clock,
} from "lucide-react";
import { Crest } from "@/components/shared/Crest";
import type { UserSession } from "@eureka/shared";

const NAV_GROUPS = [
  {
    group: "OVERVIEW",
    items: [
      { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
      { label: "Campuses & Classes", href: "/admin/campuses", icon: Building2 },
      { label: "Admission Applications", href: "/admin/admissions", icon: Inbox },
    ],
  },
  {
    group: "ACADEMICS & RECORDS",
    items: [
      { label: "Student Directory", href: "/admin/students", icon: Users },
      { label: "Staff Directory", href: "/admin/staff", icon: UserPlus },
      { label: "Student Attendance", href: "/admin/attendance/students", icon: ClipboardCheck },
      { label: "Staff Attendance", href: "/admin/attendance/staff", icon: UserCheck },
      { label: "Exam Results & Marks", href: "/admin/results", icon: GraduationCap },
      { label: "Timetables & Date Sheets", href: "/admin/timetables", icon: Clock },
      { label: "ID Card Generator", href: "/admin/id-cards", icon: QrCode },
      { label: "Fee Management & Slips", href: "/admin/fees", icon: Receipt },
    ],
  },
  {
    group: "COMMUNICATION & REPORTS",
    items: [
      { label: "Notices & Announcements", href: "/admin/notices", icon: Bell },
      { label: "Reports & Exports", href: "/admin/reports", icon: FileSpreadsheet },
      { label: "Security & Audit Logs", href: "/admin/audit-logs", icon: ShieldCheck },
    ],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("eureka_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser({
          id: "a-101",
          name: "School Administrator",
          email: "admin@eureka.edu.pk",
          role: "ADMIN",
          campusId: "c-1",
        });
      }
    } else {
      setUser({
        id: "a-101",
        name: "School Administrator",
        email: "admin@eureka.edu.pk",
        role: "ADMIN",
        campusId: "c-1",
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("eureka_user");
    router.push("/login");
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#faf7ef] flex flex-col md:flex-row font-body select-none">
      {/* Mobile Top Navbar Header */}
      <div className="md:hidden bg-[#0a1626] text-white p-4 flex items-center justify-between border-b border-[#12233f] shrink-0">
        <div className="flex items-center gap-2.5">
          <Crest size={32} />
          <div>
            <span className="font-display font-bold text-sm text-[#b8924f] uppercase block leading-none">
              EUREKA PORTAL
            </span>
            <span className="text-[10px] text-slate-400">Admin Control Panel</span>
          </div>
        </div>
        <button
          onClick={() => setMobileSidebarOpen((v) => !v)}
          className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
        >
          {mobileSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Full-Height App Shell Admin Sidebar */}
      <aside
        className={`fixed md:relative z-50 h-full w-64 lg:w-72 bg-[#0a1626] border-r border-[#12233f] text-white flex flex-col justify-between shrink-0 transition-transform duration-300 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Brand Header */}
          <div className="p-5 border-b border-[#12233f] flex items-center gap-3 shrink-0">
            <Crest size={38} />
            <div>
              <span className="font-display font-black text-base tracking-tight text-white block uppercase leading-tight">
                EUREKA SYSTEM
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#b8924f] mt-0.5 block">
                Admin Control Center
              </span>
            </div>
          </div>

          {/* Navigation Links — Clean scroll without visible scrollbars */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-3.5 space-y-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {NAV_GROUPS.map((grp) => (
              <div key={grp.group} className="space-y-1">
                <span className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-[#b8924f]/80 block mb-1.5">
                  {grp.group}
                </span>
                {grp.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileSidebarOpen(false)}
                      className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? "bg-[#9c2b3d] text-white shadow-md font-bold"
                          : "text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            active ? "text-white" : "text-[#b8924f] group-hover:text-white"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {active && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-white/80" />}
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          {/* User Profile Footer — Pinned at bottom */}
          <div className="p-4 border-t border-[#12233f] bg-[#07101c] space-y-2.5 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#9c2b3d] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm border border-white/20">
                {user?.name ? user.name[0] : "A"}
              </div>
              <div className="overflow-hidden text-xs flex-1">
                <span className="font-bold text-white block truncate leading-tight">
                  {user?.name || "Administrator"}
                </span>
                <span className="text-[10px] text-[#b8924f] uppercase font-semibold block truncate">
                  System Admin
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/parent"
                className="py-1.5 px-2 rounded-lg bg-white/5 hover:bg-white/15 text-[11px] font-bold text-slate-300 hover:text-white text-center flex items-center justify-center gap-1 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Parent
              </Link>
              <button
                onClick={handleLogout}
                className="py-1.5 px-2 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-[11px] font-bold text-rose-300 text-center flex items-center justify-center gap-1 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main App Content Viewport (Scrolls independently) */}
      <div className="flex-1 h-full min-w-0 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="hidden md:flex shrink-0 bg-white border-b border-slate-200 px-8 py-3.5 items-center justify-between shadow-xs">
          <div>
            <h2 className="text-lg font-bold font-display text-[#12233f]">
              Eureka School System — Admin Portal
            </h2>
            <p className="text-xs text-slate-500">
              Campus Operations, Student Records & Exam Management
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#12233f]/10 text-[#12233f] font-bold border border-[#12233f]/20">
              🏫 All Campuses Active
            </span>
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
            >
              Main Website
            </Link>
          </div>
        </header>

        {/* Scrollable Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
