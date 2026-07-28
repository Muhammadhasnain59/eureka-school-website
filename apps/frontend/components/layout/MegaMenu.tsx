"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_MEGA, NAV_SIMPLE } from "@/lib/navigation";

export function MegaMenu() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <nav className="hidden bg-navy md:block" ref={navRef}>
      <div className="mx-auto flex max-w-6xl items-stretch px-6">
        {NAV_MEGA.map((item, i) => (
          <div className="relative" key={item.label} onMouseLeave={() => setOpenIndex(null)}>
            <button
              className="flex items-center gap-1 whitespace-nowrap px-4 py-3 text-sm font-semibold text-ivory hover:text-gold"
              onMouseEnter={() => setOpenIndex(i)}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              {item.label} <ChevronDown size={14} />
            </button>

            {openIndex === i && (
              <div className="absolute left-0 top-full z-50 flex min-w-[420px] gap-10 border border-border border-t-4 border-t-maroon bg-ivory p-7 shadow-xl">
                {item.columns.map((col) => (
                  <div key={col.heading}>
                    <h4 className="mb-3 text-[11px] font-bold uppercase tracking-widest text-maroon">
                      {col.heading}
                    </h4>
                    <ul className="space-y-2">
                      {col.links.map((link) => (
                        <li key={link}>
                          <Link href={item.href} className="text-sm text-ink hover:text-maroon">
                            {link}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mx-1 my-2.5 w-px bg-ivory/15" />

        {NAV_SIMPLE.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center whitespace-nowrap px-4 py-3 text-sm font-semibold text-ivory hover:text-gold"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
