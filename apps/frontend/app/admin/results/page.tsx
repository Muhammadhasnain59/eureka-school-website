"use client";

import { useState } from "react";
import { GraduationCap, Building2, Filter, Award, Save, Download, Sparkles, CheckCircle2 } from "lucide-react";

interface StudentResultItem {
  id: string;
  admissionNo: string;
  name: string;
  english: number;
  math: number;
  science: number;
  urdu: number;
  islamiyat: number;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: string;
}

const INITIAL_RESULTS: StudentResultItem[] = [
  {
    id: "r-1",
    admissionNo: "ERK-2026-001",
    name: "Muhammad Ibrahim",
    english: 88,
    math: 95,
    science: 92,
    urdu: 85,
    islamiyat: 96,
    totalMarks: 500,
    obtainedMarks: 456,
    percentage: 91.2,
    grade: "A+",
  },
  {
    id: "r-2",
    admissionNo: "ERK-2026-002",
    name: "Zainab Fatima",
    english: 90,
    math: 92,
    science: 94,
    urdu: 89,
    islamiyat: 98,
    totalMarks: 500,
    obtainedMarks: 463,
    percentage: 92.6,
    grade: "A+",
  },
  {
    id: "r-3",
    admissionNo: "ERK-2026-003",
    name: "Ahmed Hassan",
    english: 72,
    math: 68,
    science: 75,
    urdu: 70,
    islamiyat: 80,
    totalMarks: 500,
    obtainedMarks: 365,
    percentage: 73.0,
    grade: "B",
  },
  {
    id: "r-4",
    admissionNo: "ERK-2026-004",
    name: "Ayesha Omer",
    english: 85,
    math: 88,
    science: 90,
    urdu: 82,
    islamiyat: 92,
    totalMarks: 500,
    obtainedMarks: 437,
    percentage: 87.4,
    grade: "A",
  },
];

export default function AdminResultsPage() {
  const [campus, setCampus] = useState("Main Campus");
  const [selectedClass, setSelectedClass] = useState("Grade 3");
  const [section, setSection] = useState("Green");
  const [examTerm, setExamTerm] = useState("Mid-Term Examination 2026–27");
  const [results, setResults] = useState<StudentResultItem[]>(INITIAL_RESULTS);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [maxMarks, setMaxMarks] = useState({
    english: 100,
    math: 100,
    science: 100,
    urdu: 100,
    islamiyat: 100,
  });

  const totalMaxMarks =
    maxMarks.english + maxMarks.math + maxMarks.science + maxMarks.urdu + maxMarks.islamiyat;

  const calculateGrade = (pct: number) => {
    if (pct >= 90) return "A+";
    if (pct >= 80) return "A";
    if (pct >= 70) return "B";
    if (pct >= 60) return "C";
    return "F";
  };

  const handleMaxMarksChange = (field: keyof typeof maxMarks, value: number) => {
    const validVal = Math.max(1, value);
    const updatedMax = { ...maxMarks, [field]: validVal };
    setMaxMarks(updatedMax);

    const newTotalMax =
      updatedMax.english + updatedMax.math + updatedMax.science + updatedMax.urdu + updatedMax.islamiyat;

    setResults(
      results.map((st) => {
        const obtained = st.english + st.math + st.science + st.urdu + st.islamiyat;
        const pct = (obtained / newTotalMax) * 100;
        return {
          ...st,
          totalMarks: newTotalMax,
          obtainedMarks: obtained,
          percentage: parseFloat(pct.toFixed(1)),
          grade: calculateGrade(pct),
        };
      })
    );
    setSavedSuccess(false);
  };

  const handleSetAllMaxMarks = (val: number) => {
    const updatedMax = {
      english: val,
      math: val,
      science: val,
      urdu: val,
      islamiyat: val,
    };
    setMaxMarks(updatedMax);
    const newTotalMax = val * 5;

    setResults(
      results.map((st) => {
        const obtained = st.english + st.math + st.science + st.urdu + st.islamiyat;
        const pct = (obtained / newTotalMax) * 100;
        return {
          ...st,
          totalMarks: newTotalMax,
          obtainedMarks: obtained,
          percentage: parseFloat(pct.toFixed(1)),
          grade: calculateGrade(pct),
        };
      })
    );
    setSavedSuccess(false);
  };

  const handleMarkChange = (id: string, field: "english" | "math" | "science" | "urdu" | "islamiyat", value: number) => {
    setResults(
      results.map((st) => {
        if (st.id !== id) return st;
        const updated = { ...st, [field]: value };
        const obtained = updated.english + updated.math + updated.science + updated.urdu + updated.islamiyat;
        const pct = (obtained / totalMaxMarks) * 100;
        return {
          ...updated,
          totalMarks: totalMaxMarks,
          obtainedMarks: obtained,
          percentage: parseFloat(pct.toFixed(1)),
          grade: calculateGrade(pct),
        };
      })
    );
    setSavedSuccess(false);
  };

  const handlePublishResults = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Class-Wise Examination Results & Marksheets
          </h1>
          <p className="text-xs text-slate-500">
            Record term marks, calculate subject percentages, auto-generate letter grades, and publish report cards.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePublishResults}
            className="px-5 py-2.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
          >
            <Save className="w-4 h-4" /> Save & Publish Results
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Results for {selectedClass} ({section}) published successfully for Parents Portal!</span>
          </div>
          <span className="text-[11px] text-emerald-700 font-mono">Status: PUBLISHED</span>
        </div>
      )}

      {/* Filter Selector Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <option value="Prep / KG">Prep / KG</option>
            <option value="Grade 1">Grade 1</option>
            <option value="Grade 3">Grade 3</option>
            <option value="Grade 5">Grade 5</option>
            <option value="Grade 10 (Matric)">Grade 10 (Matric)</option>
          </select>
        </div>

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

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#b8924f]" /> Examination / Term
          </label>
          <select
            value={examTerm}
            onChange={(e) => setExamTerm(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
          >
            <option value="Mid-Term Examination 2026–27">Mid-Term Examination 2026–27</option>
            <option value="Final Term Examination 2026–27">Final Term Examination 2026–27</option>
            <option value="September Assessment Test">September Assessment Test</option>
          </select>
        </div>
      </div>

      {/* Grade Sheet Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold font-display text-[#12233f] text-sm">
              Subject Marksheet — {selectedClass} ({section}) — {examTerm}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Modify individual subject max marks below or use quick presets. Total Max Marks:{" "}
              <strong className="text-[#9c2b3d] font-mono">{totalMaxMarks} Marks</strong>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quick Presets:</span>
            {[50, 70, 80, 100].map((presetVal) => (
              <button
                key={presetVal}
                type="button"
                onClick={() => handleSetAllMaxMarks(presetVal)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-all border ${
                  maxMarks.english === presetVal &&
                  maxMarks.math === presetVal &&
                  maxMarks.science === presetVal &&
                  maxMarks.urdu === presetVal &&
                  maxMarks.islamiyat === presetVal
                    ? "bg-[#12233f] text-white border-[#12233f] shadow-xs"
                    : "bg-[#faf7ef] text-slate-700 border-slate-200 hover:bg-slate-200"
                }`}
              >
                {presetVal} Each
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Admission No</th>
                <th className="p-4 font-bold">Student Name</th>

                {/* Dynamic Subject Max Mark Input Headers */}
                <th className="p-3 font-bold text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span>English</span>
                    <div className="flex items-center gap-1 text-[10px] text-amber-300 font-normal">
                      <span>Max:</span>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={maxMarks.english}
                        onChange={(e) => handleMaxMarksChange("english", Number(e.target.value))}
                        className="w-12 text-center bg-white/20 text-white font-mono font-bold rounded px-1 py-0.5 border border-white/40 focus:bg-white focus:text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </th>

                <th className="p-3 font-bold text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span>Math</span>
                    <div className="flex items-center gap-1 text-[10px] text-amber-300 font-normal">
                      <span>Max:</span>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={maxMarks.math}
                        onChange={(e) => handleMaxMarksChange("math", Number(e.target.value))}
                        className="w-12 text-center bg-white/20 text-white font-mono font-bold rounded px-1 py-0.5 border border-white/40 focus:bg-white focus:text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </th>

                <th className="p-3 font-bold text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span>Science</span>
                    <div className="flex items-center gap-1 text-[10px] text-amber-300 font-normal">
                      <span>Max:</span>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={maxMarks.science}
                        onChange={(e) => handleMaxMarksChange("science", Number(e.target.value))}
                        className="w-12 text-center bg-white/20 text-white font-mono font-bold rounded px-1 py-0.5 border border-white/40 focus:bg-white focus:text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </th>

                <th className="p-3 font-bold text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span>Urdu</span>
                    <div className="flex items-center gap-1 text-[10px] text-amber-300 font-normal">
                      <span>Max:</span>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={maxMarks.urdu}
                        onChange={(e) => handleMaxMarksChange("urdu", Number(e.target.value))}
                        className="w-12 text-center bg-white/20 text-white font-mono font-bold rounded px-1 py-0.5 border border-white/40 focus:bg-white focus:text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </th>

                <th className="p-3 font-bold text-center">
                  <div className="flex flex-col items-center gap-1">
                    <span>Islamiyat</span>
                    <div className="flex items-center gap-1 text-[10px] text-amber-300 font-normal">
                      <span>Max:</span>
                      <input
                        type="number"
                        min={1}
                        max={500}
                        value={maxMarks.islamiyat}
                        onChange={(e) => handleMaxMarksChange("islamiyat", Number(e.target.value))}
                        className="w-12 text-center bg-white/20 text-white font-mono font-bold rounded px-1 py-0.5 border border-white/40 focus:bg-white focus:text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </th>

                <th className="p-4 font-bold text-center">Total Obtained</th>
                <th className="p-4 font-bold text-center">Percentage %</th>
                <th className="p-4 font-bold text-center">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono font-bold text-[#9c2b3d]">{r.admissionNo}</td>
                  <td className="p-4 font-bold text-slate-900">{r.name}</td>

                  {/* Marks Inputs */}
                  <td className="p-3 text-center">
                    <input
                      type="number"
                      max={maxMarks.english}
                      min={0}
                      value={r.english}
                      onChange={(e) => handleMarkChange(r.id, "english", Number(e.target.value))}
                      className="w-16 px-2 py-1 text-center font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                    />
                  </td>
                  <td className="p-3 text-center">
                    <input
                      type="number"
                      max={maxMarks.math}
                      min={0}
                      value={r.math}
                      onChange={(e) => handleMarkChange(r.id, "math", Number(e.target.value))}
                      className="w-16 px-2 py-1 text-center font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                    />
                  </td>
                  <td className="p-3 text-center">
                    <input
                      type="number"
                      max={maxMarks.science}
                      min={0}
                      value={r.science}
                      onChange={(e) => handleMarkChange(r.id, "science", Number(e.target.value))}
                      className="w-16 px-2 py-1 text-center font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                    />
                  </td>
                  <td className="p-3 text-center">
                    <input
                      type="number"
                      max={maxMarks.urdu}
                      min={0}
                      value={r.urdu}
                      onChange={(e) => handleMarkChange(r.id, "urdu", Number(e.target.value))}
                      className="w-16 px-2 py-1 text-center font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                    />
                  </td>
                  <td className="p-3 text-center">
                    <input
                      type="number"
                      max={maxMarks.islamiyat}
                      min={0}
                      value={r.islamiyat}
                      onChange={(e) => handleMarkChange(r.id, "islamiyat", Number(e.target.value))}
                      className="w-16 px-2 py-1 text-center font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                    />
                  </td>

                  {/* Calculated Stats */}
                  <td className="p-4 text-center font-extrabold text-[#12233f]">
                    {r.obtainedMarks} / {r.totalMarks}
                  </td>
                  <td className="p-4 text-center font-bold text-slate-800">{r.percentage}%</td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full font-extrabold text-xs ${
                        r.grade === "A+" || r.grade === "A"
                          ? "bg-emerald-100 text-emerald-800"
                          : r.grade === "B"
                          ? "bg-indigo-100 text-indigo-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {r.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
