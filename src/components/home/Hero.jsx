import React, { useState } from 'react';
import { Heart, ArrowUpRight, ShieldCheck, Activity, Sparkles, ChevronRight, Stethoscope } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

export function Hero({ onNavigate, userProfile }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  return (
    <section 
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative w-full pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden bg-white"
    >
      {/* Subtle Background Radial Pink Glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-[#FFF5F8] blur-3xl pointer-events-none -z-10"
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * 20}px), calc(-50% + ${mousePos.y * 20}px))`
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8 z-10">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#E9DDE2] bg-[#FFF5F8] shadow-sm">
              <div className="w-2 h-2 rounded-full bg-[#E85D8C] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E85D8C] font-mono">
                They Deserve Forever Love
              </span>
            </div>

            {/* Main Editorial Headline with Fluid Responsive Typography */}
            <h1 className="text-display-hero text-[#171717]">
              Where clinical science meets <span className="text-[#E85D8C]">unconditional devotion</span>.
            </h1>

            {/* Subtitle Description */}
            <p className="text-base sm:text-xl text-[#555555] leading-relaxed max-w-2xl">
              An all-in-one digital pet care companion. Real-time telemetry, board-certified veterinary faculty, ethical shelter adoption, and tailored preventive routines — with zero latency.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('pet-care')}
                className="px-7 py-3.5 rounded-full bg-[#E85D8C] hover:bg-[#C83E70] text-white font-bold text-sm hover:scale-105 active:scale-95 transition-all duration-150 shadow-[0_8px_24px_rgba(232,93,140,0.3)] flex items-center gap-2.5"
              >
                <span>Explore Care Hub</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('veterinary')}
                className="px-7 py-3.5 rounded-full border-2 border-[#E9DDE2] text-[#171717] font-bold text-sm hover:bg-[#FFF5F8] hover:border-[#E85D8C] active:scale-95 transition-all duration-150 flex items-center gap-2"
              >
                <Stethoscope className="w-4 h-4 text-[#E85D8C]" />
                <span>Meet Faculty</span>
              </button>
            </div>

            {/* Trust Metrics Pill */}
            <div className="pt-4 border-t border-[#E9DDE2] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="text-xl sm:text-2xl font-black text-[#171717]">99.8%</div>
                <div className="text-xs text-[#777777] font-medium">Care Satisfaction</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-[#171717]">24/7</div>
                <div className="text-xs text-[#777777] font-medium">Veterinary Triage</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-[#171717]">1,400+</div>
                <div className="text-xs text-[#777777] font-medium">Rescues Rehomed</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D-Inspired Layered Hero Composition */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Main Interactive 3D Perspective Card */}
            <TiltCard className="w-full max-w-md" maxTilt={8} scale={1.02}>
              <div className="relative rounded-3xl overflow-hidden border border-[#E9DDE2] bg-white shadow-2xl group">
                {/* Hero Pet Image */}
                <div className="relative h-[440px] sm:h-[480px] w-full overflow-hidden bg-[#FFF5F8]">
                  <img
                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1200&q=85"
                    alt="Buddy the Golden Retriever"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=85';
                    }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle Gradient Veil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                </div>

                {/* Overlaid Card Info */}
                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#E85D8C] uppercase tracking-wider text-white">
                      Tier-1 Companion
                    </span>
                    <span className="flex items-center gap-1 text-xs text-emerald-300 font-semibold bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-sm border border-emerald-500/30">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Wellness 94%
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight text-white">Buddy</h3>
                  <p className="text-xs text-zinc-200 line-clamp-2 mt-1">
                    Continuous clinical vitals monitoring, personalized nutrition regimens, and lifetime love.
                  </p>
                </div>
              </div>
            </TiltCard>

            {/* Floating Micro Badge 1: Top Left */}
            <div 
              className="absolute -top-4 -left-4 sm:-left-8 p-3 sm:p-4 rounded-2xl bg-white border border-[#E9DDE2] shadow-xl flex items-center gap-3 animate-float z-20"
              style={{
                transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`
              }}
            >
              <div className="p-2.5 rounded-xl bg-[#FFF5F8] text-[#E85D8C]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#171717]">AAHA Accredited</div>
                <div className="text-[10px] text-[#777777]">Gold Tier Hospital</div>
              </div>
            </div>

            {/* Floating Micro Badge 2: Bottom Right */}
            <div 
              className="absolute -bottom-6 -right-4 sm:-right-6 p-3 sm:p-4 rounded-2xl bg-white border border-[#E9DDE2] shadow-xl flex items-center gap-3 animate-float-slow z-20"
              style={{
                transform: `translate(${mousePos.x * 18}px, ${mousePos.y * 18}px)`
              }}
            >
              <div className="p-2.5 rounded-xl bg-[#FFF5F8] text-[#E85D8C]">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#171717]">100% Ethical Care</div>
                <div className="text-[10px] text-[#777777]">No-Kill Alliance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
