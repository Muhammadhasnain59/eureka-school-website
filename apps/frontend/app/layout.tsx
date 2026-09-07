import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteLayoutWrapper } from "@/components/layout/SiteLayoutWrapper";
import { Providers } from "./providers";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["600", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Eureka School System — An Initiative for an Educational Renaissance",
    template: "%s | Eureka School System",
  },
  description:
    "Where faith inspires excellence through knowledge. Admissions open for Montessori, Play Group, Nursery, Prep, and Grades 1 through 10.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-body">
        <Providers>
          <SiteLayoutWrapper>{children}</SiteLayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}
