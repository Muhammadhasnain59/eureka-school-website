import { HelpCircle, Compass, Brain, Sparkles, MessageCircle, CheckCircle } from "lucide-react";

const HABITS = [
  { step: "01", icon: HelpCircle, title: "Question", desc: "Ask meaningful questions and challenge assumptions." },
  { step: "02", icon: Compass, title: "Explore", desc: "Investigate ideas through observation, research, and experimentation." },
  { step: "03", icon: Brain, title: "Think", desc: "Analyse information, identify relationships, and form reasoned conclusions." },
  { step: "04", icon: Sparkles, title: "Create", desc: "Use knowledge to develop original solutions, projects, and ideas." },
  { step: "05", icon: MessageCircle, title: "Communicate", desc: "Express ideas clearly through speaking, writing, and presentation." },
  { step: "06", icon: CheckCircle, title: "Apply", desc: "Connect classroom knowledge to real-world situations and everyday life." },
];

export function LearningHabits() {
  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-[#12233f] text-white">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#b8924f]">
            ACTIVE & INQUIRY LEARNING
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Learning Beyond Memorisation
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            At Eureka, students are not passive recipients of information — they explore, create, and apply.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HABITS.map((hab, i) => {
            const IconComp = hab.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#b8924f] transition-all space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#b8924f]/20 text-[#b8924f] flex items-center justify-center font-bold">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-white/20 group-hover:text-[#b8924f]/40 transition-colors">
                    {hab.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-display text-white">{hab.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{hab.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
