"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Search,
  Filter,
  FileText,
  User,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Lock,
  DollarSign,
  GraduationCap,
  ClipboardCheck,
  Eye,
  X,
  Sparkles,
} from "lucide-react";

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: "ADMIN" | "TEACHER" | "PARENT";
  category: "MARKS" | "ATTENDANCE" | "FEE" | "STUDENT_RECORD" | "SECURITY";
  actionTitle: string;
  targetEntity: string;
  ipAddress: string;
  oldValue?: string;
  newValue?: string;
  status: "SUCCESS" | "WARNING";
}

const SAMPLE_AUDIT_LOGS: AuditLogItem[] = [
  {
    id: "log-101",
    timestamp: "07-Sept-2026 04:32 PM",
    actorName: "Mrs. Ayesha Khan",
    actorRole: "TEACHER",
    category: "MARKS",
    actionTitle: "Updated Mathematics Marks",
    targetEntity: "Muhammad Ibrahim (Grade 3)",
    ipAddress: "192.168.1.45",
    oldValue: "85 / 100",
    newValue: "92 / 100",
    status: "SUCCESS",
  },
  {
    id: "log-102",
    timestamp: "07-Sept-2026 03:15 PM",
    actorName: "School Administrator",
    actorRole: "ADMIN",
    category: "FEE",
    actionTitle: "Cleared Monthly Fee Slip",
    targetEntity: "Challan ERK-2026-FEE-0901",
    ipAddress: "192.168.1.10",
    oldValue: "Status: UNPAID",
    newValue: "Status: PAID (PKR 9,500 via HBL)",
    status: "SUCCESS",
  },
  {
    id: "log-103",
    timestamp: "07-Sept-2026 09:05 AM",
    actorName: "Mr. Bilal Ahmed",
    actorRole: "TEACHER",
    category: "ATTENDANCE",
    actionTitle: "Submitted Morning Attendance Roll Call",
    targetEntity: "Grade 5 (Red Section)",
    ipAddress: "192.168.1.28",
    oldValue: "Pending Roll Call",
    newValue: "28 Present, 1 Absent, 0 Late",
    status: "SUCCESS",
  },
  {
    id: "log-104",
    timestamp: "06-Sept-2026 06:20 PM",
    actorName: "Tariq Mehmood",
    actorRole: "PARENT",
    category: "SECURITY",
    actionTitle: "Parent Portal Login",
    targetEntity: "Parent Account: parent@eureka.edu.pk",
    ipAddress: "110.39.12.88",
    status: "SUCCESS",
  },
  {
    id: "log-105",
    timestamp: "06-Sept-2026 02:40 PM",
    actorName: "School Administrator",
    actorRole: "ADMIN",
    category: "STUDENT_RECORD",
    actionTitle: "Registered New Student Profile",
    targetEntity: "Zorays Hassan (ERK-2026-005)",
    ipAddress: "192.168.1.10",
    oldValue: "N/A",
    newValue: "Student Created in Main Campus",
    status: "SUCCESS",
  },
];

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditLogItem[]>(SAMPLE_AUDIT_LOGS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);

  const filtered = logs.filter((log) => {
    const matchSearch =
      log.actorName.toLowerCase().includes(search.toLowerCase()) ||
      log.actionTitle.toLowerCase().includes(search.toLowerCase()) ||
      log.targetEntity.toLowerCase().includes(search.toLowerCase()) ||
      log.id.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === "ALL" || log.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            System Audit Logs & Security History
          </h1>
          <p className="text-xs text-slate-500">
            Track all administrative actions, mark modifications, attendance submissions, fee status updates, and user logins.
          </p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              TOTAL AUDIT EVENTS
            </span>
            <span className="text-2xl font-black font-display text-slate-900 block mt-1">
              1,420 Logs
            </span>
            <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">
              100% System Monitored
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-blue-100 text-blue-800">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              MARKS AUDIT TRAIL
            </span>
            <span className="text-2xl font-black font-display text-slate-900 block mt-1">
              284 Updates
            </span>
            <span className="text-[10px] font-bold text-slate-500 block mt-0.5">
              Subject Marks Audit
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-100 text-amber-800">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              FEE TRANSACTIONS
            </span>
            <span className="text-2xl font-black font-display text-slate-900 block mt-1">
              512 Logged
            </span>
            <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">
              Challans & Receipts
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              SECURITY STATUS
            </span>
            <span className="text-lg font-black font-display text-emerald-700 block mt-1">
              SECURE
            </span>
            <span className="text-[10px] font-bold text-slate-500 block mt-0.5">
              No Unauthorized Changes
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-[#12233f]/10 text-[#12233f]">
            <Lock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by actor name, action title, or target entity..."
            className="w-full pl-10 pr-4 py-2 bg-[#faf7ef] rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#12233f]"
          >
            <option value="ALL">All Categories</option>
            <option value="MARKS">Exam Marks Audit</option>
            <option value="FEE">Fee & Payment Logs</option>
            <option value="ATTENDANCE">Attendance Entries</option>
            <option value="STUDENT_RECORD">Student/Staff Records</option>
            <option value="SECURITY">Security & Auth Logins</option>
          </select>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Timestamp</th>
                <th className="p-4 font-bold">User / Actor</th>
                <th className="p-4 font-bold">Category</th>
                <th className="p-4 font-bold">Action Performed</th>
                <th className="p-4 font-bold">Target Entity</th>
                <th className="p-4 font-bold">IP Address</th>
                <th className="p-4 font-bold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono text-slate-500 text-[11px]">{log.timestamp}</td>
                  <td className="p-4">
                    <span className="font-bold text-slate-900 block">{log.actorName}</span>
                    <span className="text-[9px] font-extrabold uppercase text-[#b8924f]">{log.actorRole}</span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-black text-[9px] uppercase ${
                        log.category === "MARKS"
                          ? "bg-amber-100 text-amber-800"
                          : log.category === "FEE"
                          ? "bg-emerald-100 text-emerald-800"
                          : log.category === "ATTENDANCE"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {log.category.replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-slate-900">{log.actionTitle}</td>
                  <td className="p-4 font-semibold text-slate-700">{log.targetEntity}</td>
                  <td className="p-4 font-mono text-slate-500 text-[11px]">{log.ipAddress}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedLog(log)}
                      className="p-1.5 rounded-lg text-[#12233f] hover:bg-[#faf7ef] hover:text-[#9c2b3d] transition-colors"
                      title="Inspect Diff Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Detail Inspector Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#b8924f] block">
                  AUDIT LOG ID: {selectedLog.id}
                </span>
                <h3 className="text-xl font-bold font-display text-[#12233f]">
                  {selectedLog.actionTitle}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#faf7ef] p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Performed By:</span>
                <span className="font-bold text-slate-900">{selectedLog.actorName} ({selectedLog.actorRole})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Timestamp:</span>
                <span className="font-mono font-bold text-slate-800">{selectedLog.timestamp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">IP Address:</span>
                <span className="font-mono font-bold text-slate-800">{selectedLog.ipAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Target Entity:</span>
                <span className="font-bold text-slate-900">{selectedLog.targetEntity}</span>
              </div>
            </div>

            {/* Value Diff Inspector */}
            {selectedLog.oldValue && (
              <div className="space-y-2 text-xs">
                <span className="font-bold text-slate-700 block">Audit Data Modification Diff:</span>
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-rose-700 block uppercase">Original / Previous Value:</span>
                  <span className="font-mono text-rose-900 font-bold">{selectedLog.oldValue}</span>
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-emerald-700 block uppercase">New Modified Value:</span>
                  <span className="font-mono text-emerald-900 font-bold">{selectedLog.newValue}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
