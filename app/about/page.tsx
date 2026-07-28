import type { Metadata } from "next";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">About Us</span>
      <h1 className="mt-2 font-display text-3xl text-navy">
        Education should build the noblest of creation, not automatons.
      </h1>
      <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-inkSoft">
        At Eureka School System, we believe education should develop the mind, character, and conscience of every
        child — grounded in Islamic values and strong relationships with family and community.
      </p>
    </section>
  );
}
