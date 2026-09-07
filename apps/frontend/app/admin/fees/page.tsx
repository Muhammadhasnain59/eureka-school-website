"use client";

import { useState } from "react";
import { FeeChallan, FeeChallanData } from "@/components/admin/FeeChallan";
import {
  Receipt,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Printer,
  Plus,
  DollarSign,
  Building2,
  Calendar,
  X,
  CreditCard,
  FileSpreadsheet,
} from "lucide-react";

const SAMPLE_FEE_RECORDS: FeeChallanData[] = [
  {
    challanNo: "ERK-2026-FEE-0901",
    monthYear: "September 2026",
    issueDate: "01-Sept-2026",
    dueDate: "10-Sept-2026",
    studentName: "Muhammad Ibrahim",
    admissionNo: "ERK-2026-001",
    className: "Grade 3",
    section: "Green",
    campus: "Main Campus",
    tuitionFee: 6500,
    labFee: 1000,
    examFee: 500,
    transportFee: 1500,
    lateFeeSurcharge: 500,
    status: "PAID",
    paymentDate: "05-Sept-2026",
  },
  {
    challanNo: "ERK-2026-FEE-0902",
    monthYear: "September 2026",
    issueDate: "01-Sept-2026",
    dueDate: "10-Sept-2026",
    studentName: "Zainab Ibrahim",
    admissionNo: "ERK-2026-002",
    className: "Montessori",
    section: "Blue",
    campus: "Main Campus",
    tuitionFee: 7000,
    labFee: 500,
    examFee: 500,
    transportFee: 0,
    lateFeeSurcharge: 500,
    status: "UNPAID",
  },
  {
    challanNo: "ERK-2026-FEE-0903",
    monthYear: "September 2026",
    issueDate: "01-Sept-2026",
    dueDate: "10-Sept-2026",
    studentName: "Ayan Ali",
    admissionNo: "ERK-2026-003",
    className: "Grade 5",
    section: "Red",
    campus: "Main Campus",
    tuitionFee: 6800,
    labFee: 1200,
    examFee: 500,
    transportFee: 2000,
    lateFeeSurcharge: 500,
    status: "PAID",
    paymentDate: "04-Sept-2026",
  },
  {
    challanNo: "ERK-2026-FEE-0904",
    monthYear: "September 2026",
    issueDate: "01-Sept-2026",
    dueDate: "10-Sept-2026",
    studentName: "Fatima Noor",
    admissionNo: "ERK-2026-004",
    className: "Grade 10",
    section: "Gold",
    campus: "City Branch",
    tuitionFee: 8500,
    labFee: 2000,
    examFee: 1000,
    transportFee: 0,
    lateFeeSurcharge: 500,
    status: "OVERDUE",
  },
];

export default function AdminFeesPage() {
  const [feeRecords, setFeeRecords] = useState<FeeChallanData[]>(SAMPLE_FEE_RECORDS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedChallan, setSelectedChallan] = useState<FeeChallanData | null>(null);

  const filtered = feeRecords.filter((rec) => {
    const matchSearch =
      rec.studentName.toLowerCase().includes(search.toLowerCase()) ||
      rec.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
      rec.challanNo.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || rec.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleMarkAsPaid = (challanNo: string) => {
    setFeeRecords(
      feeRecords.map((item) =>
        item.challanNo === challanNo
          ? {
              ...item,
              status: "PAID",
              paymentDate: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );
  };

  const handlePrintModal = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header (Hidden during print) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 print:hidden">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Monthly Fee & Challan Management
          </h1>
          <p className="text-xs text-slate-500">
            Set up tuition fees, generate 3-copy bank challans, track payment status, and issue official receipts.
          </p>
        </div>
      </div>

      {/* Analytics Summary Cards (Hidden during print) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 print:hidden">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              TOTAL COLLECTED (SEPT)
            </span>
            <span className="text-2xl font-black font-display text-slate-900 block mt-1">
              PKR 17,000
            </span>
            <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">
              2 Accounts Cleared
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              OUTSTANDING DUES
            </span>
            <span className="text-2xl font-black font-display text-rose-700 block mt-1">
              PKR 19,500
            </span>
            <span className="text-[10px] font-bold text-rose-600 block mt-0.5">
              2 Accounts Pending
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-rose-100 text-rose-800">
            <AlertCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              PAID STUDENTS
            </span>
            <span className="text-2xl font-black font-display text-slate-900 block mt-1">
              50%
            </span>
            <span className="text-[10px] font-bold text-slate-500 block mt-0.5">2 out of 4 Paid</span>
          </div>
          <div className="p-3 rounded-2xl bg-blue-100 text-blue-800">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
              ACTIVE SESSION
            </span>
            <span className="text-lg font-black font-display text-[#12233f] block mt-1">
              Session 2026–27
            </span>
            <span className="text-[10px] font-bold text-[#b8924f] block mt-0.5">
              Montessori – Grade 10
            </span>
          </div>
          <div className="p-3 rounded-2xl bg-[#b8924f]/20 text-[#b8924f]">
            <Receipt className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter Bar (Hidden during print) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by student name, admission no, or challan no..."
            className="w-full pl-10 pr-4 py-2 bg-[#faf7ef] rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#12233f]"
          >
            <option value="ALL">All Payment Statuses</option>
            <option value="PAID">PAID</option>
            <option value="UNPAID">UNPAID</option>
            <option value="OVERDUE">OVERDUE</option>
          </select>
        </div>
      </div>

      {/* Fee Table (Hidden during print) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden print:hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Challan No</th>
                <th className="p-4 font-bold">Student Name</th>
                <th className="p-4 font-bold">Class & Section</th>
                <th className="p-4 font-bold">Billing Month</th>
                <th className="p-4 font-bold">Due Date</th>
                <th className="p-4 font-bold">Total Amount</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((rec) => {
                const totalAmount =
                  rec.tuitionFee + rec.labFee + rec.examFee + rec.transportFee;
                return (
                  <tr key={rec.challanNo} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-mono font-bold text-[#9c2b3d]">{rec.challanNo}</td>
                    <td className="p-4 font-bold text-slate-900">{rec.studentName}</td>
                    <td className="p-4 font-semibold text-slate-700">
                      {rec.className} ({rec.section})
                    </td>
                    <td className="p-4 font-medium text-slate-600">{rec.monthYear}</td>
                    <td className="p-4 font-mono text-slate-700">{rec.dueDate}</td>
                    <td className="p-4 font-bold text-slate-900">
                      PKR {totalAmount.toLocaleString()}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-black text-[10px] uppercase ${
                          rec.status === "PAID"
                            ? "bg-emerald-100 text-emerald-800"
                            : rec.status === "OVERDUE"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {rec.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {rec.status !== "PAID" && (
                          <button
                            onClick={() => handleMarkAsPaid(rec.challanNo)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold shadow-xs"
                          >
                            Mark Paid
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedChallan(rec)}
                          className="px-2.5 py-1 rounded-lg bg-[#12233f] hover:bg-[#0a1626] text-white text-[11px] font-bold flex items-center gap-1 shadow-xs"
                        >
                          <Printer className="w-3.5 h-3.5" /> View Challan
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fee Challan Preview & Print Modal */}
      {selectedChallan && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 max-w-5xl w-full space-y-4 border border-slate-200 shadow-2xl print:p-0 print:border-none print:shadow-none">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 print:hidden">
              <div>
                <h3 className="text-lg font-bold font-display text-[#12233f]">
                  Official 3-Copy Bank Fee Challan
                </h3>
                <p className="text-xs text-slate-500">Challan No: {selectedChallan.challanNo}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrintModal}
                  className="px-4 py-2 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Printer className="w-4 h-4" /> Print 3-Copy Slip
                </button>
                <button
                  onClick={() => setSelectedChallan(null)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable Fee Slip Component */}
            <FeeChallan data={selectedChallan} />
          </div>
        </div>
      )}
    </div>
  );
}
