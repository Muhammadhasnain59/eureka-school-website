"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  GraduationCap,
  Building2,
  FileCheck2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Crest } from "@/components/shared/Crest";

export default function OnlineApplyPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");

  const [formData, setFormData] = useState({
    childName: "",
    dob: "",
    gender: "Male",
    targetClass: "Montessori",
    targetCampus: "Main Campus",
    previousSchool: "",
    fatherName: "",
    fatherPhone: "",
    fatherEmail: "",
    cnic: "",
    address: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `ADM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setTrackingCode(code);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#faf7ef] font-body py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <Crest size={48} />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-[#12233f]">
            Online Admission Application Form
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
            Session 2026–2027 • Montessori through Grade 10 • Eureka School System
          </p>
        </div>

        {/* Step Progress Indicator */}
        {!submitted && (
          <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between max-w-md mx-auto text-xs font-bold">
              <div className={`flex items-center gap-2 ${step >= 1 ? "text-[#9c2b3d]" : "text-slate-400"}`}>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 1 ? "bg-[#9c2b3d] text-white" : "bg-slate-100"}`}>
                  1
                </span>
                <span className="hidden sm:inline">Student Details</span>
              </div>
              <div className="h-0.5 w-12 bg-slate-200" />
              <div className={`flex items-center gap-2 ${step >= 2 ? "text-[#9c2b3d]" : "text-slate-400"}`}>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 2 ? "bg-[#9c2b3d] text-white" : "bg-slate-100"}`}>
                  2
                </span>
                <span className="hidden sm:inline">Guardian Contact</span>
              </div>
              <div className="h-0.5 w-12 bg-slate-200" />
              <div className={`flex items-center gap-2 ${step >= 3 ? "text-[#9c2b3d]" : "text-slate-400"}`}>
                <span className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 3 ? "bg-[#9c2b3d] text-white" : "bg-slate-100"}`}>
                  3
                </span>
                <span className="hidden sm:inline">Submit & Confirm</span>
              </div>
            </div>
          </div>
        )}

        {/* Form Container */}
        {!submitted ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              {/* Step 1: Student Information */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="pb-3 border-b border-slate-100">
                    <h3 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-[#b8924f]" /> Student Information
                    </h3>
                    <p className="text-xs text-slate-500">Enter applicant's personal and academic details.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-slate-700">Child's Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Muhammad Ibrahim"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Date of Birth *</label>
                      <input
                        type="date"
                        required
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Gender *</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Target Class *</label>
                      <select
                        value={formData.targetClass}
                        onChange={(e) => setFormData({ ...formData, targetClass: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      >
                        <option value="Montessori">Montessori</option>
                        <option value="Play Group">Play Group</option>
                        <option value="Prep / KG">Prep / KG</option>
                        <option value="Grade 1">Grade 1</option>
                        <option value="Grade 2">Grade 2</option>
                        <option value="Grade 3">Grade 3</option>
                        <option value="Grade 4">Grade 4</option>
                        <option value="Grade 5">Grade 5</option>
                        <option value="Grade 6">Grade 6</option>
                        <option value="Grade 7">Grade 7</option>
                        <option value="Grade 8">Grade 8</option>
                        <option value="Grade 9 (Matric)">Grade 9 (Matric)</option>
                        <option value="Grade 10 (Matric)">Grade 10 (Matric)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Target Campus *</label>
                      <select
                        value={formData.targetCampus}
                        onChange={(e) => setFormData({ ...formData, targetCampus: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      >
                        <option value="Main Campus">Main Campus (Gulberg III)</option>
                        <option value="City Branch">City Branch (Johar Town)</option>
                      </select>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-slate-700">Previous School Attended (If any)</label>
                      <input
                        type="text"
                        placeholder="e.g. Army Public School or N/A"
                        value={formData.previousSchool}
                        onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      disabled={!formData.childName || !formData.dob}
                      onClick={() => setStep(2)}
                      className="px-6 py-3 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white font-bold text-xs flex items-center gap-2 shadow-sm disabled:opacity-50"
                    >
                      Next: Guardian Contact <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Guardian Details */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="pb-3 border-b border-slate-100">
                    <h3 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
                      <User className="w-5 h-5 text-[#b8924f]" /> Parent / Guardian Information
                    </h3>
                    <p className="text-xs text-slate-500">Contact information for official communication.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-slate-700">Father / Guardian Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tariq Mehmood"
                        value={formData.fatherName}
                        onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Mobile Phone Number *</label>
                      <input
                        type="text"
                        required
                        placeholder="0300 1234567"
                        value={formData.fatherPhone}
                        onChange={(e) => setFormData({ ...formData, fatherPhone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-700">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="parent@example.com"
                        value={formData.fatherEmail}
                        onChange={(e) => setFormData({ ...formData, fatherEmail: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-slate-700">Guardian CNIC No (13 Digits) *</label>
                      <input
                        type="text"
                        required
                        placeholder="35202-1234567-1"
                        value={formData.cnic}
                        onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-slate-700">Residential Address *</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="House No, Street, Colony, City..."
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      disabled={!formData.fatherName || !formData.fatherPhone}
                      onClick={() => setStep(3)}
                      className="px-6 py-3 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white font-bold text-xs flex items-center gap-2 shadow-sm disabled:opacity-50"
                    >
                      Next: Review & Submit <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Review & Submit */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="pb-3 border-b border-slate-100">
                    <h3 className="text-lg font-bold font-display text-[#12233f] flex items-center gap-2">
                      <FileCheck2 className="w-5 h-5 text-[#b8924f]" /> Summary & Confirmation
                    </h3>
                    <p className="text-xs text-slate-500">Please review application details before submitting.</p>
                  </div>

                  <div className="bg-[#faf7ef] rounded-2xl p-4 border border-slate-200 space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200">
                      <div>
                        <span className="text-slate-500 block text-[10px]">Applicant Name:</span>
                        <span className="font-extrabold text-[#12233f] text-sm">{formData.childName}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Target Class & Campus:</span>
                        <span className="font-bold text-slate-900">{formData.targetClass} ({formData.targetCampus})</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-slate-500 block text-[10px]">Guardian Name:</span>
                        <span className="font-bold text-slate-900">{formData.fatherName}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">Contact Mobile:</span>
                        <span className="font-bold text-slate-900">{formData.fatherPhone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl text-blue-900 text-xs flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      By submitting, you confirm that all information provided is genuine. Our Admissions Office will review your application and contact you via SMS/Call to schedule an interview.
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#9c2b3d] to-[#852332] text-white font-black text-xs flex items-center gap-2 shadow-md"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Submit Application
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          /* Submission Success View */
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl text-center space-y-5 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-inner">
              <CheckCircle2 size={36} />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-100 text-emerald-800">
                APPLICATION SUBMITTED SUCCESSFULLY
              </span>
              <h2 className="text-2xl font-black font-display text-[#12233f]">
                Thank You, {formData.fatherName}!
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Admission application for <strong>{formData.childName}</strong> for <strong>{formData.targetClass}</strong> has been received.
              </p>
            </div>

            <div className="p-4 bg-[#faf7ef] rounded-2xl border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                YOUR APPLICATION TRACKING CODE
              </span>
              <span className="text-2xl font-mono font-black text-[#9c2b3d] block">
                {trackingCode}
              </span>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <Link
                href="/admissions"
                className="w-full py-3 rounded-xl bg-[#12233f] text-white font-bold text-xs hover:bg-[#0a1626] transition-colors"
              >
                Back to Admissions Page
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
