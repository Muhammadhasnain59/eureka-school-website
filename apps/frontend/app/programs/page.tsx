import type { Metadata } from "next";
import { PROGRAMS } from "@/lib/navigation";

export const metadata: Metadata = { title: "Programs" };

// TODO: swap for a Sanity query against the `program` document type (see the technical plan, §6)
export default function ProgramsPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">Programs</span>
      <h1 className="mt-2 font-display text-3xl text-navy">By age group</h1>
      <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-inkSoft">
        Eureka welcomes students from Montessori through Grade 10, with a curriculum designed to grow with every
        stage of early childhood, primary, and secondary education.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {PROGRAMS.map((p) => (
          <span key={p} className="rounded-full border border-maroon px-4 py-1.5 text-sm font-semibold text-maroon">
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}
