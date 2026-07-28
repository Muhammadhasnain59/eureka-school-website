import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

export function AdmissionCtaBanner() {
  return (
    <section className="py-16 px-6 sm:px-8 lg:px-12 bg-gradient-to-r from-[#9c2b3d] to-[#781f2f] text-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-white/10 text-rose-200 border border-white/20 uppercase tracking-widest">
            <GraduationCap className="w-4 h-4" /> ENROLMENT OPEN 2026–27
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Give Your Child More Than an Education. Give Them Purpose.
          </h2>
          <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
            Play Group • Nursery • Prep • Primary. Come and experience our learning environment, meet our educators, and discover a different approach to education.
          </p>
        </div>

        <Link
          href="/admissions"
          className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#9c2b3d] text-sm font-extrabold shadow-xl transition-all hover:scale-105"
        >
          Apply Online Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
