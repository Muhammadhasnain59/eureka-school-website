import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles, GraduationCap, ShieldCheck, HeartHandshake } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#12233f] via-[#0a1626] to-[#12233f] text-white py-20 px-6 sm:px-8 lg:px-12 shadow-inner">
      {/* Background glow and subtle Islamic geometric pattern accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#b8924f]/20 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        {/* Top Admissions Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#b8924f]/20 text-[#b8924f] border border-[#b8924f]/40 uppercase tracking-widest shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#b8924f]" /> ADMISSIONS OPEN · MONTESSORI TO GRADE 10
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-display text-white leading-tight">
          An Initiative for an <span className="text-[#b8924f]">Educational Renaissance</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
          Where faith inspires excellence through knowledge — <strong className="text-white">Iman, Ilm, and Ihsan</strong> at the heart of every lesson. Deen + Dunya curriculum with Bookless Learning.
        </p>

        {/* Call to Action Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/worksheets"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#b8924f] hover:bg-[#a37f3f] text-white text-sm font-bold shadow-lg transition-all hover:scale-105"
          >
            <BookOpen className="w-4 h-4" /> Explore Learning Hub & Worksheets <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#9c2b3d] hover:bg-[#852332] text-white text-sm font-bold shadow-lg transition-all hover:scale-105"
          >
            <GraduationCap className="w-4 h-4" /> Apply for Admission 2026–27
          </Link>
        </div>

        {/* Key Highlight Badges Grid */}
        <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-2">
            <div className="flex items-center gap-2 text-[#b8924f] font-bold text-sm">
              <ShieldCheck className="w-4 h-4" /> Bookless Learning
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Organised digital resources reduce textbook weight (*A Lighter Bag, A Healthier Child*).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-2">
            <div className="flex items-center gap-2 text-rose-300 font-bold text-sm">
              <GraduationCap className="w-4 h-4" /> Deen + Dunya Focus
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Core academics integrated with Quranic character, Akhlaq, and moral responsibility.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <HeartHandshake className="w-4 h-4" /> Beyond Memorisation
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cognitive inquiry: Students learn *how* to think, not merely *what* to think.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
