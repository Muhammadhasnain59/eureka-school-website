import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { Crest } from "@/components/shared/Crest";
import { FOOTER_COLUMNS, PROGRAMS } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="bg-navyDeep px-6 pb-6 pt-14 text-ivory/70">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 border-b border-white/10 pb-9 md:grid-cols-5">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <Crest size={34} />
            <span className="font-display text-base font-bold text-ivory">Eureka School System</span>
          </div>
          <p className="max-w-[220px] text-[13px] leading-relaxed text-ivory/50">
            Where faith inspires excellence through knowledge. Strong faith, sharp minds, noble character.
          </p>
        </div>

        <div>
          <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-ivory">Programs</h4>
          <ul className="space-y-2">
            {PROGRAMS.map((p) => (
              <li key={p}>
                <Link href="/admissions" className="text-sm text-ivory/70 hover:text-gold">
                  {p}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {FOOTER_COLUMNS.slice(1).map((col) => (
          <div key={col.heading}>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-widest text-ivory">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-ivory/70 hover:text-gold">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3.5 pt-5">
        <span className="text-xs text-ivory/40">© {new Date().getFullYear()} Eureka School System. All rights reserved.</span>
        <div className="flex gap-2.5">
          {[Facebook, Instagram, Youtube].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 hover:border-gold hover:text-gold"
              aria-label="Social link"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
