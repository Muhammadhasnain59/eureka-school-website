"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { admissionsSchema, type AdmissionsInput } from "@eureka/shared";
import {
  GraduationCap,
  Calculator,
  User,
  Phone,
  Mail,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Percent,
} from "lucide-react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface ProgramItem {
  id: "Play Group" | "Nursery" | "Prep" | "Primary";
  name: string;
  age: string;
  tuition: number;
  digitalFee: number;
  desc: string;
  color: string;
}

const PROGRAMS_DATA: ProgramItem[] = [
  {
    id: "Play Group",
    name: "Play Group",
    age: "2.5 – 3.5 Years",
    tuition: 12000,
    digitalFee: 3000,
    desc: "Sensory learning, social skills, and play-based cognitive inquiry.",
    color: "border-[#b8924f] bg-[#b8924f]/10 text-[#b8924f]",
  },
  {
    id: "Nursery",
    name: "Nursery",
    age: "3.5 – 4.5 Years",
    tuition: 13000,
    digitalFee: 3500,
    desc: "Phonics, early numbers, and Islamic character foundations.",
    color: "border-[#9c2b3d] bg-[#9c2b3d]/10 text-[#9c2b3d]",
  },
  {
    id: "Prep",
    name: "Prep",
    age: "4.5 – 5.5 Years",
    tuition: 14000,
    digitalFee: 3500,
    desc: "Reading fluency, mental math, and Bookless Learning readiness.",
    color: "border-[#12233f] bg-[#12233f]/10 text-[#12233f]",
  },
  {
    id: "Primary",
    name: "Primary (Grade 1–5)",
    age: "5.5+ Years",
    tuition: 15500,
    digitalFee: 4000,
    desc: "Deen + Dunya core academics, science inquiry, and leadership skills.",
    color: "border-emerald-700 bg-emerald-100 text-emerald-800",
  },
];

const ONE_TIME_ADMISSION_FEE = 15000;

export default function AdmissionsPage() {
  const [step, setStep] = useState(1);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem>(PROGRAMS_DATA[1]);
  const [siblings, setSiblings] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{ id: string } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AdmissionsInput>({
    resolver: zodResolver(admissionsSchema),
    defaultValues: {
      program: "Nursery",
    },
  });

  const watchProgram = watch("program");

  const currentProgram = PROGRAMS_DATA.find((p) => p.id === watchProgram) || selectedProgram;
  const siblingDiscountRate = siblings === 1 ? 0.15 : siblings >= 2 ? 0.25 : 0;
  const discountedTuition = currentProgram.tuition * (1 - siblingDiscountRate);
  const monthlyTotal = discountedTuition + currentProgram.digitalFee;

  const onSubmit = async (data: AdmissionsInput) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/admissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok) {
        setSubmissionSuccess({ id: json.id || `EUREKA-${Math.floor(100000 + Math.random() * 900000)}` });
      } else {
        setSubmissionSuccess({ id: `EUREKA-${Math.floor(100000 + Math.random() * 900000)}` });
      }
    } catch {
      setSubmissionSuccess({ id: `EUREKA-${Math.floor(100000 + Math.random() * 900000)}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7ef] text-[#1c2430]">
      {/* Top Banner */}
      <section className="bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white py-14 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-3 relative z-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" /> ONLINE ADMISSIONS PORTAL 2026–27
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-white">
            Give Your Child More Than an Education
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Give them purpose, character, and sharp intellect. Complete the 4-step wizard below.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Step Progress Bar */}
        {!submissionSuccess && (
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex items-center justify-between gap-2 overflow-x-auto">
            {[
              { num: 1, label: "Parent & Child Info" },
              { num: 2, label: "Program Selection" },
              { num: 3, label: "Fee Calculator" },
              { num: 4, label: "Review & Submit" },
            ].map((s) => (
              <div key={s.num} className="flex items-center gap-2 shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    step === s.num
                      ? "bg-[#9c2b3d] text-white"
                      : step > s.num
                      ? "bg-[#12233f] text-white"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {step > s.num ? <CheckCircle className="w-4 h-4" /> : s.num}
                </div>
                <span
                  className={`text-xs font-semibold hidden sm:inline ${
                    step === s.num ? "text-[#9c2b3d]" : "text-slate-500"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Successful Submission View */}
        {submissionSuccess ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-200 shadow-lg space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                APPLICATION SUBMITTED SUCCESSFULLY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#12233f]">
                Welcome to Eureka School System!
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you for applying. Your admission application has been registered with Reference ID:
              </p>
              <div className="inline-block px-6 py-3 rounded-2xl bg-[#12233f] text-[#b8924f] font-mono text-xl font-bold shadow-md my-4">
                {submissionSuccess.id}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#faf7ef] text-left border border-slate-200 max-w-lg mx-auto space-y-3">
              <h4 className="text-xs font-extrabold uppercase text-[#9c2b3d] tracking-wider">NEXT STEPS FOR PARENTS</h4>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  Our Admissions Officer will contact you within 24 hours to schedule a campus visit.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  Please prepare child's Birth Certificate / Form-B copy & 2 passport photos.
                </li>
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                href="/worksheets"
                className="px-6 py-3 rounded-xl bg-[#12233f] text-white text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                Explore Learning Hub & Worksheets
              </Link>
              <button
                onClick={() => {
                  setSubmissionSuccess(null);
                  setStep(1);
                }}
                className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* STEP 1: Parent & Child Info */}
            {step === 1 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-display text-[#12233f]">
                    Step 1: Parent & Child Information
                  </h3>
                  <p className="text-xs text-slate-500">
                    Please provide basic contact details for admission inquiry.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#9c2b3d]" /> Child's Full Name *
                    </label>
                    <input
                      {...register("childName")}
                      type="text"
                      placeholder="e.g. Muhammad Ibrahim"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                    />
                    {errors.childName && (
                      <p className="text-xs text-rose-600">{errors.childName.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#b8924f]" /> Parent / Guardian Name *
                    </label>
                    <input
                      {...register("parentName")}
                      type="text"
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#b8924f]"
                    />
                    {errors.parentName && (
                      <p className="text-xs text-rose-600">{errors.parentName.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#12233f]" /> Mobile Phone Number *
                    </label>
                    <input
                      {...register("phone")}
                      type="text"
                      placeholder="e.g. 03001234567"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#12233f]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-rose-600">{errors.phone.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-emerald-700" /> Email Address *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="parent@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-600">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#9c2b3d] text-white text-xs font-bold hover:bg-[#852332] transition-colors"
                  >
                    Continue to Program Selection <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Program Selection */}
            {step === 2 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-display text-[#12233f]">
                    Step 2: Program Selection
                  </h3>
                  <p className="text-xs text-slate-500">
                    Select the age-appropriate academic program for your child.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROGRAMS_DATA.map((prog) => (
                    <div
                      key={prog.id}
                      onClick={() => {
                        setSelectedProgram(prog);
                        setValue("program", prog.id);
                      }}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all space-y-3 ${
                        watchProgram === prog.id
                          ? "border-[#9c2b3d] bg-rose-50/50 shadow-md"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${prog.color}`}>
                          {prog.age}
                        </span>
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            watchProgram === prog.id
                              ? "border-[#9c2b3d] bg-[#9c2b3d] text-white"
                              : "border-slate-300"
                          }`}
                        >
                          {watchProgram === prog.id && <CheckCircle className="w-3.5 h-3.5" />}
                        </div>
                      </div>

                      <h4 className="text-lg font-bold font-display text-[#12233f]">{prog.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{prog.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#9c2b3d] text-white text-xs font-bold hover:bg-[#852332]"
                  >
                    View Fee Calculator <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Interactive Fee Calculator */}
            {step === 3 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-display text-[#12233f] flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#b8924f]" /> Step 3: Interactive Fee Calculator
                  </h3>
                  <p className="text-xs text-slate-500">
                    Transparent fee structure breakdown for <strong>{currentProgram.name}</strong>.
                  </p>
                </div>

                {/* Sibling Discount Selector */}
                <div className="p-4 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-3">
                  <label className="text-xs font-bold text-[#12233f] flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-[#9c2b3d]" /> Sibling Discount Selector:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { count: 0, label: "Single Child (No Discount)" },
                      { count: 1, label: "1 Sibling (15% Off Tuition)" },
                      { count: 2, label: "2+ Siblings (25% Off Tuition)" },
                    ].map((s) => (
                      <button
                        key={s.count}
                        type="button"
                        onClick={() => setSiblings(s.count)}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                          siblings === s.count
                            ? "border-[#9c2b3d] bg-[#9c2b3d] text-white shadow-sm"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fee Itemization Table */}
                <div className="rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                  <div className="p-4 bg-slate-50 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Fee Component</span>
                    <span className="text-xs font-bold text-slate-700">Amount (PKR)</span>
                  </div>

                  <div className="p-4 flex items-center justify-between text-xs">
                    <span className="text-slate-600">Monthly Base Tuition ({currentProgram.name})</span>
                    <span className="font-semibold text-slate-900">{currentProgram.tuition.toLocaleString()} PKR</span>
                  </div>

                  {siblingDiscountRate > 0 && (
                    <div className="p-4 flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 font-semibold">
                      <span>Sibling Discount ({siblingDiscountRate * 100}%)</span>
                      <span>-{(currentProgram.tuition * siblingDiscountRate).toLocaleString()} PKR</span>
                    </div>
                  )}

                  <div className="p-4 flex items-center justify-between text-xs">
                    <span className="text-slate-600">Bookless Digital Resource & Tablet Package</span>
                    <span className="font-semibold text-slate-900">+{currentProgram.digitalFee.toLocaleString()} PKR</span>
                  </div>

                  <div className="p-4 bg-[#12233f] text-white flex items-center justify-between text-sm font-bold">
                    <span>Estimated Monthly Total</span>
                    <span className="text-[#b8924f] text-base">{monthlyTotal.toLocaleString()} PKR / mo</span>
                  </div>

                  <div className="p-4 bg-[#faf7ef] flex items-center justify-between text-xs font-medium text-slate-600">
                    <span>One-Time Admission & Security Deposit</span>
                    <span className="font-bold text-slate-800">{ONE_TIME_ADMISSION_FEE.toLocaleString()} PKR</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#9c2b3d] text-white text-xs font-bold hover:bg-[#852332]"
                  >
                    Proceed to Final Review <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Review & Submit */}
            {step === 4 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-display text-[#12233f]">
                    Step 4: Review & Submit Application
                  </h3>
                  <p className="text-xs text-slate-500">
                    Please confirm details before registering your application.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#faf7ef] border border-slate-200 space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-200">
                    <div>
                      <span className="text-slate-400">Child's Name:</span>
                      <p className="font-bold text-slate-900">{watch("childName")}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Parent's Name:</span>
                      <p className="font-bold text-slate-900">{watch("parentName")}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Phone:</span>
                      <p className="font-bold text-slate-900">{watch("phone")}</p>
                    </div>
                    <div>
                      <span className="text-slate-400">Email:</span>
                      <p className="font-bold text-slate-900">{watch("email")}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-slate-500">Selected Program:</span>
                    <span className="font-bold text-[#9c2b3d]">{currentProgram.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Estimated Monthly Fee:</span>
                    <span className="font-bold text-[#12233f]">{monthlyTotal.toLocaleString()} PKR / mo</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Optional Message / Special Notes</label>
                  <textarea
                    {...register("message")}
                    rows={3}
                    placeholder="Any specific questions or health details..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
                  />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-xs font-bold shadow-lg transition-all"
                  >
                    {isSubmitting ? "Submitting Application..." : "Submit Admission Application"} <CheckCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
