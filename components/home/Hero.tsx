import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Crest } from "@/components/shared/Crest";

const HERO_CARDS = [
  { title: "Programs", cta: "Browse Programs", href: "/programs", blurb: "Montessori through Grade 10." },
  { title: "Admissions", cta: "Apply Now", href: "/admissions", blurb: "Enrolment open for 2026–27." },
  { title: "About Us", cta: "Learn More", href: "/about", blurb: "Iman · Ilm · Ihsan." },
];

export function Hero() {
  return (
    <section className="relative px-6 pb-2 pt-14 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{ background: "radial-gradient(circle at 50% 0%, #9c2b3d 0%, transparent 60%)" }}
      />
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">
        Admissions Open · Montessori to Grade 10
      </span>
      <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold text-navy sm:text-5xl">
        An Initiative for an Educational Renaissance
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-inkSoft">
        Where faith inspires excellence through knowledge — Iman, Ilm, and Ihsan at the heart of every lesson.
      </p>

      <div className="relative mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
        {HERO_CARDS.map((c) => (
          <div key={c.title} className="text-center">
            <h3 className="mb-3.5 font-display text-lg text-navy">{c.title}</h3>
            <div className="mb-3.5 flex h-32 items-center justify-center rounded-md border border-border bg-gradient-to-br from-navy to-navyDeep">
              <Crest size={54} />
            </div>
            <p className="mb-3 text-sm text-inkSoft">{c.blurb}</p>
            <Link
              href={c.href}
              className="inline-flex items-center gap-1.5 rounded border-[1.5px] border-maroon px-4 py-2 text-sm font-bold text-maroon hover:bg-maroon hover:text-ivory"
            >
              {c.cta} <ArrowRight size={14} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
