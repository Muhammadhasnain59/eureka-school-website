"use client";

import { useState } from "react";
import { GraduationCap, Award, Printer, CheckCircle2, FileText, Sparkles, BookOpen } from "lucide-react";

interface SubjectMark {
  subject: string;
  maxMarks: number;
  obtainedMarks: number;
  grade: string;
  remarks: string;
}

const SUBJECT_MARKS: SubjectMark[] = [
  { subject: "English Language & Literature", maxMarks: 100, obtainedMarks: 88, grade: "A", remarks: "Excellent reading fluency and comprehension." },
  { subject: "Mathematics & Analytical Logic", maxMarks: 100, obtainedMarks: 95, grade: "A+", remarks: "Outstanding problem solving and mental math." },
  { subject: "Science Inquiry & Discovery", maxMarks: 100, obtainedMarks: 92, grade: "A+", remarks: "Great conceptual understanding of core topics." },
  { subject: "Urdu Language & Expression", maxMarks: 100, obtainedMarks: 85, grade: "A", remarks: "Good grammar and vocabulary." },
  { subject: "Islamiyat & Quranic Akhlaq", maxMarks: 100, obtainedMarks: 96, grade: "A+", remarks: "Exceptional knowledge of Islamic values and Tajweed." },
];

export default function ParentResultsPage() {
  const [selectedTerm, setSelectedTerm] = useState("Mid-Term Examination 2026–27");

  const totalMax = SUBJECT_MARKS.reduce((acc, s) => acc + s.maxMarks, 0);
  const totalObtained = SUBJECT_MARKS.reduce((acc, s) => acc + s.obtainedMarks, 0);
  const overallPercentage = ((totalObtained / totalMax) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Student Examination Report Card
          </h1>
          <p className="text-xs text-slate-500">
            View subject-wise marks, total obtained marks, percentage, and letter grade.
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="px-5 py-2.5 rounded-xl bg-[#12233f] hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Printer className="w-4 h-4 text-[#b8924f]" /> Print Official Report Card
        </button>
      </div>

      {/* Student Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-bold text-[#b8924f] uppercase tracking-wider block">
            STUDENT REPORT CARD
          </span>
          <h2 className="text-xl font-bold font-display text-[#12233f]">Muhammad Ibrahim</h2>
          <p className="text-xs text-slate-500">
            Admission No: <strong>ERK-2026-001</strong> · Class: <strong>Grade 3 (Green)</strong> · Campus: <strong>Main Campus</strong>
          </p>
        </div>

        {/* Term Selector */}
        <div className="space-y-1 min-w-[220px]">
          <label className="text-xs font-bold text-slate-700">Select Exam Term:</label>
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="Mid-Term Examination 2026–27">Mid-Term Examination 2026–27</option>
            <option value="September Assessment Test">September Assessment Test</option>
          </select>
        </div>
      </div>

      {/* Overall Score Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">TOTAL MARKS OBTAINED</span>
          <span className="text-3xl font-extrabold font-display text-[#12233f] block">
            {totalObtained} / {totalMax}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs text-center space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">OVERALL PERCENTAGE</span>
          <span className="text-3xl font-extrabold font-display text-emerald-700 block">
            {overallPercentage}%
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#12233f] text-white shadow-xs text-center space-y-1">
          <span className="text-xs font-bold uppercase text-slate-300">FINAL LETTER GRADE</span>
          <span className="text-3xl font-extrabold font-display text-[#b8924f] block">
            Grade A+
          </span>
        </div>
      </div>

      {/* Subject Breakdown Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold font-display text-[#12233f] text-sm">
            Subject-Wise Marks Breakdown — {selectedTerm}
          </h3>
          <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Result Verified
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Subject Name</th>
                <th className="p-4 font-bold text-center">Maximum Marks</th>
                <th className="p-4 font-bold text-center">Obtained Marks</th>
                <th className="p-4 font-bold text-center">Grade</th>
                <th className="p-4 font-bold">Teacher Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SUBJECT_MARKS.map((s) => (
                <tr key={s.subject} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-900 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#b8924f] shrink-0" />
                    <span>{s.subject}</span>
                  </td>
                  <td className="p-4 text-center text-slate-600 font-semibold">{s.maxMarks}</td>
                  <td className="p-4 text-center font-extrabold text-[#12233f]">{s.obtainedMarks}</td>
                  <td className="p-4 text-center">
                    <span className="px-3 py-1 rounded-full font-extrabold text-xs bg-emerald-100 text-emerald-800">
                      {s.grade}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 italic">{s.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
