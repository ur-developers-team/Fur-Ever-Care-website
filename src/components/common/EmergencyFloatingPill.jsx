import React, { useState } from 'react';
import { AlertTriangle, PhoneCall, X, ShieldAlert, HeartPulse, ChevronRight } from 'lucide-react';
import { useToast } from './Toast';

export function EmergencyFloatingPill({ emergencyData = {}, onNavigate }) {
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const hotlines = emergencyData.hotlines || [];
  const primaryHotline = hotlines[0] || { name: 'ASPCA Animal Poison Control', number: '+1 (888) 426-4435' };

  const handleDial = (number, name) => {
    showToast(`Speed-dialing ${name} (${number})...`, 'info');
  };

  return (
    <>
      {/* Floating Trigger Pill */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs tracking-wider uppercase shadow-2xl transition-all duration-300 hover:scale-105 group border border-red-400/40"
          aria-label="24/7 Emergency Quick Access"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
          <AlertTriangle className="w-4 h-4" />
          <span className="hidden sm:inline">24/7 Emergency Help</span>
        </button>
      </div>

      {/* Emergency Drawer / Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-red-500/60 shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-mono text-xs font-bold uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              <span>Instant Trauma &amp; Toxicology Dispatch</span>
            </div>

            <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
              Critical Emergency Contacts
            </h3>
            <p className="text-xs text-zinc-500 mt-1">
              Direct access lines staffed 24/7/365 by board-certified clinicians and toxicologists.
            </p>

            <div className="mt-6 space-y-3">
              {hotlines.map((h) => (
                <div
                  key={h.id}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3"
                >
                  <div>
                    <h4 className="text-sm font-bold text-zinc-950 dark:text-white">{h.name}</h4>
                    <span className="text-xs font-mono text-zinc-500 font-semibold">{h.number}</span>
                  </div>
                  <button
                    onClick={() => handleDial(h.number, h.name)}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-md"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <button
                onClick={() => {
                  setIsOpen(false);
                  if (onNavigate) onNavigate('emergency');
                }}
                className="w-full py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-white transition-colors flex items-center justify-center gap-2"
              >
                <HeartPulse className="w-4 h-4 text-red-500" />
                <span>Open Full Emergency Hub (CPR, Triage, Toxins)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
