import Link from "next/link";
import { Moon } from "lucide-react";

const FEATURED = [
  {
    title: "The Eureka Advantage",
    text: "Bookless learning, purposeful technology, and a lighter bag for a healthier child.",
    cta: "Explore the Advantage",
    href: "/about",
  },
  {
    title: "The Eureka Child",
    text: "Intellectually curious, spiritually grounded, and ready to lead with compassion.",
    cta: "Meet the Eureka Child",
    href: "/about",
  },
];

export function FeaturedPair() {
  return (
    <section className="px-6 pb-5 pt-14">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-7 md:grid-cols-2">
        {FEATURED.map((f) => (
          <div key={f.title} className="flex items-center gap-5 rounded-md border border-border bg-ivoryWarm p-5">
            <div className="flex h-[84px] w-[84px] flex-shrink-0 items-center justify-center rounded-md bg-navy">
              <Moon size={26} className="text-gold" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wide text-maroon">Featured</span>
              <h3 className="mb-1.5 mt-0.5 font-display text-[16.5px] text-navy">{f.title}</h3>
              <p className="mb-2 text-[13.3px] leading-snug text-inkSoft">{f.text}</p>
              <Link href={f.href} className="text-[13px] font-bold text-maroon hover:underline">
                {f.cta} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
