import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = { title: "Contact" };

// TODO: replace with real values (also update lib/navigation.ts / siteSettings in Sanity)
const CONTACT_DETAILS = [
  { icon: MapPin, label: "Address", value: "[Add campus address]" },
  { icon: Phone, label: "Phone", value: "[Add phone number]" },
  { icon: Mail, label: "Email", value: "[Add email address]" },
  { icon: Globe, label: "Website", value: "[Add website URL]" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">Contact</span>
      <h1 className="mt-2 font-display text-3xl text-navy">We&apos;d love to hear from you</h1>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {CONTACT_DETAILS.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-md border border-border bg-ivoryWarm p-4">
            <Icon size={18} className="text-maroon" />
            <div className="mt-2 text-[11px] uppercase tracking-wide text-maroon">{label}</div>
            <div className="text-sm text-navy">{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-lg border border-border bg-ivoryWarm p-8">
        <ContactForm />
      </div>
    </section>
  );
}
