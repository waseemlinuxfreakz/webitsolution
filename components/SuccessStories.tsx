
import React from 'react';
import { Sparkles, TrendingUp, Cpu, Rocket, ChevronRight, Star } from 'lucide-react';
import { REVIEWS } from '../constants';

const SuccessStories: React.FC = () => {
  const extendedReviews = REVIEWS.map((r, i) => ({
    ...r,
    logo: i === 0 ? <TrendingUp className="w-5 h-5" /> : i === 1 ? <Cpu className="w-5 h-5" /> : <Rocket className="w-5 h-5" />,
    companyLabel: i === 0 ? 'VENTURE' : i === 1 ? 'APPLICATION' : 'STARTUP',
    // Gradient accent color for each card's subtle internal glow
    accentColor: i === 0 ? 'rgba(59, 130, 246, 0.1)' : i === 1 ? 'rgba(249, 168, 37, 0.1)' : 'rgba(16, 185, 129, 0.1)'
  }));

  return (
    <section className="relative py-32 md:py-52 overflow-hidden bg-[#01040a]">
      {/* Background Graphic: Grid and Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px] opacity-[0.03]" 
          style={{ maskImage: 'radial-gradient(circle at center, black, transparent 80%)' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#002B5B]/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-4">
        {/* Section Heading */}
        <div className="text-center mb-24 md:mb-32 space-y-6">
          <div className="inline-flex items-center px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-4">
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/60">Success Stories</span>
          </div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[1.1] text-white">
            Hear from our customers <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/70 to-white/30 italic">
              & their success stories
            </span>
          </h2>
        </div>

        {/* 3-Column Grid with Webfoundr-inspired "Glass Shadow" cards */}
        <div className="grid lg:grid-cols-3 gap-10">
          {extendedReviews.map((review) => (
            <div 
              key={review.id}
              className="group relative p-12 h-full rounded-[3.5rem] bg-[#0c1018] border border-white/[0.08] flex flex-col justify-between transition-all duration-500 hover:scale-[1.02] shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
            >
              {/* Subtle accent glow inside card */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: `radial-gradient(circle at top left, ${review.accentColor}, transparent 50%)` }}
              />

              <div className="relative z-10 space-y-10">
                {/* Card Header: Icon, Label, Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80 group-hover:bg-[#F9A825] group-hover:text-white transition-colors duration-500">
                      {review.logo}
                    </div>
                    <span className="text-xs font-black tracking-widest text-white/50 group-hover:text-white/90 transition-colors">{review.companyLabel}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-[#F9A825]/5 border border-[#F9A825]/20 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-2.5 h-2.5 text-[#F9A825] fill-[#F9A825]" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Quote */}
                <p className="text-2xl md:text-[2.2rem] font-bold leading-[1.2] tracking-tight text-white/90 group-hover:text-white transition-colors">
                  “{review.content}”
                </p>
              </div>

              {/* Card Footer: Profile Info */}
              <div className="relative z-10 flex items-center gap-5 pt-10 mt-12 border-t border-white/5">
                <div className="relative">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-16 h-16 rounded-full border-2 border-white/10 object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#F9A825] rounded-full border-2 border-[#0c1018] flex items-center justify-center shadow-lg">
                    <TrendingUp className="w-3.5 h-3.5 text-[#0c1018] stroke-[3px]" />
                  </div>
                </div>
                <div>
                  <div className="text-xl font-black text-white tracking-tight">{review.name}</div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F9A825]">
                    {review.company}
                  </div>
                </div>
              </div>

              {/* Background ROI Watermark as seen in the screenshot */}
              <div className="absolute bottom-[-10%] right-[-5%] opacity-[0.03] group-hover:opacity-[0.06] transition-opacity pointer-events-none select-none">
                <span className="text-[180px] font-black tracking-tighter uppercase leading-none">ROI</span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-28 text-center">
          <button className="group relative px-14 py-7 rounded-2xl border border-white/10 bg-white/5 hover:bg-white hover:text-[#01040a] transition-all duration-500 font-black text-[12px] uppercase tracking-[0.5em] active:scale-95 shadow-2xl overflow-hidden">
            <span className="relative z-10 flex items-center gap-5">
              View All Results <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
