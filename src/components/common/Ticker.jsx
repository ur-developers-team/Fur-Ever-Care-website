import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Users, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { useGeolocation } from '../../hooks/useGeolocation';

export function Ticker() {
  const { locationText, currentTime } = useGeolocation();
  const [visitorCount, setVisitorCount] = useState(() => {
    const saved = sessionStorage.getItem('furever_sim_visitors');
    return saved ? parseInt(saved, 10) : 142854;
  });

  // Slowly and realistically increment simulated visitor counter
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount(prev => {
        const next = prev + (Math.random() > 0.4 ? 1 : 0);
        sessionStorage.setItem('furever_sim_visitors', next.toString());
        return next;
      });
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const tickerItems = [
    {
      icon: <Clock className="w-3.5 h-3.5" />,
      text: currentTime || 'Live System Synchronized',
      highlight: true
    },
    {
      icon: <MapPin className="w-3.5 h-3.5" />,
      text: locationText,
      highlight: false
    },
    {
      icon: <Users className="w-3.5 h-3.5" />,
      text: `${visitorCount.toLocaleString()} Guardians Active Today`,
      highlight: true
    },
    {
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      text: 'AAHA Tier-1 Verified Hospital Accreditation 2026',
      highlight: false
    },
    {
      icon: <Heart className="w-3.5 h-3.5" />,
      text: 'Reminder: Autumn Shelter Adoption Drive Saturday 10 AM',
      highlight: false
    },
    {
      icon: <Sparkles className="w-3.5 h-3.5" />,
      text: '24/7 Emergency Dispatch is Online & On-Duty',
      highlight: true
    }
  ];

  return (
    <div className="w-full bg-zinc-950 text-zinc-300 dark:bg-black dark:text-zinc-400 border-b border-zinc-800 text-xs py-2 px-4 overflow-hidden select-none z-30 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Live Badge */}
        <div className="flex items-center gap-2 shrink-0 border-r border-zinc-800 pr-3 hidden sm:flex">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-mono uppercase text-[10px] tracking-widest text-emerald-400 font-bold">LIVE TELEMETRY</span>
        </div>

        {/* Scrolling or Flex Items */}
        <div className="flex-1 overflow-hidden relative">
          <div className="flex items-center gap-8 animate-ticker whitespace-nowrap">
            {tickerItems.concat(tickerItems).map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-zinc-300 dark:text-zinc-400">
                <span className="text-zinc-400 dark:text-zinc-500">{item.icon}</span>
                <span className={`text-xs ${item.highlight ? 'font-semibold text-white dark:text-zinc-100' : 'font-normal'}`}>
                  {item.text}
                </span>
                <span className="text-zinc-700 mx-2">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Time Stamp (fixed) */}
        <div className="hidden lg:flex items-center gap-2 shrink-0 border-l border-zinc-800 pl-3 font-mono text-[11px] text-zinc-400">
          <Clock className="w-3 h-3 text-zinc-500" />
          <span>{currentTime.split('•')[1] || currentTime}</span>
        </div>
      </div>
    </div>
  );
}
