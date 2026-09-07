"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Inbox,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Search,
  Filter,
  UserCheck,
  Building2,
  Phone,
  Mail,
  User,
  Clock,
  Sparkles,
  ArrowRight,
  X,
} from "lucide-react";

export interface ApplicantItem {
  id: string;
  trackingCode: string;
  childName: string;
  dob: string;
  gender: string;
  targetClass: string;
  targetCampus: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  appliedDate: string;
  status: "NEW_APPLICATION" | "INTERVIEW_SCHEDULED" | "APPROVED" | "ENROLLED";
  interviewDate?: string;
}

const SAMPLE_APPLICANTS: ApplicantItem[] = [
  {
    id: "app-1",
    trackingCode: "ADM-2026-8901",
    childName: "Zorays Hassan",
    dob: "2018-05-14",
    gender: "Male",
    targetClass: "Grade 3",
    targetCampus: "Main Campus",
    guardianName: "Hassan Raza",
    guardianPhone: "+92 300 9988776",
    guardianEmail: "hassan@example.com",
    appliedDate: "06-Sept-2026",
    status: "NEW_APPLICATION",
  },
  {
    id: "app-2",
    trackingCode: "ADM-2026-8902",
    childName: "Minahil Omer",
    dob: "2021-08-20",
    gender: "Female",
    targetClass: "Montessori",
    targetCampus: "Main Campus",
    guardianName: "Omer Farooq",
    guardianPhone: "+92 321 4455667",
    guardianEmail: "omer@example.com",
    appliedDate: "05-Sept-2026",
    status: "INTERVIEW_SCHEDULED",
    interviewDate: "15-Sept-2026 10:00 AM",
  },
  {
    id: "app-3",
    trackingCode: "ADM-2026-8903",
    childName: "Usman Ali",
    dob: "2015-02-10",
    gender: "Male",
    targetClass: "Grade 6",
    targetCampus: "City Branch",
    guardianName: "Ali Ahmad",
    guardianPhone: "+92 333 1122334",
    guardianEmail: "ali@example.com",
    appliedDate: "03-Sept-2026",
    status: "APPROVED",
  },
  {
    id: "app-4",
    trackingCode: "ADM-2026-8904",
    childName: "Ayat Fatima",
    dob: "2020-11-05",
    gender: "Female",
    targetClass: "Prep / KG",
    targetCampus: "Main Campus",
    guardianName: "Dr. Hamza Shah",
    guardianPhone: "+92 301 5566778",
    guardianEmail: "hamza@example.com",
    appliedDate: "01-Sept-2026",
    status: "ENROLLED",
  },
];

export default function AdminAdmissionsPage() {
  const [applicants, setApplicants] = useState<ApplicantItem[]>(SAMPLE_APPLICANTS);
  const [activeStage, setActiveStage] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantItem | null>(null);

  const filtered = applicants.filter((item) => {
    const matchSearch =
      item.childName.toLowerCase().includes(search.toLowerCase()) ||
      item.trackingCode.toLowerCase().includes(search.toLowerCase()) ||
      item.guardianName.toLowerCase().includes(search.toLowerCase());
    const matchStage = activeStage === "ALL" || item.status === activeStage;
    return matchSearch && matchStage;
  });

  const handleUpdateStatus = (id: string, newStatus: ApplicantItem["status"], interviewDate?: string) => {
    setApplicants(
      applicants.map((a) => (a.id === id ? { ...a, status: newStatus, interviewDate: interviewDate || a.interviewDate } : a))
    );
    if (selectedApplicant && selectedApplicant.id === id) {
      setSelectedApplicant({ ...selectedApplicant, status: newStatus, interviewDate: interviewDate || selectedApplicant.interviewDate });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#12233f]">
            Online Admission Applications Queue
          </h1>
          <p className="text-xs text-slate-500">
            Review prospective student applications, schedule parent interviews, approve admissions, and enroll students.
          </p>
        </div>
        <Link
          href="/admissions/apply"
          target="_blank"
          className="px-4 py-2.5 rounded-xl bg-[#12233f] hover:bg-[#0a1626] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Sparkles className="w-4 h-4 text-[#b8924f]" /> Open Public Application Form
        </Link>
      </div>

      {/* Analytics Stage Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          onClick={() => setActiveStage("NEW_APPLICATION")}
          className={`p-5 rounded-3xl border text-left transition-all ${
            activeStage === "NEW_APPLICATION"
              ? "bg-[#12233f] text-white border-[#12233f] shadow-md"
              : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
              NEW APPLICATIONS
            </span>
            <Inbox className="w-5 h-5 text-[#b8924f]" />
          </div>
          <span className="text-2xl font-black font-display block mt-2">
            {applicants.filter((a) => a.status === "NEW_APPLICATION").length}
          </span>
        </button>

        <button
          onClick={() => setActiveStage("INTERVIEW_SCHEDULED")}
          className={`p-5 rounded-3xl border text-left transition-all ${
            activeStage === "INTERVIEW_SCHEDULED"
              ? "bg-[#12233f] text-white border-[#12233f] shadow-md"
              : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
              INTERVIEWS SCHEDULED
            </span>
            <Calendar className="w-5 h-5 text-amber-500" />
          </div>
          <span className="text-2xl font-black font-display block mt-2">
            {applicants.filter((a) => a.status === "INTERVIEW_SCHEDULED").length}
          </span>
        </button>

        <button
          onClick={() => setActiveStage("APPROVED")}
          className={`p-5 rounded-3xl border text-left transition-all ${
            activeStage === "APPROVED"
              ? "bg-[#12233f] text-white border-[#12233f] shadow-md"
              : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
              APPROVED ADMISSIONS
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
          <span className="text-2xl font-black font-display block mt-2">
            {applicants.filter((a) => a.status === "APPROVED").length}
          </span>
        </button>

        <button
          onClick={() => setActiveStage("ENROLLED")}
          className={`p-5 rounded-3xl border text-left transition-all ${
            activeStage === "ENROLLED"
              ? "bg-[#12233f] text-white border-[#12233f] shadow-md"
              : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
              ENROLLED STUDENTS
            </span>
            <GraduationCap className="w-5 h-5 text-[#9c2b3d]" />
          </div>
          <span className="text-2xl font-black font-display block mt-2">
            {applicants.filter((a) => a.status === "ENROLLED").length}
          </span>
        </button>
      </div>

      {/* Filter Control Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applicants by child name, tracking code, or guardian..."
            className="w-full pl-10 pr-4 py-2 bg-[#faf7ef] rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
          />
        </div>

        <button
          onClick={() => setActiveStage("ALL")}
          className={`px-3 py-2 rounded-xl text-xs font-bold ${
            activeStage === "ALL" ? "bg-[#9c2b3d] text-white" : "bg-slate-100 text-slate-700"
          }`}
        >
          View All Stages ({applicants.length})
        </button>
      </div>

      {/* Applicants Queue Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#12233f] text-white font-display">
                <th className="p-4 font-bold">Tracking Code</th>
                <th className="p-4 font-bold">Child Name</th>
                <th className="p-4 font-bold">Target Class & Campus</th>
                <th className="p-4 font-bold">Guardian Contact</th>
                <th className="p-4 font-bold">Applied Date</th>
                <th className="p-4 font-bold">Stage Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono font-bold text-[#9c2b3d]">{item.trackingCode}</td>
                  <td className="p-4 font-bold text-slate-900">{item.childName}</td>
                  <td className="p-4 font-semibold text-slate-700">
                    {item.targetClass} ({item.targetCampus})
                  </td>
                  <td className="p-4">
                    <span className="font-bold text-slate-900 block">{item.guardianName}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{item.guardianPhone}</span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium">{item.appliedDate}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-black text-[10px] uppercase ${
                        item.status === "NEW_APPLICATION"
                          ? "bg-blue-100 text-blue-800"
                          : item.status === "INTERVIEW_SCHEDULED"
                          ? "bg-amber-100 text-amber-800"
                          : item.status === "APPROVED"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {item.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedApplicant(item)}
                      className="px-3 py-1.5 rounded-xl bg-[#12233f] hover:bg-[#0a1626] text-white text-xs font-bold shadow-xs"
                    >
                      Review & Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Applicant Detail & Action Modal */}
      {selectedApplicant && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold text-[#9c2b3d] block">
                  {selectedApplicant.trackingCode}
                </span>
                <h3 className="text-xl font-bold font-display text-[#12233f]">
                  {selectedApplicant.childName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedApplicant(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#faf7ef] p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Target Class:</span>
                <span className="font-bold text-slate-900">{selectedApplicant.targetClass}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Target Campus:</span>
                <span className="font-bold text-slate-900">{selectedApplicant.targetCampus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Guardian Name:</span>
                <span className="font-bold text-slate-900">{selectedApplicant.guardianName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Guardian Phone:</span>
                <span className="font-mono font-bold text-[#9c2b3d]">{selectedApplicant.guardianPhone}</span>
              </div>
            </div>

            {/* Stage Action Controls */}
            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
                WORKFLOW STAGE ACTIONS
              </span>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() =>
                    handleUpdateStatus(selectedApplicant.id, "INTERVIEW_SCHEDULED", "18-Sept-2026 11:00 AM")
                  }
                  className="p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-left space-y-1"
                >
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span className="block">Schedule Interview</span>
                </button>

                <button
                  onClick={() => handleUpdateStatus(selectedApplicant.id, "APPROVED")}
                  className="p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-left space-y-1"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="block">Approve Admission</span>
                </button>
              </div>

              <button
                onClick={() => handleUpdateStatus(selectedApplicant.id, "ENROLLED")}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#9c2b3d] to-[#852332] text-white font-black text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                <GraduationCap className="w-4 h-4" /> Enroll as Active Student in System
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
