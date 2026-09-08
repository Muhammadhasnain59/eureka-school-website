"use client";

import { useState } from "react";
import {
  UserCheck,
  Building2,
  Calendar,
  Save,
  CheckCheck,
  CheckCircle2,
  TrendingUp,
  Upload,
} from "lucide-react";

interface StaffAttendanceRecord {
  id: string;
  employeeId: string;
  name: string;
  designation: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "LEAVE";
  monthlyPercentage: number;
  remarks?: string;
}

const INITIAL_STAFF_ROSTER: StaffAttendanceRecord[] = [
  {
    id: "sf-1",
    employeeId: "EMP-101",
    name: "Mrs. Ayesha Khan",
    designation: "Senior Mathematics Teacher",
    status: "PRESENT",
    monthlyPercentage: 100,
  },
  {
    id: "sf-2",
    employeeId: "EMP-102",
    name: "Mr. Imran Shah",
    designation: "Head of Science Dept.",
    status: "PRESENT",
    monthlyPercentage: 98.0,
  },
  {
    id: "sf-3",
    employeeId: "EMP-103",
    name: "Ms. Sadia Naeem",
    designation: "Montessori Lead Educator",
    status: "LEAVE",
    monthlyPercentage: 95.0,
    remarks: "Casual Leave Approved",
  },
  {
    id: "sf-4",
    employeeId: "EMP-104",
    name: "Mr. Usman Tariq",
    designation: "Campus Administrator",
    status: "PRESENT",
    monthlyPercentage: 99.0,
  },
];

export default function AdminStaffAttendancePage() {
  const [campus, setCampus] = useState("Main Campus");
  const [date, setDate] = useState("2026-09-07");
  const [roster, setRoster] = useState<StaffAttendanceRecord[]>(INITIAL_STAFF_ROSTER);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const presentCount = roster.filter((r) => r.status === "PRESENT").length;
  const absentCount = roster.filter((r) => r.status === "ABSENT").length;
  const lateCount = roster.filter((r) => r.status === "LATE").length;
  const leaveCount = roster.filter((r) => r.status === "LEAVE").length;
  const attendanceRate = ((presentCount + lateCount) / roster.length) * 100;

  const handleStatusChange = (id: string, newStatus: StaffAttendanceRecord["status"]) => {
    setRoster(
      roster.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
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
            Campus-Wise Staff Attendance Management
          </h1>
          <p className="text-xs text-slate-500">
            Select Campus and record daily staff attendance (Present, Absent, Late, Leave) with monthly summaries.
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
            <Save className="w-4 h-4" /> Save Staff Attendance
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Staff attendance saved successfully for {campus} on {date}!</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-mono">Status: SAVED</span>
        </div>
      )}

      {/* Filter Selector Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#b8924f]" /> Select Campus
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

      {/* Attendance Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center">
          <span className="text-slate-500 text-[11px] block">Total Staff</span>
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
          <span className="text-[11px] font-bold block">On Leave</span>
          <span className="text-xl font-extrabold font-display">{leaveCount}</span>
        </div>
        <div className="p-4 rounded-2xl bg-[#12233f] text-white text-center col-span-2 sm:col-span-1">
          <span className="text-slate-300 text-[11px] block">Staff Rate %</span>
          <span className="text-xl font-extrabold font-display text-[#b8924f]">
            {attendanceRate.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Staff Roster List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold font-display text-[#12233f] text-sm">
            Staff Roster — {campus}
          </h3>
          <span className="text-xs text-slate-500 font-mono">Date: {date}</span>
        </div>

        <div className="divide-y divide-slate-100">
          {roster.map((st) => (
            <div
              key={st.id}
              className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#b8924f]">{st.employeeId}</span>
                  <h4 className="text-sm font-bold text-slate-900">{st.name}</h4>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">{st.designation}</span>
                  <span className="flex items-center gap-1 text-emerald-700 font-bold">
                    <TrendingUp className="w-3 h-3" /> Monthly Attendance: {st.monthlyPercentage}%
                  </span>
                </div>
              </div>

              {/* Status Toggle Buttons */}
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
                    onClick={() => handleStatusChange(st.id, btn.status as StaffAttendanceRecord["status"])}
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
