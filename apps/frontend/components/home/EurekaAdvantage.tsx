import { Shield, Brain, Laptop, Mic, Moon, Users } from "lucide-react";

const ADVANTAGES = [
  {
    icon: Shield,
    title: "Bookless Learning & Lighter Bags",
    desc: "Organised digital resources reduce textbook costs, lighten school bags, and make learning flexible, engaging, and healthy.",
    color: "text-[#b8924f] bg-[#b8924f]/10",
  },
  {
    icon: Brain,
    title: "Cognitive Development",
    desc: "Students learn how to think, not merely what to think. Inquiry, analysis, creativity, and problem-solving develop independent learners.",
    color: "text-[#9c2b3d] bg-[#9c2b3d]/10",
  },
  {
    icon: Laptop,
    title: "Technology With Purpose",
    desc: "We use technology as a purposeful educational tool to make learning interactive, accessible, relevant, and suited to today's children.",
    color: "text-[#12233f] bg-[#12233f]/10",
  },
  {
    icon: Mic,
    title: "Future-Ready Skills",
    desc: "Communication, collaboration, leadership, public speaking, and adaptability prepare students for higher education and the modern world.",
    color: "text-emerald-700 bg-emerald-100",
  },
  {
    icon: Moon,
    title: "Islamic Character",
    desc: "Inspired by the Qur'an and Sunnah, we cultivate honesty, justice, humility, compassion, discipline, patience, and respect.",
    color: "text-amber-700 bg-amber-100",
  },
  {
    icon: Users,
    title: "Strong Families & Communities",
    desc: "Education should strengthen relationships. We encourage respect for parents, family bonds, empathy, and social responsibility.",
    color: "text-purple-700 bg-purple-100",
  },
];

export function EurekaAdvantage() {
  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#b8924f]">
            WHY CHOOSE EUREKA?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#12233f]">
            The Eureka Advantage
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            Giving your child more than an education — giving them purpose, character, and sharp intellect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADVANTAGES.map((adv, idx) => {
            const IconComp = adv.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-slate-200 hover:border-[#b8924f] hover:shadow-lg transition-all space-y-4 bg-white group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${adv.color}`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-display text-[#12233f] group-hover:text-[#9c2b3d] transition-colors">
                  {adv.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{adv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
