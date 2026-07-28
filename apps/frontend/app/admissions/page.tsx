import type { Metadata } from "next";
import { AdmissionsForm } from "@/components/forms/AdmissionsForm";

export const metadata: Metadata = { title: "Admissions" };

export default function AdmissionsPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">Admissions Open</span>
      <h1 className="mt-2 font-display text-3xl text-navy">Give your child more than an education.</h1>
      <p className="mt-1 font-display text-lg italic text-gold">Give them purpose.</p>
      <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-inkSoft">
        Visit our campus, meet our educators, and discover a different approach to education. Fill out the form
        below and our admissions team will reach out to schedule a visit.
      </p>

      <div className="mt-10 rounded-lg border border-border bg-ivoryWarm p-8">
        <AdmissionsForm />
      </div>
    </section>
  );
}
