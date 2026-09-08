"use client";

import { useState } from "react";
import {
  ClipboardCheck,
  Building2,
  Calendar,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Save,
  CheckCheck,
  TrendingUp,
  Upload,
  FileText,
} from "lucide-react";

interface StudentAttendanceRecord {
  id: string;
  admissionNo: string;
  name: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "LEAVE";
  monthlyPercentage: number;
  totalAbsencesMonth: number;
  remarks?: string;
}

const INITIAL_ROSTER: StudentAttendanceRecord[] = [
  {
    id: "st-1",
    admissionNo: "ERK-2026-001",
    name: "Muhammad Ibrahim",
    status: "PRESENT",
    monthlyPercentage: 96.5,
    totalAbsencesMonth: 1,
  },
  {
    id: "st-2",
    admissionNo: "ERK-2026-002",
    name: "Zainab Fatima",
    status: "PRESENT",
    monthlyPercentage: 100,
    totalAbsencesMonth: 0,
  },
  {
    id: "st-3",
    admissionNo: "ERK-2026-003",
    name: "Ahmed Hassan",
    status: "ABSENT",
    monthlyPercentage: 90.0,
    totalAbsencesMonth: 3,
    remarks: "Sick Leave Application Submitted",
  },
  {
    id: "st-4",
    admissionNo: "ERK-2026-004",
    name: "Ayesha Omer",
    status: "PRESENT",
    monthlyPercentage: 98.2,
    totalAbsencesMonth: 1,
  },
  {
    id: "st-5",
    admissionNo: "ERK-2026-005",
    name: "Hamza Malik",
    status: "LATE",
    monthlyPercentage: 94.0,
    totalAbsencesMonth: 2,
    remarks: "Arrived 15 mins late",
  },
];

export default function AdminStudentAttendancePage() {
  const [campus, setCampus] = useState("Main Campus");
  const [selectedClass, setSelectedClass] = useState("Grade 3");
  const [section, setSection] = useState("Green");
  const [date, setDate] = useState("2026-09-07");
  const [roster, setRoster] = useState<StudentAttendanceRecord[]>(INITIAL_ROSTER);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const presentCount = roster.filter((r) => r.status === "PRESENT").length;
  const absentCount = roster.filter((r) => r.status === "ABSENT").length;
  const lateCount = roster.filter((r) => r.status === "LATE").length;
  const leaveCount = roster.filter((r) => r.status === "LEAVE").length;
  const attendanceRate = ((presentCount + lateCount) / roster.length) * 100;

  const handleStatusChange = (id: string, newStatus: StudentAttendanceRecord["status"]) => {
    setRoster(
      roster.map((student) =>
        student.id === id ? { ...student, status: newStatus } : student
      )
    );
    setSavedSuccess(false);
  };

  const handleMarkAllPresent = () => {
    setRoster(roster.map((s) => ({ ...s, status: "PRESENT" })));
    setSavedSuccess(false);
  };

  const handleSaveAttendance = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Campus-Wise Student Attendance Management
          </h1>
          <p className="text-xs text-slate-500">
            Select Campus ➔ Class ➔ Section to record daily attendance and view monthly percentages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors">
            <Upload className="w-4 h-4 text-[#b8924f]" />
            <span>Upload CSV Sheet</span>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={() => {
                setSavedSuccess(true);
                setTimeout(() => setSavedSuccess(false), 4000);
              }}
              className="hidden"
            />
          </label>

          <button
            onClick={handleMarkAllPresent}
            className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <CheckCheck className="w-4 h-4 text-emerald-600" /> Mark All Present
          </button>
          <button
            onClick={handleSaveAttendance}
            className="px-5 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
          >
            <Save className="w-4 h-4" /> Save Daily Entry
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Attendance saved successfully for {campus} — {selectedClass} ({section}) on {date}!</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-mono">Status: LOGGED</span>
        </div>
      )}

      {/* Filter Selector Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Campus Selector */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#b8924f]" /> Campus
          </label>
          <select
            value={campus}
            onChange={(e) => setCampus(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="Main Campus">Main Campus</option>
            <option value="City Branch">City Branch</option>
          </select>
        </div>

        {/* Class Selector */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#12233f]" /> Class Level
          </label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="Montessori">Montessori</option>
            <option value="Play Group">Play Group</option>
            <option value="Nursery">Nursery</option>
            <option value="Prep / KG">Prep / KG</option>
            <option value="Grade 1">Grade 1</option>
            <option value="Grade 2">Grade 2</option>
            <option value="Grade 3">Grade 3</option>
            <option value="Grade 5">Grade 5</option>
            <option value="Grade 10 (Matric)">Grade 10 (Matric)</option>
          </select>
        </div>

        {/* Section Selector */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#9c2b3d]" /> Section
          </label>
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="Green">Section Green</option>
            <option value="Blue">Section Blue</option>
            <option value="Section A">Section A</option>
          </select>
        </div>

        {/* Date Selector */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-600" /> Attendance Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          />
        </div>
      </div>

      {/* Attendance Stats Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <span className="text-slate-500 text-[11px] block">Total Enrolled</span>
          <span className="text-xl font-extrabold font-display text-[#12233f]">{roster.length}</span>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-emerald-800">
          <span className="text-[11px] font-bold block">Present</span>
          <span className="text-xl font-extrabold font-display">{presentCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-center text-rose-800">
          <span className="text-[11px] font-bold block">Absent</span>
          <span className="text-xl font-extrabold font-display">{absentCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center text-amber-800">
          <span className="text-[11px] font-bold block">Late</span>
          <span className="text-xl font-extrabold font-display">{lateCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#12233f] text-white text-center col-span-2 sm:col-span-1">
          <span className="text-slate-300 text-[11px] block">Class Rate %</span>
          <span className="text-xl font-extrabold font-display text-[#b8924f]">
            {attendanceRate.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Interactive Attendance Roster */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold font-display text-[#12233f] text-sm">
            Student Roster — {selectedClass} ({section})
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            Date: {date}
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {roster.map((st) => (
            <div
              key={st.id}
              className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#9c2b3d]">{st.admissionNo}</span>
                  <h4 className="text-sm font-bold text-slate-900">{st.name}</h4>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <TrendingUp className="w-3 h-3" /> Monthly Attendance: {st.monthlyPercentage}%
                  </span>
                  <span>Absences This Month: {st.totalAbsencesMonth}</span>
                </div>
              </div>

              {/* Status Toggle Button Group */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                {[
                  { status: "PRESENT", label: "Present", color: "bg-emerald-600 text-white" },
                  { status: "ABSENT", label: "Absent", color: "bg-rose-600 text-white" },
                  { status: "LATE", label: "Late", color: "bg-amber-500 text-white" },
                  { status: "LEAVE", label: "Leave", color: "bg-indigo-600 text-white" },
                ].map((btn) => (
                  <button
                    key={btn.status}
                    type="button"
                    onClick={() => handleStatusChange(st.id, btn.status as StudentAttendanceRecord["status"])}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      st.status === btn.status
                        ? `${btn.color} shadow-xs scale-105`
                        : "text-slate-600 hover:bg-white"
                    }`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
