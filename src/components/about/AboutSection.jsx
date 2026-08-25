import React from 'react';
import { ShieldCheck, Heart, Award, Sparkles, CheckCircle2, Globe, Users, ArrowRight } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

export function AboutSection({ xmlConfig = {} }) {
  const appInfo = xmlConfig.appInfo || {};
  const accreditations = xmlConfig.accreditations || [];

  const coreValues = [
    {
      title: "Science-Backed Compassion",
      desc: "Every guideline, nutritional ratio, and medical tip is reviewed by board-certified veterinary specialists.",
      badge: "Clinical Standard"
    },
    {
      title: "No-Kill Sanctuary Coalition",
      desc: "We partner exclusively with verified ethical rescues and maintain an uncompromising no-kill standard.",
      badge: "Ethical Integrity"
    },
    {
      title: "Transparent Digital Health",
      desc: "Pet guardians deserve direct, uncompromised access to real electronic health metrics and diagnostic notes.",
      badge: "Open Telemetry"
    }
  ];

  const leadershipTeam = [
    {
      name: "Dr. Alistair Sterling, DVM, DACVS",
      role: "Co-Founder & Chief Veterinary Officer",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80",
      bio: "22 years leading trauma and surgical wards. Dedicated to making clinical knowledge accessible to all guardians."
    },
    {
      name: "Elena Rostova-Vance",
      role: "Head of Shelter Matchmaking & Rescue Logistics",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      bio: "Former wildlife rehabilitator turned animal welfare architect. Has facilitated over 4,000 successful rehomings."
    },
    {
      name: "Marcus Thorne",
      role: "Lead Platform Experience & Companion Health Architect",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      bio: "Pioneering humane user interface architecture designed to keep pets healthy and owners empowered."
    }
  ];

  return (
    <section id="about" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Brand Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              <span>Our Philosophy &amp; Purpose</span>
            </div>

            <h2 className="text-heading-section text-zinc-950 dark:text-white leading-tight">
              Crafted from Love. <br />
              <span className="italic font-serif font-light text-zinc-500">
                Grounded in Veterinary Science.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {appInfo.mission || "FurEver Care was born out of a simple conviction: companion animals are family, and their care should be as sophisticated, compassionate, and transparent as human healthcare."}
            </p>

            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              We bridge the gap between high-level veterinary clinical expertise, day-to-day pet parenting routines, and shelter rescue operations — creating a harmonious ecosystem where every pet thrives.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 border-t border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="text-xs font-bold uppercase font-mono text-zinc-400">Founded</div>
                <div className="text-xl font-black text-zinc-950 dark:text-white mt-0.5">{appInfo.foundedYear || "2021"}</div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase font-mono text-zinc-400">Headquarters</div>
                <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-0.5 truncate">{appInfo.headquarters?.split(',')[0] || "Central Metro"}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TiltCard maxTilt={6} scale={1.02}>
              <div className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-zinc-900 shadow-2xl relative h-[420px] sm:h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80"
                  alt="Veterinarian with companion dog"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-8 flex flex-col justify-end text-white">
                  <div className="text-xs uppercase font-mono font-bold text-zinc-300 tracking-wider">
                    Alliance Standard
                  </div>
                  <h3 className="text-2xl font-bold mt-1">
                    "They Deserve Forever Love."
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 max-w-md">
                    Every feature, record, and guideline in this application is engineered to safeguard companion health.
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Dynamic Accreditations from XML Config */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono">
              XML-Synchronized Certifications
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white mt-2">
              Clinical Accreditations &amp; Standards
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {accreditations.map((cert) => (
              <div
                key={cert.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-950 dark:text-white mb-4">
                    <ShieldCheck className="w-5 h-5 text-rose-500" />
                  </div>
                  <h4 className="text-base font-bold text-zinc-950 dark:text-white">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-1">
                    Issuer: {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>{cert.level}</span>
                  <span>{cert.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team Showcase */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono">
              The Stewards of FurEver
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white mt-2">
              Dedicated Veterinary Leadership
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipTeam.map((member, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="w-full h-56 rounded-2xl overflow-hidden mb-5 bg-zinc-950">
                    <img
                      src={member.image}
                      alt={member.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-lg font-bold text-zinc-950 dark:text-white">
                    {member.name}
                  </h4>
                  <p className="text-xs font-semibold text-zinc-500 mt-0.5">
                    {member.role}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
                  <span>FurEver Executive Board</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
