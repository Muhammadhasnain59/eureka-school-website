import type { Metadata } from "next";

export const metadata: Metadata = { title: "Iman · Ilm · Ihsan" };

const TRIAD = [
  { title: "Iman", subtitle: "Purpose", text: "Faith gives direction to knowledge and purpose to life." },
  { title: "Ilm", subtitle: "Knowledge", text: "Knowledge sharpens the mind and builds intellectual independence." },
  { title: "Ihsan", subtitle: "Excellence", text: "Excellence in learning, conduct, relationships, and service." },
];

export default function PhilosophyPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">About Us</span>
      <h1 className="mt-2 font-display text-3xl text-navy">Iman · Ilm · Ihsan</h1>
      <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-inkSoft">
        These three principles form the foundation of our educational philosophy — strong faith, sharp minds,
        noble character.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {TRIAD.map((t) => (
          <div key={t.title} className="rounded-md bg-navy p-6 text-center text-ivory">
            <h3 className="mb-1 font-display text-xl text-gold">{t.title}</h3>
            <p className="text-[13px] text-ivory/75">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
