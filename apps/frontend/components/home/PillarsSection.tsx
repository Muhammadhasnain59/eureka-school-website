import { Heart, Compass, Award } from "lucide-react";

export function PillarsSection() {
  return (
    <section className="py-16 px-6 sm:px-8 lg:px-12 bg-[#faf7ef] border-b border-[#e4dcc8]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#9c2b3d]">
            OUR EDUCATIONAL PHILOSOPHY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#12233f]">
            IMAN · ILM · IHSAN
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            These three core principles form the foundation of education at Eureka School System.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* IMAN */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-[#b8924f]/15 text-[#b8924f] flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-[#b8924f]">FAITH & DIRECTION</span>
              <h3 className="text-xl font-bold font-display text-[#12233f]">IMAN — PURPOSE</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Faith gives direction to knowledge and purpose to life. We nurture responsibility, accountability, gratitude, and moral awareness through the teachings of Islam.
              </p>
            </div>
          </div>

          {/* ILM */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-[#9c2b3d]/15 text-[#9c2b3d] flex items-center justify-center font-bold">
              <Compass className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-[#9c2b3d]">SHARP MINDS</span>
              <h3 className="text-xl font-bold font-display text-[#12233f]">ILM — KNOWLEDGE</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Knowledge sharpens the mind and enables students to distinguish between right and wrong, appearance and reality. We encourage curiosity, critical thinking, and inquiry.
              </p>
            </div>
          </div>

          {/* IHSAN */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-[#12233f]/15 text-[#12233f] flex items-center justify-center font-bold">
              <Award className="w-6 h-6 text-[#12233f]" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-[#12233f]">NOBLE CHARACTER</span>
              <h3 className="text-xl font-bold font-display text-[#12233f]">IHSAN — EXCELLENCE</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Excellence means striving to do one's best in learning, conduct, and service. We encourage students to pursue excellence without compromising humility or integrity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
