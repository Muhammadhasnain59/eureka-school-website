"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, XCircle, Clock, TrendingUp, Filter } from "lucide-react";

interface AttendanceLogItem {
  date: string;
  day: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "LEAVE";
  remarks?: string;
}

const ATTENDANCE_LOGS: AttendanceLogItem[] = [
  { date: "Sept 07, 2026", day: "Monday", status: "PRESENT" },
  { date: "Sept 06, 2026", day: "Sunday", status: "PRESENT" },
  { date: "Sept 05, 2026", day: "Saturday", status: "PRESENT" },
  { date: "Sept 04, 2026", day: "Friday", status: "LATE", remarks: "Arrived at 08:15 AM" },
  { date: "Sept 03, 2026", day: "Thursday", status: "PRESENT" },
  { date: "Sept 02, 2026", day: "Wednesday", status: "PRESENT" },
  { date: "Sept 01, 2026", day: "Tuesday", status: "ABSENT", remarks: "Approved Sick Leave" },
  { date: "Aug 31, 2026", day: "Monday", status: "PRESENT" },
];

export default function ParentAttendancePage() {
  const [selectedMonth, setSelectedMonth] = useState("September 2026");

  const presentCount = 28;
  const absentCount = 1;
  const lateCount = 1;
  const overallRate = 96.5;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Daily & Monthly Attendance History
          </h1>
          <p className="text-xs text-slate-500">
            Monitor daily arrival records, absence history, and monthly attendance percentages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="September 2026">September 2026</option>
            <option value="August 2026">August 2026</option>
          </select>
        </div>
      </div>

      {/* Attendance Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 text-center space-y-1">
          <span className="text-xs font-bold text-slate-500 block">TOTAL WORKING DAYS</span>
          <span className="text-2xl font-extrabold font-display text-[#12233f]">30 Days</span>
        </div>

        <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-1 text-emerald-800">
          <span className="text-xs font-bold block">DAYS PRESENT</span>
          <span className="text-2xl font-extrabold font-display">{presentCount} Days</span>
        </div>

        <div className="p-5 rounded-3xl bg-rose-50 border border-rose-200 text-center space-y-1 text-rose-800">
          <span className="text-xs font-bold block">DAYS ABSENT</span>
          <span className="text-2xl font-extrabold font-display">{absentCount} Day</span>
        </div>

        <div className="p-5 rounded-3xl bg-[#12233f] text-white text-center space-y-1 col-span-2 sm:col-span-1">
          <span className="text-xs font-bold text-slate-300 block">MONTHLY RATE %</span>
          <span className="text-2xl font-extrabold font-display text-[#b8924f]">{overallRate}%</span>
        </div>
      </div>

      {/* Daily Attendance Logs Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold font-display text-[#12233f] text-sm">
            Attendance Log — {selectedMonth}
          </h3>
          <span className="text-xs text-slate-500 font-mono">Muhammad Ibrahim (Grade 3 Green)</span>
        </div>

        <div className="divide-y divide-slate-100">
          {ATTENDANCE_LOGS.map((log) => (
            <div key={log.date} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-xs">{log.date}</span>
                  <span className="text-xs text-slate-400 font-medium">({log.day})</span>
                </div>
                {log.remarks && (
                  <p className="text-[11px] text-slate-500 italic">Notes: {log.remarks}</p>
                )}
              </div>

              <span
                className={`px-3 py-1 rounded-full font-extrabold text-xs uppercase ${
                  log.status === "PRESENT"
                    ? "bg-emerald-100 text-emerald-800"
                    : log.status === "LATE"
                    ? "bg-amber-100 text-amber-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
