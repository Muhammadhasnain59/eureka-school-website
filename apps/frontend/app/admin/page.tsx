"use client";

import Link from "next/link";
import {
  Users,
  UserCheck,
  Building2,
  GraduationCap,
  ClipboardCheck,
  Bell,
  ArrowRight,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";

const STAT_CARDS = [
  {
    title: "Total Students",
    value: "1,480",
    sub: "Montessori to Grade 10",
    tag: "+45 this term",
    icon: Users,
    color: "border-[#12233f] bg-[#12233f]/5 text-[#12233f]",
    badgeBg: "bg-[#12233f] text-white",
  },
  {
    title: "Total Staff Members",
    value: "94",
    sub: "78 Teachers · 16 Admin Staff",
    tag: "All Active",
    icon: UserCheck,
    color: "border-[#b8924f] bg-[#b8924f]/10 text-[#b8924f]",
    badgeBg: "bg-[#b8924f] text-white",
  },
  {
    title: "Active Campuses",
    value: "2",
    sub: "Main Campus & City Branch",
    tag: "Operational",
    icon: Building2,
    color: "border-[#9c2b3d] bg-[#9c2b3d]/10 text-[#9c2b3d]",
    badgeBg: "bg-[#9c2b3d] text-white",
  },
  {
    title: "Student Attendance Today",
    value: "96.4%",
    sub: "1,427 Present · 53 Absent",
    tag: "High Attendance",
    icon: ClipboardCheck,
    color: "border-emerald-600 bg-emerald-50 text-emerald-700",
    badgeBg: "bg-emerald-600 text-white",
  },
  {
    title: "Staff Attendance Today",
    value: "98.9%",
    sub: "93 Present · 1 Leave",
    tag: "Optimal",
    icon: CheckCircle2,
    color: "border-indigo-600 bg-indigo-50 text-indigo-700",
    badgeBg: "bg-indigo-600 text-white",
  },
];

const QUICK_ACTIONS = [
  {
    title: "Manage Student Attendance",
    desc: "Take daily attendance by Campus ➔ Class ➔ Section.",
    href: "/admin/attendance/students",
    icon: ClipboardCheck,
    color: "bg-[#12233f] text-white hover:bg-slate-800",
  },
  {
    title: "Manage Staff Attendance",
    desc: "Record staff attendance: Present, Absent, Late, Leave.",
    href: "/admin/attendance/staff",
    icon: UserCheck,
    color: "bg-[#9c2b3d] text-white hover:bg-[#852332]",
  },
  {
    title: "Class-wise Results & Marks",
    desc: "Enter exam marks and publish term report cards.",
    href: "/admin/results",
    icon: GraduationCap,
    color: "bg-[#b8924f] text-white hover:bg-[#a37f3f]",
  },
  {
    title: "Post School Notice",
    desc: "Broadcast announcements to parents & staff.",
    href: "/admin/notices",
    icon: Bell,
    color: "bg-slate-800 text-white hover:bg-slate-900",
  },
];

const RECENT_NOTICES = [
  {
    id: "n-1",
    title: "Mid-Term Examination Schedule Session 2026–2027",
    date: "Sept 06, 2026",
    audience: "PARENTS & STAFF",
    summary: "Examinations for Montessori through Grade 10 will commence from October 12, 2026.",
  },
  {
    id: "n-2",
    title: "Parent-Teacher Meeting (PTM) Announcement",
    date: "Sept 02, 2026",
    audience: "PARENTS",
    summary: "PTM for progress review scheduled for Saturday, September 20, across all campuses.",
  },
  {
    id: "n-3",
    title: "Bookless Learning Digital Resource Update",
    date: "Aug 28, 2026",
    audience: "STAFF",
    summary: "Updated interactive math and science modules uploaded to student tablet packages.",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none p-6">
          <Building2 size={240} />
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> ACADEMIC SESSION 2026–2027
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
            Welcome to Eureka Administration Dashboard
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Monitor daily attendance, manage campus records (Montessori to Grade 10), track staff rosters, publish exam results, and generate printable reports.
          </p>
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className={`p-5 rounded-2xl border-2 bg-white shadow-sm flex flex-col justify-between space-y-4 ${card.color}`}
            >
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-xl ${card.badgeBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {card.tag}
                </span>
              </div>
              <div>
                <span className="text-3xl font-extrabold font-display tracking-tight block text-slate-900">
                  {card.value}
                </span>
                <span className="text-xs font-bold text-slate-700 block mt-0.5">{card.title}</span>
                <span className="text-[11px] text-slate-500 block mt-1">{card.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#b8924f]" /> Quick Management Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.title}
                href={act.href}
                className={`p-5 rounded-2xl shadow-md transition-all hover:scale-[1.02] flex flex-col justify-between space-y-4 ${act.color}`}
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-sm">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/70" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white font-display">{act.title}</h4>
                  <p className="text-xs text-white/80 mt-1 leading-relaxed">{act.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Two Column Section: Attendance Summary & Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Campus Attendance Summary */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold font-display text-[#12233f]">
                Campus-Wise Attendance Today
              </h3>
              <p className="text-xs text-slate-500">Real-time attendance rates across campuses</p>
            </div>
            <Link
              href="/admin/attendance/students"
              className="text-xs font-bold text-[#9c2b3d] hover:underline flex items-center gap-1"
            >
              View Full Logs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#12233f]">🏫 Main Campus (Montessori – Grade 10)</span>
                <span className="font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  97.2% Present
                </span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: "97.2%" }}></div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-600 font-medium">
                <span>Total Students: 890</span>
                <span>Present: 865 · Absent: 25</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#12233f]">🏫 City Branch (Montessori – Grade 5)</span>
                <span className="font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  95.3% Present
                </span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full" style={{ width: "95.3%" }}></div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-600 font-medium">
                <span>Total Students: 590</span>
                <span>Present: 562 · Absent: 28</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Notices Feed */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold font-display text-[#12233f] flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-[#9c2b3d]" /> Published Notices
              </h3>
              <Link href="/admin/notices" className="text-xs font-bold text-[#9c2b3d] hover:underline">
                Manage
              </Link>
            </div>

            <div className="space-y-3">
              {RECENT_NOTICES.map((n) => (
                <div key={n.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold uppercase tracking-wider text-[#b8924f]">{n.audience}</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {n.date}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 font-display leading-snug">{n.title}</h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">{n.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/admin/notices"
            className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#12233f] text-xs font-bold text-center block transition-colors mt-4"
          >
            + Create New Announcement
          </Link>
        </div>
      </div>
    </div>
  );
}
