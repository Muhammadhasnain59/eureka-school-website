"use client";

import { useState } from "react";
import { TimetableGrid, DaySchedule } from "@/components/admin/TimetableGrid";
import { Clock, Calendar, Printer, GraduationCap, Sparkles } from "lucide-react";

const PARENT_STUDENT_SCHEDULE: DaySchedule[] = [
  {
    dayName: "Monday",
    periods: [
      { periodNo: 1, timeSlot: "08:00 AM", subject: "Mathematics", teacher: "Mrs. Ayesha", room: "Room 102", colorBg: "bg-blue-100 border-blue-200 text-blue-900" },
      { periodNo: 2, timeSlot: "08:45 AM", subject: "English Lit", teacher: "Mr. Bilal", room: "Room 102", colorBg: "bg-purple-100 border-purple-200 text-purple-900" },
      { periodNo: 3, timeSlot: "09:30 AM", subject: "Gen Science", teacher: "Mrs. Ayesha", room: "Science Lab", colorBg: "bg-emerald-100 border-emerald-200 text-emerald-900" },
      { periodNo: 4, timeSlot: "10:15 AM", subject: "Urdu", teacher: "Ms. Sadia", room: "Room 102", colorBg: "bg-amber-100 border-amber-200 text-amber-900" },
      { periodNo: 5, timeSlot: "11:15 AM", subject: "Islamiyat", teacher: "Qari Usman", room: "Room 102", colorBg: "bg-[#faf7ef] border-slate-300 text-slate-900" },
      { periodNo: 6, timeSlot: "12:00 PM", subject: "Computer Studies", teacher: "Mr. Hamza", room: "IT Lab 1", colorBg: "bg-cyan-100 border-cyan-200 text-cyan-900" },
      { periodNo: 7, timeSlot: "12:45 PM", subject: "Social Studies", teacher: "Ms. Hina", room: "Room 102", colorBg: "bg-indigo-100 border-indigo-200 text-indigo-900" },
      { periodNo: 8, timeSlot: "01:30 PM", subject: "Physical Ed", teacher: "Coach Tariq", room: "Ground", colorBg: "bg-rose-100 border-rose-200 text-rose-900" },
    ],
  },
  {
    dayName: "Tuesday",
    periods: [
      { periodNo: 1, timeSlot: "08:00 AM", subject: "English Lit", teacher: "Mr. Bilal", room: "Room 102", colorBg: "bg-purple-100 border-purple-200 text-purple-900" },
      { periodNo: 2, timeSlot: "08:45 AM", subject: "Mathematics", teacher: "Mrs. Ayesha", room: "Room 102", colorBg: "bg-blue-100 border-blue-200 text-blue-900" },
      { periodNo: 3, timeSlot: "09:30 AM", subject: "Computer Studies", teacher: "Mr. Hamza", room: "IT Lab 1", colorBg: "bg-cyan-100 border-cyan-200 text-cyan-900" },
      { periodNo: 4, timeSlot: "10:15 AM", subject: "Gen Science", teacher: "Mrs. Ayesha", room: "Science Lab", colorBg: "bg-emerald-100 border-emerald-200 text-emerald-900" },
      { periodNo: 5, timeSlot: "11:15 AM", subject: "Urdu", teacher: "Ms. Sadia", room: "Room 102", colorBg: "bg-amber-100 border-amber-200 text-amber-900" },
      { periodNo: 6, timeSlot: "12:00 PM", subject: "Islamiyat", teacher: "Qari Usman", room: "Room 102", colorBg: "bg-[#faf7ef] border-slate-300 text-slate-900" },
      { periodNo: 7, timeSlot: "12:45 PM", subject: "Art & Crafts", teacher: "Ms. Zoya", room: "Art Room", colorBg: "bg-pink-100 border-pink-200 text-pink-900" },
      { periodNo: 8, timeSlot: "01:30 PM", subject: "Library Hour", teacher: "Mrs. Nida", room: "Library", colorBg: "bg-[#faf7ef] border-slate-300 text-slate-900" },
    ],
  },
];

const PARENT_DATESHEET = [
  { date: "12-Oct-2026", day: "Monday", time: "09:00 AM - 11:30 AM", subject: "English Language & Lit", totalMarks: 100, venue: "Main Exam Hall" },
  { date: "14-Oct-2026", day: "Wednesday", time: "09:00 AM - 11:30 AM", subject: "Mathematics", totalMarks: 100, venue: "Main Exam Hall" },
  { date: "16-Oct-2026", day: "Friday", time: "09:00 AM - 11:30 AM", subject: "General Science", totalMarks: 100, venue: "Science Block" },
  { date: "19-Oct-2026", day: "Monday", time: "09:00 AM - 11:30 AM", subject: "Urdu & Nazra", totalMarks: 100, venue: "Main Exam Hall" },
  { date: "21-Oct-2026", day: "Wednesday", time: "09:00 AM - 11:30 AM", subject: "Computer Studies (Practical)", totalMarks: 100, venue: "IT Computer Lab" },
  { date: "23-Oct-2026", day: "Friday", time: "09:00 AM - 11:30 AM", subject: "Islamiyat & Social Studies", totalMarks: 100, venue: "Main Exam Hall" },
];

export default function ParentTimetablePage() {
  const [activeTab, setActiveTab] = useState<"TIMETABLE" | "DATESHEET">("TIMETABLE");

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white p-6 sm:p-8 rounded-3xl shadow-md space-y-3 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none p-6">
          <Clock size={240} />
        </div>
        <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest">
          STUDENT CLASS SCHEDULE & DATESHEET
        </span>
        <h1 className="text-2xl sm:text-3xl font-black font-display text-white">
          Timetable & Exam Date Sheet
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
          Weekly period schedule and Mid-Term examination date sheet for <strong>Muhammad Ibrahim (Grade 3 Green)</strong>.
        </p>
      </div>

      {/* Control Bar */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 bg-[#faf7ef] p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => setActiveTab("TIMETABLE")}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === "TIMETABLE"
                ? "bg-[#12233f] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Clock className="w-4 h-4 text-[#b8924f]" />
            <span>Weekly Class Timetable</span>
          </button>

          <button
            onClick={() => setActiveTab("DATESHEET")}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === "DATESHEET"
                ? "bg-[#12233f] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Calendar className="w-4 h-4 text-[#b8924f]" />
            <span>Exam Date Sheet</span>
          </button>
        </div>

        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-xs"
        >
          <Printer className="w-4 h-4" /> Print Schedule
        </button>
      </div>

      {/* Main View Area */}
      {activeTab === "TIMETABLE" ? (
        <TimetableGrid schedule={PARENT_STUDENT_SCHEDULE} classNameTitle="Grade 3 Green" />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="text-center pb-4 border-b border-slate-200">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#b8924f] block">
              EUREKA SCHOOL SYSTEM
            </span>
            <h3 className="text-xl font-black font-display text-[#12233f]">
              Mid-Term Examination Date Sheet 2026–2027
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Student: <strong>Muhammad Ibrahim (Grade 3 Green)</strong>
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#12233f] text-white font-display">
                  <th className="p-3.5 font-bold">Exam Date</th>
                  <th className="p-3.5 font-bold">Day</th>
                  <th className="p-3.5 font-bold">Paper Timing</th>
                  <th className="p-3.5 font-bold">Subject Paper</th>
                  <th className="p-3.5 font-bold">Total Marks</th>
                  <th className="p-3.5 font-bold">Exam Venue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PARENT_DATESHEET.map((ds) => (
                  <tr key={ds.date} className="hover:bg-slate-50">
                    <td className="p-3.5 font-mono font-bold text-[#9c2b3d]">{ds.date}</td>
                    <td className="p-3.5 font-bold text-slate-800">{ds.day}</td>
                    <td className="p-3.5 font-medium text-slate-600">{ds.time}</td>
                    <td className="p-3.5 font-bold text-slate-900">{ds.subject}</td>
                    <td className="p-3.5 font-extrabold text-slate-900">{ds.totalMarks} Marks</td>
                    <td className="p-3.5 font-medium text-slate-700">{ds.venue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
