import Link from "next/link";

// TODO: replace with a live Sanity query (see lib/sanity/queries.ts)
// once the CMS is wired up — see Phase 4 in the technical plan.
const PLACEHOLDER_POSTS = [
  "Admissions Now Open for 2026–27",
  "Understanding Our Iman · Ilm · Ihsan Framework",
  "Why We Chose Bookless Learning",
];

export function BlogStrip() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-5 text-center font-display text-xl text-navy">Latest from Eureka</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PLACEHOLDER_POSTS.map((title) => (
            <Link
              key={title}
              href="/blog"
              className="block border-l-[3px] border-maroon py-1 pl-4 text-[14.5px] font-semibold text-navy hover:text-maroon"
            >
              {title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
