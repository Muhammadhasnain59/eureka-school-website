"use client";

import React from "react";
import { Crest } from "@/components/shared/Crest";
import { Building, Calendar, CheckCircle2, ShieldCheck } from "lucide-react";

export interface FeeChallanData {
  challanNo: string;
  monthYear: string;
  issueDate: string;
  dueDate: string;
  studentName: string;
  admissionNo: string;
  className: string;
  section: string;
  campus: string;
  tuitionFee: number;
  labFee: number;
  examFee: number;
  transportFee: number;
  lateFeeSurcharge: number;
  status: "PAID" | "UNPAID" | "OVERDUE";
  paymentDate?: string;
}

interface FeeChallanProps {
  data: FeeChallanData;
}

function ChallanCopy({ data, copyTitle }: { data: FeeChallanData; copyTitle: string }) {
  const totalWithinDue = data.tuitionFee + data.labFee + data.examFee + data.transportFee;
  const totalAfterDue = totalWithinDue + data.lateFeeSurcharge;

  return (
    <div className="w-[310px] sm:w-[320px] bg-white border border-slate-300 rounded-2xl p-4 flex flex-col justify-between text-slate-800 text-[11px] shadow-sm relative print:shadow-none print:border-slate-400 print:break-inside-avoid">
      {/* Top Banner */}
      <div className="text-center pb-2 border-b-2 border-[#12233f]">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <Crest size={22} />
          <span className="font-display font-black text-xs text-[#12233f] uppercase">
            EUREKA SCHOOL SYSTEM
          </span>
        </div>
        <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#b8924f] block">
          {data.campus} · {copyTitle}
        </span>
      </div>

      {/* Bank Account Info Box */}
      <div className="bg-[#faf7ef] p-2 rounded-xl border border-slate-200 mt-2 space-y-0.5 text-[9px]">
        <div className="flex justify-between text-slate-600">
          <span>Bank Name:</span>
          <span className="font-bold text-slate-900">Habib Bank Limited (HBL)</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Account Title:</span>
          <span className="font-bold text-slate-900">Eureka School System</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Account No / IBAN:</span>
          <span className="font-mono font-bold text-[#9c2b3d]">PK04 HABB 0012 3456 7890 01</span>
        </div>
      </div>

      {/* Student & Slip Meta */}
      <div className="space-y-1 my-2 text-[10px]">
        <div className="flex justify-between border-b border-slate-100 pb-0.5">
          <span className="text-slate-500 font-semibold">Challan No:</span>
          <span className="font-mono font-extrabold text-[#9c2b3d]">{data.challanNo}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-0.5">
          <span className="text-slate-500 font-semibold">Billing Month:</span>
          <span className="font-bold text-slate-900">{data.monthYear}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-0.5">
          <span className="text-slate-500 font-semibold">Student Name:</span>
          <span className="font-bold text-slate-900">{data.studentName}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-0.5">
          <span className="text-slate-500 font-semibold">Adm No / Class:</span>
          <span className="font-bold text-slate-900">{data.admissionNo} ({data.className})</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-0.5">
          <span className="text-slate-500 font-semibold">Issue Date:</span>
          <span className="font-semibold text-slate-700">{data.issueDate}</span>
        </div>
        <div className="flex justify-between border-b border-slate-100 pb-0.5">
          <span className="text-slate-500 font-semibold">Due Date:</span>
          <span className="font-bold text-rose-700">{data.dueDate}</span>
        </div>
      </div>

      {/* Itemized Fee Structure Table */}
      <div className="border border-slate-200 rounded-xl overflow-hidden my-1">
        <table className="w-full text-left text-[10px] border-collapse">
          <thead>
            <tr className="bg-[#12233f] text-white">
              <th className="p-1.5 font-bold">Fee Particulars</th>
              <th className="p-1.5 font-bold text-right">Amount (PKR)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-1.5 text-slate-700">Monthly Tuition Fee</td>
              <td className="p-1.5 text-right font-semibold">PKR {data.tuitionFee.toLocaleString()}</td>
            </tr>
            {data.labFee > 0 && (
              <tr>
                <td className="p-1.5 text-slate-700">Computer / Science Lab Charges</td>
                <td className="p-1.5 text-right font-semibold">PKR {data.labFee.toLocaleString()}</td>
              </tr>
            )}
            {data.examFee > 0 && (
              <tr>
                <td className="p-1.5 text-slate-700">Examination & Utility Charges</td>
                <td className="p-1.5 text-right font-semibold">PKR {data.examFee.toLocaleString()}</td>
              </tr>
            )}
            {data.transportFee > 0 && (
              <tr>
                <td className="p-1.5 text-slate-700">Transport Facility Fee</td>
                <td className="p-1.5 text-right font-semibold">PKR {data.transportFee.toLocaleString()}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Totals Section */}
      <div className="bg-[#12233f] text-white p-2.5 rounded-xl space-y-1 my-2">
        <div className="flex justify-between items-center text-xs font-bold">
          <span>Payable Within Due Date:</span>
          <span className="text-[#b8924f]">PKR {totalWithinDue.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-[9px] text-slate-300 border-t border-white/20 pt-1">
          <span>Payable After Due Date (+Surcharge):</span>
          <span className="font-mono font-bold text-rose-300">PKR {totalAfterDue.toLocaleString()}</span>
        </div>
      </div>

      {/* Status Watermark / Stamp */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[9px]">
        <div>
          <span className="text-slate-400 block text-[8px]">Status:</span>
          <span
            className={`font-black uppercase text-[10px] ${
              data.status === "PAID" ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {data.status === "PAID" ? `PAID on ${data.paymentDate || "05-Sept"}` : "UNPAID / PENDING"}
          </span>
        </div>

        <div className="text-right">
          <span className="font-serif italic text-slate-400 block text-[9px]">Accounts Stamp</span>
          <span className="font-bold text-slate-600 text-[8px] uppercase">Cashier Signature</span>
        </div>
      </div>
    </div>
  );
}

export function FeeChallan({ data }: FeeChallanProps) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-4 p-2 print:flex-row print:gap-2 print:p-0">
      <ChallanCopy data={data} copyTitle="BANK COPY" />
      <ChallanCopy data={data} copyTitle="SCHOOL COPY" />
      <ChallanCopy data={data} copyTitle="STUDENT / PARENT COPY" />
    </div>
  );
}
