"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_MEGA, NAV_SIMPLE } from "@/lib/navigation";

interface MobileNavProps {
  open: boolean;
  onNavigate: () => void;
}

export function MobileNav({ open, onNavigate }: MobileNavProps) {
  const [expanded, setExpanded] = useState<number | null>(null);

  if (!open) return null;

  return (
    <div className="bg-navy md:hidden">
      {NAV_MEGA.map((item, i) => (
        <div key={item.label} className="border-b border-ivory/10">
          <button
            className="flex w-full items-center justify-between px-5 py-3.5 text-left text-[15px] font-semibold text-ivory"
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            {item.label} <ChevronDown size={16} />
          </button>
          {expanded === i && (
            <div className="space-y-3 px-5 pb-4 pl-8">
              {item.columns.map((col) => (
                <div key={col.heading}>
                  <h5 className="mb-1.5 mt-2 text-[11px] uppercase tracking-wide text-gold">{col.heading}</h5>
                  {col.links.map((link) => (
                    <Link
                      key={link}
                      href={item.href}
                      onClick={onNavigate}
                      className="block py-1.5 text-sm text-ivory/80"
                    >
                      {link}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      {NAV_SIMPLE.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onNavigate}
          className="block border-b border-ivory/10 px-5 py-3.5 text-[15px] font-semibold text-ivory"
        >
          {item.label}
        </Link>
      ))}

      <div className="p-4 border-t border-ivory/10">
        <Link
          href="/login"
          onClick={onNavigate}
          className="block w-full py-2.5 text-center text-xs font-bold text-navy bg-gold rounded hover:bg-amber-400 transition-colors"
        >
          Portal Login
        </Link>
      </div>
    </div>
  );
}
