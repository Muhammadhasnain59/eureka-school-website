"use client";

import { useState } from "react";
import { TimetableGrid, DaySchedule } from "@/components/admin/TimetableGrid";
import {
  Calendar,
  Clock,
  Printer,
  Search,
  Filter,
  GraduationCap,
  Sparkles,
  BookOpen,
  FileSpreadsheet,
  Plus,
} from "lucide-react";

const SAMPLE_TIMETABLE: DaySchedule[] = [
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

const SAMPLE_DATESHEET = [
  { date: "12-Oct-2026", day: "Monday", time: "09:00 AM - 11:30 AM", subject: "English Language & Lit", totalMarks: 100, venue: "Main Exam Hall" },
  { date: "14-Oct-2026", day: "Wednesday", time: "09:00 AM - 11:30 AM", subject: "Mathematics", totalMarks: 100, venue: "Main Exam Hall" },
  { date: "16-Oct-2026", day: "Friday", time: "09:00 AM - 11:30 AM", subject: "General Science", totalMarks: 100, venue: "Science Block" },
  { date: "19-Oct-2026", day: "Monday", time: "09:00 AM - 11:30 AM", subject: "Urdu & Nazra", totalMarks: 100, venue: "Main Exam Hall" },
  { date: "21-Oct-2026", day: "Wednesday", time: "09:00 AM - 11:30 AM", subject: "Computer Studies (Practical)", totalMarks: 100, venue: "IT Computer Lab" },
  { date: "23-Oct-2026", day: "Friday", time: "09:00 AM - 11:30 AM", subject: "Islamiyat & Social Studies", totalMarks: 100, venue: "Main Exam Hall" },
];

export default function AdminTimetablePage() {
  const [activeTab, setActiveTab] = useState<"TIMETABLE" | "DATESHEET">("TIMETABLE");
  const [selectedClass, setSelectedClass] = useState("Grade 3 (Green)");
  const [selectedCampus, setSelectedCampus] = useState("Main Campus");

  return (
    <div className="space-y-6">
      {/* Header (Hidden in print) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 print:hidden">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Class Timetable & Exam Date Sheet Studio
          </h1>
          <p className="text-xs text-slate-500">
            Manage period-wise daily class schedules and generate Mid-Term & Final Exam Date Sheets for Montessori through Grade 10.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm"
        >
          <Printer className="w-4 h-4" /> Print Current Schedule
        </button>
      </div>

      {/* Control & Filter Bar (Hidden in print) */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Tab Switcher */}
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
              <span>Exam Date Sheet Generator</span>
            </button>
          </div>

          {/* Class Filter */}
          <div className="flex items-center gap-3">
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#12233f]"
            >
              <option value="Montessori (Blue)">Montessori (Blue)</option>
              <option value="Prep / KG (Rose)">Prep / KG (Rose)</option>
              <option value="Grade 1 (Gold)">Grade 1 (Gold)</option>
              <option value="Grade 3 (Green)">Grade 3 (Green)</option>
              <option value="Grade 5 (Red)">Grade 5 (Red)</option>
              <option value="Grade 10 (Science A)">Grade 10 (Science A)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main View Area */}
      {activeTab === "TIMETABLE" ? (
        <TimetableGrid schedule={SAMPLE_TIMETABLE} classNameTitle={selectedClass} />
      ) : (
        /* Date Sheet View */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4 print:p-0 print:border-none print:shadow-none">
          <div className="text-center pb-4 border-b border-slate-200">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#b8924f] block">
              OFFICIAL EXAMINATION SCHEDULE
            </span>
            <h3 className="text-xl font-black font-display text-[#12233f]">
              Mid-Term Examination Date Sheet 2026–2027
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Class: <strong>{selectedClass}</strong> • Campus: <strong>{selectedCampus}</strong>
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
                {SAMPLE_DATESHEET.map((ds) => (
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

          <div className="p-4 bg-[#faf7ef] rounded-2xl border border-slate-200 text-slate-700 text-xs space-y-1">
            <span className="font-bold text-[#12233f] block">Important Exam Instructions:</span>
            <p>1. Students must arrive at 08:30 AM in full school uniform with their original Student Identity Card.</p>
            <p>2. Electronic gadgets, smartwatches, and extra papers are strictly prohibited inside the Exam Hall.</p>
          </div>
        </div>
      )}
    </div>
  );
}
