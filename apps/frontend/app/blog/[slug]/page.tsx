// TODO: fetch the real post by slug from Sanity once the CMS is wired up.
export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-3xl text-navy">Post: {params.slug}</h1>
      <p className="mt-4 text-[15.5px] text-inkSoft">
        This is a placeholder. Wire this page up to a Sanity GROQ query once the CMS is connected.
      </p>
    </section>
  );
}
