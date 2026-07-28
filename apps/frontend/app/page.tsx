import { Hero } from "@/components/home/Hero";
import { FeaturedPair } from "@/components/home/FeaturedPair";
import { BlogStrip } from "@/components/home/BlogStrip";
import { DownloadBanner } from "@/components/home/DownloadBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedPair />
      <BlogStrip />
      <DownloadBanner />
    </>
  );
}
