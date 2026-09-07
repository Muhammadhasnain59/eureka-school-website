"use client";

import { useState } from "react";
import { FeeChallan, FeeChallanData } from "@/components/admin/FeeChallan";
import {
  Receipt,
  Download,
  Printer,
  CheckCircle2,
  AlertCircle,
  Calendar,
  DollarSign,
  X,
  CreditCard,
} from "lucide-react";

const PARENT_FEE_RECORD: FeeChallanData = {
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
};

export default function ParentFeesPage() {
  const [showChallanModal, setShowChallanModal] = useState(false);

  const totalAmount =
    PARENT_FEE_RECORD.tuitionFee +
    PARENT_FEE_RECORD.labFee +
    PARENT_FEE_RECORD.examFee +
    PARENT_FEE_RECORD.transportFee;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white p-6 sm:p-8 rounded-3xl shadow-md space-y-3 relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none p-6">
          <Receipt size={240} />
        </div>
        <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest">
          FEE SLIPS & PAYMENT RECEIPTS
        </span>
        <h1 className="text-2xl sm:text-3xl font-black font-display text-white">
          Fee Statement & Challans
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
          View monthly fee breakdown, active status, payment history, and download official 3-copy bank challans for <strong>Muhammad Ibrahim (Grade 3 Green)</strong>.
        </p>
      </div>

      {/* Active Month Fee Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#b8924f]">
              CURRENT BILLING MONTH
            </span>
            <h3 className="text-xl font-bold font-display text-[#12233f]">
              September 2026 Fee Slip
            </h3>
            <p className="text-xs text-slate-500">Challan No: {PARENT_FEE_RECORD.challanNo}</p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-3.5 py-1.5 rounded-full font-black text-xs uppercase flex items-center gap-1.5 ${
                PARENT_FEE_RECORD.status === "PAID"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-rose-100 text-rose-800"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" /> PAID ON 05-SEPT-2026
            </span>

            <button
              onClick={() => setShowChallanModal(true)}
              className="px-4 py-2 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4" /> View / Download Slip
            </button>
          </div>
        </div>

        {/* Particulars Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Tuition Fee</span>
            <span className="font-extrabold text-slate-900 block text-base">
              PKR {PARENT_FEE_RECORD.tuitionFee.toLocaleString()}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Lab / Computer Charges</span>
            <span className="font-extrabold text-slate-900 block text-base">
              PKR {PARENT_FEE_RECORD.labFee.toLocaleString()}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Exam & Utility</span>
            <span className="font-extrabold text-slate-900 block text-base">
              PKR {PARENT_FEE_RECORD.examFee.toLocaleString()}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#12233f] text-white space-y-1">
            <span className="text-[10px] font-bold text-[#b8924f] uppercase">Total Amount</span>
            <span className="font-black text-white block text-base">
              PKR {totalAmount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Payment History Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold font-display text-[#12233f]">
          Past Fee Payment Receipts
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-3.5 font-bold">Month</th>
                <th className="p-3.5 font-bold">Challan No</th>
                <th className="p-3.5 font-bold">Paid Date</th>
                <th className="p-3.5 font-bold">Amount Paid</th>
                <th className="p-3.5 font-bold">Receipt Status</th>
                <th className="p-3.5 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-bold text-slate-900">September 2026</td>
                <td className="p-3.5 font-mono text-[#9c2b3d]">ERK-2026-FEE-0901</td>
                <td className="p-3.5 text-slate-600">05-Sept-2026</td>
                <td className="p-3.5 font-extrabold text-slate-900">PKR 9,500</td>
                <td className="p-3.5">
                  <span className="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-emerald-100 text-emerald-800">
                    CLEARED
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <button
                    onClick={() => setShowChallanModal(true)}
                    className="text-[#9c2b3d] font-bold hover:underline"
                  >
                    Download Receipt
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3.5 font-bold text-slate-900">August 2026</td>
                <td className="p-3.5 font-mono text-[#9c2b3d]">ERK-2026-FEE-0801</td>
                <td className="p-3.5 text-slate-600">04-Aug-2026</td>
                <td className="p-3.5 font-extrabold text-slate-900">PKR 9,500</td>
                <td className="p-3.5">
                  <span className="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-emerald-100 text-emerald-800">
                    CLEARED
                  </span>
                </td>
                <td className="p-3.5 text-right">
                  <button
                    onClick={() => setShowChallanModal(true)}
                    className="text-[#9c2b3d] font-bold hover:underline"
                  >
                    Download Receipt
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Fee Challan Modal */}
      {showChallanModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl p-6 max-w-5xl w-full space-y-4 border border-slate-200 shadow-2xl print:p-0 print:border-none print:shadow-none">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 print:hidden">
              <div>
                <h3 className="text-lg font-bold font-display text-[#12233f]">
                  Official 3-Copy Bank Fee Challan
                </h3>
                <p className="text-xs text-slate-500">
                  Print or present at Habib Bank Limited (HBL) / Meezan Bank branch
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                >
                  <Printer className="w-4 h-4" /> Print / Save PDF
                </button>
                <button
                  onClick={() => setShowChallanModal(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <FeeChallan data={PARENT_FEE_RECORD} />
          </div>
        </div>
      )}
    </div>
  );
}
