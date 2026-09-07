"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, User } from "lucide-react";
import { Crest } from "@/components/shared/Crest";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ivory">
      {/* Top Banner — Prominent School Branding */}
      <div className="w-full bg-navy py-1.5 px-4 text-center border-b border-gold/30">
        <div className="mx-auto flex items-center justify-center gap-2 text-xs md:text-sm uppercase tracking-widest font-display font-extrabold text-gold">
          <span>EUREKA SCHOOL SYSTEM</span>
          <span className="text-gold/50">•</span>
          <span className="text-[11px] md:text-xs font-semibold text-ivory tracking-wider">
            Montessori to Grade 10
          </span>
          <span className="hidden sm:inline text-gold/50">•</span>
          <span className="hidden sm:inline text-[11px] font-medium text-ivory/80 tracking-wider">
            Iman · Ilm · Ihsan
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-3">
        {/* Main Logo & Prominent Title */}
        <Link href="/" className="flex items-center gap-3 group">
          <Crest size={44} />
          <div className="flex flex-col">
            <span className="block font-display text-xl sm:text-2xl md:text-3xl font-black leading-none tracking-tight text-navy group-hover:text-maroon transition-colors uppercase">
              Eureka School System
            </span>
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-maroon mt-1">
              Iman · Ilm · Ihsan
            </span>
          </div>
        </Link>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button className="hidden rounded p-1.5 text-navy hover:bg-ivoryWarm sm:block" aria-label="Search">
            <Search size={19} />
          </button>
          <Link
            href="/login"
            className="hidden items-center gap-1.5 text-xs sm:text-sm font-bold text-navy hover:text-maroon md:flex px-3 py-1.5 rounded hover:bg-ivoryWarm transition-colors border border-transparent hover:border-border"
          >
            <User size={16} /> Portal Login
          </Link>
          <Link
            href="/admissions"
            className="rounded bg-maroon px-4 py-2 text-[13.5px] font-bold text-ivory hover:bg-maroonDark transition-colors shadow-sm"
          >
            Apply Now
          </Link>
          <button
            className="text-navy md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <MegaMenu />
      <MobileNav open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}
