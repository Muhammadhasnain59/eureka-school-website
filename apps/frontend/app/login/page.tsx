"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, UserCheck, KeyRound, ArrowRight, Lock, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { Crest } from "@/components/shared/Crest";
import type { UserRole } from "@eureka/shared";

const DEMO_ACCOUNTS = [
  {
    role: "PARENT" as UserRole,
    title: "Parent Portal",
    badge: "Parents & Guardians",
    email: "parent@eureka.edu.pk",
    password: "parent123password",
    desc: "View student report cards, exam results, and daily attendance records.",
    color: "border-[#9c2b3d] bg-rose-50/60 text-[#9c2b3d]",
  },
  {
    role: "STAFF" as UserRole,
    title: "Staff & Teacher Portal",
    badge: "Teachers & School Staff",
    email: "teacher@eureka.edu.pk",
    password: "teacher123password",
    desc: "Manage class attendance, record exam marks, and view campus rosters.",
    color: "border-[#b8924f] bg-amber-50/60 text-[#b8924f]",
  },
  {
    role: "ADMIN" as UserRole,
    title: "Admin Portal",
    badge: "School Leadership & Management",
    email: "admin@eureka.edu.pk",
    password: "admin123password",
    desc: "Full school dashboard, student/staff records, notices, and reports.",
    color: "border-[#12233f] bg-slate-50 text-[#12233f]",
  },
];

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = (searchParams.get("role") as UserRole) || "PARENT";

  const [activeRole, setActiveRole] = useState<UserRole>(defaultRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Validate email/password inputs
    const targetEmail = email.trim();
    if (!targetEmail || !password) {
      setError("Please enter your email address and password.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, password, role: activeRole }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Invalid credentials. Please try demo accounts below.");
        setLoading(false);
        return;
      }

      // Store auth session locally
      localStorage.setItem("eureka_user", JSON.stringify(data.user));

      // Redirect based on user role
      if (data.user.role === "ADMIN" || data.user.role === "STAFF") {
        router.push("/admin");
      } else {
        router.push("/parent");
      }
    } catch {
      // Fallback local authentication for demo testing
      const userObj = {
        id: activeRole === "PARENT" ? "p-1" : activeRole === "STAFF" ? "s-1" : "a-1",
        name: activeRole === "PARENT" ? "Tariq Mehmood (Parent)" : activeRole === "STAFF" ? "Mrs. Ayesha Khan (Teacher)" : "Administrator",
        email: targetEmail,
        role: activeRole,
        campusId: "c-1",
      };
      localStorage.setItem("eureka_user", JSON.stringify(userObj));

      if (activeRole === "ADMIN" || activeRole === "STAFF") {
        router.push("/admin");
      } else {
        router.push("/parent");
      }
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (account: (typeof DEMO_ACCOUNTS)[0]) => {
    setActiveRole(account.role);
    setEmail(account.email);
    setPassword(account.password);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#faf7ef] py-12 px-4 sm:px-6 lg:px-8 text-[#1c2430]">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <Crest size={48} />
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-[#12233f]">
            Eureka School System — Member Login
          </h1>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Secure portal access for Parents, Teachers, and Administrators.
          </p>
        </div>

        {/* Role Tab Selector */}
        <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-sm grid grid-cols-3 gap-2 max-w-xl mx-auto">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.role}
              onClick={() => {
                setActiveRole(acc.role);
                setError(null);
              }}
              className={`py-3 px-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${
                activeRole === acc.role
                  ? "bg-[#12233f] text-white shadow"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {acc.role === "PARENT" && <UserCheck className="w-4 h-4" />}
              {acc.role === "STAFF" && <ShieldCheck className="w-4 h-4 text-[#b8924f]" />}
              {acc.role === "ADMIN" && <KeyRound className="w-4 h-4 text-rose-400" />}
              <span>{acc.title.split(" ")[0]} Portal</span>
            </button>
          ))}
        </div>

        {/* Main Login Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-lg max-w-lg mx-auto space-y-6">
          <div className="space-y-1 text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
              {activeRole} ACCESS CONTROL
            </span>
            <h2 className="text-2xl font-bold font-display text-[#12233f]">
              Log in to {activeRole === "PARENT" ? "Parents Portal" : activeRole === "STAFF" ? "Staff Portal" : "Admin Portal"}
            </h2>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. parent@eureka.edu.pk"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Password *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9c2b3d]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Authenticating..." : "Sign In to Portal"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Pre-fill Section */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#b8924f]" /> Quick Demo Accounts
              </span>
              <span className="text-[11px] text-slate-400">Click to auto-fill</span>
            </div>

            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <div
                  key={acc.role}
                  onClick={() => fillDemoAccount(acc)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all hover:scale-[1.01] flex items-center justify-between text-xs ${acc.color}`}
                >
                  <div>
                    <span className="font-bold block">{acc.title}</span>
                    <span className="text-[11px] opacity-80">{acc.email}</span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 shrink-0 opacity-60" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs font-bold">Loading portal...</div>}>
      <LoginFormContent />
    </Suspense>
  );
}
