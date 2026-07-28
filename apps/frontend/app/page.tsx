import { Hero } from "@/components/home/Hero";
import { PillarsSection } from "@/components/home/PillarsSection";
import { EurekaAdvantage } from "@/components/home/EurekaAdvantage";
import { LearningHabits } from "@/components/home/LearningHabits";
import { SubjectShowcase } from "@/components/home/SubjectShowcase";
import { AdmissionCtaBanner } from "@/components/home/AdmissionCtaBanner";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf7ef]">
      <Hero />
      <PillarsSection />
      <EurekaAdvantage />
      <LearningHabits />
      <SubjectShowcase />
      <AdmissionCtaBanner />
    </main>
  );
}
