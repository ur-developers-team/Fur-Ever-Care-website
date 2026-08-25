import React, { useState } from 'react';
import { 
  AlertTriangle, PhoneCall, ShieldAlert, HeartPulse, Search, 
  MapPin, Clock, ArrowUpRight, Flame, ChevronRight, Activity, Zap 
} from 'lucide-react';
import { useToast } from '../common/Toast';

export function EmergencyHub({ emergencyData = {} }) {
  const { showToast } = useToast();
  const [toxinSearch, setToxinSearch] = useState('');
  const [activeProtocolId, setActiveProtocolId] = useState('aid-cpr');

  const hotlines = emergencyData.hotlines || [];
  const clinics = emergencyData.clinics || [];
  const protocols = emergencyData.firstAidProtocols || [];
  const commonToxins = emergencyData.commonToxins || [];

  const filteredToxins = commonToxins.filter(t => 
    t.name.toLowerCase().includes(toxinSearch.toLowerCase()) ||
    t.substance.toLowerCase().includes(toxinSearch.toLowerCase())
  );

  const activeProtocol = protocols.find(p => p.id === activeProtocolId) || protocols[0];

  const handleCallHotline = (number, name) => {
    showToast(`Initiating emergency speed-dial to ${name} (${number})...`, 'info');
  };

  return (
    <section id="emergency" className="py-20 bg-theme-bg relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 dark:bg-red-500/10 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-300 mb-3">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
            <span>24/7 Critical Emergency &amp; Poison Response</span>
          </div>
          <h2 className="text-heading-section text-zinc-950 dark:text-white">
            Emergency &amp; Veterinary Triage
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-3">
            Instant 24-hour hotlines, verified Level-I trauma hospital dispatch, step-by-step first aid guides, and toxicology reference.
          </p>
        </div>

        {/* 24/7 Primary Hotline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {hotlines.map((hotline) => (
            <div
              key={hotline.id}
              className={`rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                hotline.isPrimary
                  ? 'border-red-500/80 dark:border-red-600 bg-red-950/5 dark:bg-red-950/20 shadow-xl'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                    hotline.isPrimary
                      ? 'bg-red-600 text-white'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}>
                    {hotline.badge}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">
                    {hotline.availability}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                  {hotline.name}
                </h3>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  {hotline.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800">
                <button
                  onClick={() => handleCallHotline(hotline.number, hotline.name)}
                  className={`w-full py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 transition-transform hover:scale-102 shadow-lg ${
                    hotline.isPrimary
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                  }`}
                >
                  <PhoneCall className="w-4 h-4 animate-bounce" />
                  <span>Call {hotline.number}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Two Column Layout: First Aid Triage Protocols + Searchable Poison/Toxin Checker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* Left Column: First Aid Protocols (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">
                  Clinical Action Plans
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                  First Aid &amp; Life Support Protocols
                </h3>
              </div>
            </div>

            {/* Protocol Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
              {protocols.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActiveProtocolId(p.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeProtocolId === p.id
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {p.title.split('(')[0]}
                </button>
              ))}
            </div>

            {/* Active Protocol Display */}
            {activeProtocol && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-800">
                  <h4 className="text-base font-bold text-zinc-950 dark:text-white">
                    {activeProtocol.title}
                  </h4>
                  <span className="px-2.5 py-1 rounded text-[10px] uppercase font-bold bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300">
                    {activeProtocol.urgency}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {activeProtocol.steps?.map((step, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 text-xs flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold flex items-center justify-center shrink-0 text-[10px]">
                        {idx + 1}
                      </span>
                      <span className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Searchable Poison & Toxin Directory (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-500 font-mono">
                    Instant Toxicology Index
                  </span>
                  <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                    Common Household Toxins
                  </h3>
                </div>
              </div>

              {/* Toxin Search Input */}
              <div className="relative mb-4">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Check toxin (e.g. Chocolate, Xylitol, Lily)..."
                  value={toxinSearch}
                  onChange={(e) => setToxinSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium focus:outline-none"
                />
              </div>

              {/* Toxin List */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {filteredToxins.map((toxin, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-xs font-bold text-zinc-900 dark:text-white">
                        {toxin.name}
                      </h5>
                      <span className="px-2 py-0.5 rounded text-[9px] uppercase font-bold bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 shrink-0">
                        {toxin.toxicity.split('(')[0]}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-mono">
                      Substance: {toxin.substance}
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300">
                      <strong className="text-zinc-900 dark:text-white">Action: </strong>{toxin.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-400 flex items-center justify-between">
              <span>ASPCA Animal Poison Control Database</span>
              <span className="font-mono">2026 Reference</span>
            </div>
          </div>
        </div>

        {/* 24/7 Verified Emergency Clinics Directory */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl">
          <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mb-6">
            Verified Level-I Emergency Trauma Hospitals
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {clinics.map((clinic) => (
              <div
                key={clinic.id}
                className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {clinic.openStatus}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">
                      {clinic.distance}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-zinc-950 dark:text-white">
                    {clinic.name}
                  </h4>

                  <p className="text-xs text-zinc-500 mt-1 flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{clinic.address}</span>
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {clinic.facilities?.map((f, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-zinc-200/60 dark:border-zinc-700">
                  <button
                    onClick={() => handleCallHotline(clinic.phone, clinic.name)}
                    className="w-full py-2 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold hover:scale-102 transition-transform"
                  >
                    Direct Hospital Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
