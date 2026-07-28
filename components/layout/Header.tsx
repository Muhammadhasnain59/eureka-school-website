"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { Crest } from "@/components/shared/Crest";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ivory">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <Crest size={40} />
          <span>
            <span className="block font-display text-xl font-bold leading-tight text-navy">
              Eureka School System
            </span>
            <span className="text-[11px] uppercase tracking-wider text-maroon">Iman · Ilm · Ihsan</span>
          </span>
        </Link>

        <div className="flex items-center gap-3.5">
          <button className="hidden rounded p-1.5 text-navy hover:bg-ivoryWarm sm:block" aria-label="Search">
            <Search size={19} />
          </button>
          <Link href="#" className="hidden text-sm font-semibold text-navy hover:text-maroon md:block">
            Parent Portal
          </Link>
          <Link
            href="/admissions"
            className="rounded bg-maroon px-4 py-2 text-[13.5px] font-bold text-ivory hover:bg-maroonDark"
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
