import type { Metadata } from "next";

export const metadata: Metadata = { title: "Academics" };

export default function AcademicsPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">Academics</span>
      <h1 className="mt-2 font-display text-3xl text-navy">Academic excellence with purpose</h1>
      <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-inkSoft">
        Core Academics — English, Mathematics, Science, Urdu, Islamiyat, and Computer Science — paired with
        language &amp; expression, discovery &amp; innovation, and character &amp; leadership.
      </p>
    </section>
  );
}
