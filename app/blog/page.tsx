import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

// TODO: replace with a real Sanity query for the `post` document type
// (see lib/sanity/queries.ts and the technical plan's §6/Phase 4)
export default function BlogIndexPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-[12.5px] font-bold uppercase tracking-widest text-maroon">Blog</span>
      <h1 className="mt-2 font-display text-3xl text-navy">Latest from Eureka</h1>
      <p className="mt-4 text-[15.5px] text-inkSoft">
        Blog posts will appear here once the Sanity CMS is connected (Phase 4 of the technical plan).
      </p>
    </section>
  );
}
