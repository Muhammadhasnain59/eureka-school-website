"use client";

import Link from "next/link";
import {
  User,
  GraduationCap,
  CalendarCheck,
  Award,
  Bell,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Building2,
  TrendingUp,
  FileText,
} from "lucide-react";

export default function ParentDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white p-6 sm:p-8 rounded-3xl shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none p-6">
          <GraduationCap size={240} />
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> STUDENT PROFILE & PORTAL
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
            Muhammad Ibrahim — Grade 3 (Green)
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Welcome, <strong>Tariq Mehmood</strong>. Monitor your child's academic progress, exam report cards, daily attendance logs, and school notices.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <Building2 className="w-3.5 h-3.5 text-[#b8924f]" /> Main Campus
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <User className="w-3.5 h-3.5 text-[#b8924f]" /> Admission No: ERK-2026-001
            </span>
          </div>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">ATTENDANCE RATE</span>
            <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-3xl font-extrabold font-display text-slate-900 block">96.5%</span>
            <span className="text-xs text-emerald-700 font-bold block mt-1">28 Days Present · 1 Day Absent</span>
          </div>
          <Link
            href="/parent/attendance"
            className="text-xs font-bold text-[#9c2b3d] hover:underline flex items-center gap-1 pt-2"
          >
            View Monthly Calendar <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">LATEST EXAM GRADE</span>
            <div className="p-2.5 rounded-xl bg-[#b8924f]/20 text-[#b8924f]">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-3xl font-extrabold font-display text-slate-900 block">Grade A+</span>
            <span className="text-xs text-slate-600 font-bold block mt-1">456 / 500 Total Marks (91.2%)</span>
          </div>
          <Link
            href="/parent/results"
            className="text-xs font-bold text-[#9c2b3d] hover:underline flex items-center gap-1 pt-2"
          >
            View Full Report Card <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">CLASS & TEACHER</span>
            <div className="p-2.5 rounded-xl bg-[#12233f]/10 text-[#12233f]">
              <User className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-lg font-bold font-display text-slate-900 block">Grade 3 (Green)</span>
            <span className="text-xs text-slate-600 font-semibold block mt-1">Class Teacher: Mrs. Ayesha Khan</span>
          </div>
          <span className="text-xs text-emerald-700 font-bold flex items-center gap-1 pt-2">
            <CheckCircle2 className="w-4 h-4" /> Active Status: Enrolled
          </span>
        </div>
      </div>

      {/* Two Column Layout: Quick Buttons & Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Quick Actions */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold font-display text-[#12233f]">
            Parent Services & Shortcuts
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/parent/results"
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3 group"
            >
              <div className="p-3 rounded-2xl bg-[#9c2b3d]/10 text-[#9c2b3d] w-fit group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#12233f] font-display">
                Download / Print Report Card
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                View subject-wise marks breakdown, total marks, percentage, and letter grade for Mid-Term exams.
              </p>
            </Link>

            <Link
              href="/parent/attendance"
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3 group"
            >
              <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 w-fit group-hover:scale-110 transition-transform">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-[#12233f] font-display">
                View Daily Attendance Calendar
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check daily arrival status, logged leaves, and overall monthly presence percentage.
              </p>
            </Link>
          </div>
        </div>

        {/* Right Column: Recent Notices */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold font-display text-[#12233f] flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#9c2b3d]" /> School Announcements
            </h3>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-1.5">
              <span className="text-[10px] font-bold text-[#b8924f] block font-mono">SEPT 06, 2026</span>
              <h4 className="text-xs font-bold text-slate-900 font-display">
                Mid-Term Examination Schedule Session 2026–2027
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Examinations for Montessori through Grade 10 will commence from October 12, 2026.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-1.5">
              <span className="text-[10px] font-bold text-[#b8924f] block font-mono">SEPT 02, 2026</span>
              <h4 className="text-xs font-bold text-slate-900 font-display">
                Parent-Teacher Meeting (PTM) Announcement
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                PTM for progress review scheduled for Saturday, September 20, across all campuses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
