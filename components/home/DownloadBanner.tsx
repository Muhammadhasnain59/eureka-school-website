import { Download } from "lucide-react";

export function DownloadBanner() {
  return (
    <section className="px-6 pb-16 pt-5">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-7 rounded-lg bg-navy p-10 text-center sm:flex-row sm:text-left">
        <div>
          <h3 className="mb-2 font-display text-2xl text-ivory">Free Prospectus</h3>
          <p className="max-w-sm text-sm text-ivory/70">
            Download our prospectus to learn more about the Eureka approach, curriculum, and admissions process.
          </p>
        </div>
        {/* TODO: point href at the real prospectus PDF once uploaded (see siteSettings.prospectusFile in Sanity) */}
        <a
          href="#"
          className="flex flex-shrink-0 items-center gap-2 rounded bg-maroon px-6 py-3.5 text-sm font-bold text-ivory hover:bg-maroonDark"
        >
          <Download size={17} /> Download
        </a>
      </div>
    </section>
  );
}
