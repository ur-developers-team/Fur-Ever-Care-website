import React, { useState } from 'react';
import { Heart, Sparkles, Shield, ArrowUp, X } from 'lucide-react';

export function Footer({ onNavigate }) {
  const [legalModal, setLegalModal] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLegal = (title, content) => {
    setLegalModal({ title, content });
  };

  return (
    <footer className="w-full bg-zinc-950 text-white border-t border-zinc-800 pt-16 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#E85D8C] text-white flex items-center justify-center font-bold shadow-lg">
                <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none">
                  <path d="M50 34 C42 22, 24 24, 24 38 C24 50, 36 60, 50 72 C64 60, 76 50, 76 38 C76 24, 58 22, 50 34 Z" 
                        stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M50 48 C46 44, 40 48, 41 53 C42 57, 50 63, 50 63 C50 63, 58 57, 59 53 C60 48, 54 44, 50 48 Z" 
                        fill="currentColor" />
                  <circle cx="36" cy="40" r="4" fill="currentColor" />
                  <circle cx="45" cy="34" r="4.5" fill="currentColor" />
                  <circle cx="55" cy="34" r="4.5" fill="currentColor" />
                  <circle cx="64" cy="40" r="4" fill="currentColor" />
                </svg>
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                FurEver Care
              </span>
            </div>

            <p className="text-sm font-serif italic text-[#E85D8C] max-w-sm">
              "They Deserve Forever Love."
            </p>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              An all-in-one digital ecosystem unifying preventive pet parenting, certified veterinary medicine, and ethical shelter adoption workflows.
            </p>

            {/* Small Animated Paw Heart Detail */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-400 font-mono">
              <Heart className="w-3.5 h-3.5 text-[#E85D8C] fill-current animate-pulse" />
              <span>Zero-Database Pure Client-Side Architecture</span>
            </div>
          </div>

          {/* Col 3: Ecosystem Modules */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 font-mono">
              Care Ecosystem
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-300">
              <li>
                <button onClick={() => onNavigate('pet-owner')} className="hover:text-white transition-colors">
                  Pet Guardian Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pet-care')} className="hover:text-white transition-colors">
                  Feeding &amp; Grooming Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors">
                  Veterinary Marketplace
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('veterinary')} className="hover:text-white transition-colors">
                  Consultation Scheduler
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('adoption')} className="hover:text-white transition-colors">
                  Sanctuary Matchmaking
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 font-mono">
              Navigation &amp; Help
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-300">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Our Alliance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('emergency')} className="text-red-400 hover:text-red-300 transition-colors font-semibold">
                  24/7 Poison &amp; Emergency Hub
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Hospital Concierge
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('feedback')} className="hover:text-white transition-colors">
                  Submit Feedback
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Accreditations & Standards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4 font-mono">
              Clinical Accreditations
            </h4>
            <div className="space-y-2 text-xs text-zinc-400">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="text-[11px] font-bold text-white">AAHA Tier-1 Gold</div>
                <div className="text-[10px] text-zinc-400">Hospital Standards Verified</div>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="text-[11px] font-bold text-white">Fear-Free Elite</div>
                <div className="text-[10px] text-zinc-400">Certified Practice Protocol</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            © {new Date().getFullYear()} FurEver Care Alliance. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => openLegal('Privacy Policy', 'FurEver Care operates strictly on local in-browser persistence. No user biometric, clinical, or contact information is transmitted to external tracking servers.')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => openLegal('Terms of Service', 'FurEver Care provides educational veterinary guidance and triage telemetry. For active life-threatening emergencies, consult your physical nearest emergency facility.')}
              className="hover:text-white transition-colors"
            >
              Terms of Care
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-white hover:underline font-mono"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Legal Popup Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-zinc-900 text-white rounded-3xl border border-zinc-800 p-6 shadow-2xl">
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold mb-2">{legalModal.title}</h3>
            <p className="text-xs text-zinc-300 leading-relaxed">{legalModal.content}</p>
            <div className="mt-6 pt-4 border-t border-zinc-800 text-right">
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl bg-white text-zinc-950 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
