import React from 'react';
import { User, Stethoscope, Building2, ChevronRight, Sparkles, Heart } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

export function RoleSelectorHero({ onNavigate, onSelectRole }) {
  const pathways = [
    {
      id: 'owner',
      title: 'I Have a Pet',
      role: 'Pet Owner / Guardian',
      tagline: 'Track wellness, routines & nutrition',
      desc: 'Access your companion’s health vitals, 7-day care routines, feeding guides, and personalized reminders.',
      icon: User,
      targetSection: 'pet-owner',
      actionText: 'Enter Guardian Hub',
      badge: 'Personal Care'
    },
    {
      id: 'vet',
      title: 'I Care for Pets',
      role: 'Veterinarian / Clinical Pro',
      tagline: 'Review dossiers, records & slots',
      desc: 'Explore certified specialist dossiers, manage consultation booking schedules, and review multi-case medical histories.',
      icon: Stethoscope,
      targetSection: 'veterinary',
      actionText: 'Explore Clinical Suite',
      badge: 'Clinical Care'
    },
    {
      id: 'shelter',
      title: 'I Help Pets Find Homes',
      role: 'Animal Shelter / Rescue',
      tagline: 'Sanctuary adoption & community drives',
      desc: 'Browse rescue candidates, coordinate community vaccination camps, and read transformation success stories.',
      icon: Building2,
      targetSection: 'adoption',
      actionText: 'View Rescue Alliance',
      badge: 'Ethical Rescue'
    }
  ];

  const handleCardClick = (path) => {
    if (onSelectRole) onSelectRole(path.role);
    if (onNavigate) onNavigate(path.targetSection);
  };

  return (
    <section className="py-12 bg-[#FFF5F8] border-y border-[#E9DDE2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E9DDE2] text-xs font-bold uppercase tracking-wider text-[#E85D8C] mb-2.5 font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Choose Your Pathway</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#171717] tracking-tight">
            How Can FurEver Care Help You Today?
          </h2>
          <p className="text-xs sm:text-sm text-[#555555] mt-2">
            Select your role to immediately navigate to tailored tools, clinical resources, or rescue matchmaking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((path) => {
            const Icon = path.icon;
            return (
              <TiltCard key={path.id} maxTilt={6} scale={1.02}>
                <div
                  onClick={() => handleCardClick(path)}
                  className="p-6 sm:p-8 rounded-3xl border border-[#E9DDE2] bg-white shadow-md hover:border-[#E85D8C] hover:shadow-[0_12px_32px_rgba(232,93,140,0.12)] transition-all duration-300 flex flex-col justify-between h-full group cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-3 rounded-2xl bg-[#FFF5F8] text-[#E85D8C] group-hover:bg-[#E85D8C] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#FFF5F8] text-[#E85D8C] border border-[#E9DDE2]">
                        {path.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-[#171717]">
                      {path.title}
                    </h3>
                    <div className="text-xs font-semibold text-[#E85D8C] font-mono mt-0.5">
                      {path.tagline}
                    </div>

                    <p className="text-xs text-[#555555] mt-3 leading-relaxed">
                      {path.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E9DDE2] flex items-center justify-between text-xs font-bold text-[#171717] group-hover:text-[#E85D8C] group-hover:translate-x-1 transition-all">
                    <span>{path.actionText}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
