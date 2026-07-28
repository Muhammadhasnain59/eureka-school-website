import Link from "next/link";
import { ArrowRight, Calculator, BookOpen, GraduationCap, Sparkles, PenTool } from "lucide-react";

const SUBJECTS = [
  {
    name: "Mathematics",
    slug: "mathematics",
    icon: Calculator,
    desc: "Numbers, counting, mental math, geometry, and cognitive problem solving.",
    count: "45 Topics",
    color: "border-[#12233f] text-[#12233f]",
  },
  {
    name: "English & Language",
    slug: "english",
    icon: BookOpen,
    desc: "Phonics, early reading, creative writing, and public speaking skills.",
    count: "38 Topics",
    color: "border-[#9c2b3d] text-[#9c2b3d]",
  },
  {
    name: "Islamiyat & Iman",
    slug: "islamiyat",
    icon: GraduationCap,
    desc: "Iman, Ilm, Ihsan, Prophet stories, Quranic Arabic, and Akhlaq.",
    count: "32 Topics",
    color: "border-[#b8924f] text-[#b8924f]",
  },
  {
    name: "Science & Discovery",
    slug: "science",
    icon: Sparkles,
    desc: "Scientific exploration, nature, ecosystems, and inquiry experiments.",
    count: "28 Topics",
    color: "border-emerald-700 text-emerald-800",
  },
];

export function SubjectShowcase() {
  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-[#faf7ef]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#9c2b3d]">
              LEARNING HUB & WORKSHEETS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#12233f]">
              Core Academics (Deen + Dunya)
            </h2>
          </div>
          <Link
            href="/worksheets"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#12233f] hover:bg-slate-800 text-white text-xs font-bold transition-colors"
          >
            Browse All Worksheets <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBJECTS.map((sub, i) => {
            const IconComp = sub.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#b8924f] hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold ${sub.color}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{sub.count}</span>
                  <h3 className="text-lg font-bold font-display text-[#12233f] group-hover:text-[#9c2b3d] transition-colors">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{sub.desc}</p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={`/worksheets?subject=${sub.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#b8924f] group-hover:text-[#9c2b3d] transition-colors"
                  >
                    Explore Worksheets <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
