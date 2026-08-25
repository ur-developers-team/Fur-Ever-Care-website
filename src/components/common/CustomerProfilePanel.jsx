import React, { useEffect, useRef } from 'react';
import { 
  X, User, Heart, Stethoscope, Calendar, Settings, 
  Camera, CheckCircle2, ArrowRight, ShieldCheck, HeartPulse, 
  Sparkles, Award, Clock, ChevronRight, Activity 
} from 'lucide-react';

export function CustomerProfilePanel({
  isOpen,
  onClose,
  userProfile = { name: 'Ahmed', category: 'Pet Owner' },
  activePet = {},
  onNavigate,
  onOpenEditProfile
}) {
  const panelRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const petName = activePet?.name || 'Buddy';
  const petBreed = activePet?.breed || 'Golden Retriever';
  const petAge = activePet?.age || '3 Years';
  const wellnessScore = activePet?.wellnessScore || 94;
  const userAvatar = userProfile?.avatar || activePet?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';

  const handleAction = (sectionId) => {
    onClose();
    if (onNavigate) {
      onNavigate(sectionId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200"
        aria-hidden="true"
      />

      {/* Side Profile Panel */}
      <aside 
        ref={panelRef}
        className="relative z-50 w-full sm:w-[420px] max-w-full h-full bg-white text-[#171717] border-l border-[#E9DDE2] shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideInRight"
        role="dialog"
        aria-label="Customer Profile Panel"
      >
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* 1. Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E9DDE2]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E85D8C] animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E85D8C]">
                Guardian Account
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#777777] hover:text-[#171717] hover:bg-[#FFF5F8] transition-colors focus:outline-none"
              aria-label="Close Profile Panel"
            >
              <X className="w-5 h-5 text-[#E85D8C]" />
            </button>
          </div>

          {/* 2. Customer Hero Card */}
          <div className="p-5 rounded-3xl bg-[#FFF5F8] border border-[#E9DDE2] space-y-4">
            <div className="flex items-start gap-4">
              {/* Large Avatar with Quick Photo Change Overlay */}
              <div 
                onClick={() => {
                  if (onOpenEditProfile) {
                    onClose();
                    onOpenEditProfile();
                  }
                }}
                className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#E85D8C] shadow-lg group cursor-pointer shrink-0 bg-white"
                title="Click to Change Photo / Edit Profile"
                role="button"
                tabIndex={0}
              >
                <img
                  src={userAvatar}
                  alt={userProfile?.name || 'Customer Avatar'}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[9px] font-mono font-bold">
                  <Camera className="w-4 h-4 mb-0.5" />
                  <span>CHANGE</span>
                </div>
              </div>

              {/* Name & Role */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#171717] truncate">
                    {userProfile?.name || 'Ahmed'}
                  </h3>
                </div>

                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-white text-[#E85D8C] mt-1 border border-[#E9DDE2]">
                  {userProfile?.category || 'Pet Owner'}
                </span>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (onOpenEditProfile) {
                        onClose();
                        onOpenEditProfile();
                      }
                    }}
                    className="text-xs font-bold text-[#E85D8C] hover:text-[#C83E70] hover:underline flex items-center gap-1"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Edit Profile &amp; Photo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Active Companion Health & Wellness Card */}
          <div className="p-5 rounded-3xl bg-white border border-[#E9DDE2] shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-[#777777] tracking-wider">
                ACTIVE COMPANION
              </span>
              <span className="text-xs font-bold text-[#E85D8C] flex items-center gap-1 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                WELLNESS {wellnessScore}%
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFF5F8] border border-[#E9DDE2] text-[#171717] shrink-0 shadow-sm">
                {activePet?.avatar ? (
                  <img src={activePet.avatar} alt={petName} className="w-full h-full object-cover" />
                ) : (
                  <span className="w-full h-full flex items-center justify-center text-lg">🐾</span>
                )}
              </div>

              <div>
                <h4 className="font-extrabold text-base text-[#171717] leading-tight">
                  {petName}
                </h4>
                <p className="text-xs text-[#555555]">
                  {petBreed} • {petAge}
                </p>
              </div>
            </div>

            {/* Wellness Progress Bar */}
            <div className="space-y-1 pt-1">
              <div className="w-full bg-[#FFF5F8] h-2 rounded-full overflow-hidden border border-[#E9DDE2]/60">
                <div 
                  className="bg-[#E85D8C] h-full rounded-full transition-all duration-500"
                  style={{ width: `${wellnessScore}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-[#777777]">
                <span>Preventive Vitality</span>
                <span className="text-[#E85D8C] font-bold">Optimal Condition</span>
              </div>
            </div>
          </div>

          {/* 4. Upcoming Care & Clinical Routine */}
          <div className="p-5 rounded-3xl bg-[#FFF5F8] border border-[#E9DDE2] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-[#777777] tracking-wider">
                UPCOMING SCHEDULE
              </span>
              <Calendar className="w-3.5 h-3.5 text-[#E85D8C]" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-2xl bg-white border border-[#E9DDE2] flex items-center justify-between shadow-sm">
                <div>
                  <div className="font-bold text-[#171717]">Annual DHPP Booster</div>
                  <div className="text-[11px] text-[#555555] font-mono">12 Sep 2026 • Dr. Sarah Jenkins</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-800 border border-amber-200">
                  Confirmed
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E9DDE2] flex items-center justify-between shadow-sm">
                <div>
                  <div className="font-bold text-[#171717]">Hydro-Grooming Session</div>
                  <div className="text-[11px] text-[#555555] font-mono">Tomorrow 10:30 AM</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FDE3EC] text-[#C83E70] border border-[#E9DDE2]">
                  Scheduled
                </span>
              </div>
            </div>
          </div>

          {/* 5. Quick Hub Shortcuts */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-[#777777] tracking-wider block px-1">
              CARE ECOSYSTEM SHORTCUTS
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleAction('pet-owner')}
                className="p-3 rounded-2xl bg-white border border-[#E9DDE2] hover:bg-[#FFF5F8] hover:border-[#E85D8C] text-left transition-colors flex items-center gap-2.5 shadow-sm"
              >
                <User className="w-4 h-4 text-[#E85D8C] shrink-0" />
                <span className="text-xs font-bold text-[#171717]">My Pet Hub</span>
              </button>

              <button
                onClick={() => handleAction('care-activities')}
                className="p-3 rounded-2xl bg-white border border-[#E9DDE2] hover:bg-[#FFF5F8] hover:border-[#E85D8C] text-left transition-colors flex items-center gap-2.5 shadow-sm"
              >
                <Activity className="w-4 h-4 text-[#E85D8C] shrink-0" />
                <span className="text-xs font-bold text-[#171717]">Activities</span>
              </button>

              <button
                onClick={() => handleAction('veterinary')}
                className="p-3 rounded-2xl bg-white border border-[#E9DDE2] hover:bg-[#FFF5F8] hover:border-[#E85D8C] text-left transition-colors flex items-center gap-2.5 shadow-sm"
              >
                <Stethoscope className="w-4 h-4 text-[#E85D8C] shrink-0" />
                <span className="text-xs font-bold text-[#171717]">Veterinarians</span>
              </button>

              <button
                onClick={() => handleAction('products')}
                className="p-3 rounded-2xl bg-white border border-[#E9DDE2] hover:bg-[#FFF5F8] hover:border-[#E85D8C] text-left transition-colors flex items-center gap-2.5 shadow-sm"
              >
                <HeartPulse className="w-4 h-4 text-[#E85D8C] shrink-0" />
                <span className="text-xs font-bold text-[#171717]">Marketplace</span>
              </button>
            </div>
          </div>
        </div>

        {/* 6. Panel Bottom CTA */}
        <div className="p-6 sm:p-8 bg-[#FFF5F8] border-t border-[#E9DDE2] space-y-2.5">
          <button
            onClick={() => handleAction('pet-owner')}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#E85D8C] hover:bg-[#C83E70] text-white font-bold text-xs flex items-center justify-between shadow-md transition-all active:scale-[0.99]"
          >
            <span>Open Guardian Command Center</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}
