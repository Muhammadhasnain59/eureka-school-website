"use client";

import { useState } from "react";
import { FileSpreadsheet, Printer, Download, CheckCircle2, FileText, Filter, Sparkles, Building2 } from "lucide-react";

interface ReportConfig {
  id: string;
  title: string;
  category: "ATTENDANCE" | "RESULTS" | "STAFF";
  description: string;
  lastGenerated: string;
  format: "PDF" | "CSV / Excel";
}

const REPORT_ITEMS: ReportConfig[] = [
  {
    id: "rep-1",
    title: "Campus-Wise Monthly Attendance Summary",
    category: "ATTENDANCE",
    description: "Detailed present, absent, and leave counts breakdown for Main Campus and City Branch.",
    lastGenerated: "Today at 09:00 AM",
    format: "PDF",
  },
  {
    id: "rep-2",
    title: "Class-Wise Student Attendance Report (Montessori – Grade 10)",
    category: "ATTENDANCE",
    description: "Section-by-section student attendance log and percentage statistics.",
    lastGenerated: "Yesterday",
    format: "CSV / Excel",
  },
  {
    id: "rep-3",
    title: "Mid-Term Examination Result & Marksheet Summary",
    category: "RESULTS",
    description: "Subject-wise marks, total marks, percentage, and letter grade breakdown for all students.",
    lastGenerated: "Sept 05, 2026",
    format: "PDF",
  },
  {
    id: "rep-4",
    title: "Staff Monthly Attendance & Leave Roster Report",
    category: "STAFF",
    description: "Comprehensive employee ID log of teacher attendance, late entries, and approved leaves.",
    lastGenerated: "Sept 01, 2026",
    format: "CSV / Excel",
  },
];

export default function AdminReportsPage() {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleTriggerReport = (title: string, format: string) => {
    if (format === "PDF") {
      window.print();
    } else {
      setDownloadSuccess(`Generated and downloaded ${title} (.CSV File)`);
      setTimeout(() => setDownloadSuccess(null), 4000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Printable & Downloadable School Reports
          </h1>
          <p className="text-xs text-slate-500">
            Generate and export printable PDF report cards, class attendance logs, and Excel CSV marksheets.
          </p>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{downloadSuccess}</span>
        </div>
      )}

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {REPORT_ITEMS.map((rep) => (
          <div
            key={rep.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                    rep.category === "ATTENDANCE"
                      ? "bg-emerald-100 text-emerald-800"
                      : rep.category === "RESULTS"
                      ? "bg-rose-100 text-rose-800"
                      : "bg-indigo-100 text-indigo-800"
                  }`}
                >
                  {rep.category} REPORT
                </span>
                <span className="text-[11px] text-slate-400 font-mono">Format: {rep.format}</span>
              </div>

              <h3 className="text-base font-bold font-display text-[#12233f] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#b8924f]" /> {rep.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{rep.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-400">Last Generated: {rep.lastGenerated}</span>
              <button
                onClick={() => handleTriggerReport(rep.title, rep.format)}
                className="px-4 py-2 rounded-xl bg-[#12233f] hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                {rep.format === "PDF" ? <Printer className="w-4 h-4 text-[#b8924f]" /> : <Download className="w-4 h-4 text-[#b8924f]" />}
                {rep.format === "PDF" ? "Print PDF Report" : "Export Excel CSV"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
