import React, { useState } from 'react';
import { Sparkles, RefreshCw, Lightbulb, CheckCircle2, ChevronRight } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

export function PetFactsWidget({ facts = [] }) {
  const [factIndex, setFactIndex] = useState(0);

  const currentFact = facts[factIndex] || facts[0] || {
    title: "The Healing Frequency of Purring",
    category: "Cats",
    fact: "Cats purr at a precise vibrational frequency between 25 and 150 Hertz, which stimulates bone density regeneration and pain relief.",
    takeaway: "Purring lowers both human and feline stress."
  };

  const handleNextFact = () => {
    setFactIndex(prev => (prev + 1) % (facts.length || 1));
  };

  return (
    <section className="py-14 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <TiltCard maxTilt={5} scale={1.01}>
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 font-mono">
                  Did You Know? • {currentFact.category}
                </span>
              </div>

              <button
                onClick={handleNextFact}
                className="px-3.5 py-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5 transition-colors"
                title="Next Fact"
              >
                <span>Next Trivia</span>
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white">
              {currentFact.title}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
              {currentFact.fact}
            </p>

            <div className="mt-4 p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300">
              <strong className="text-zinc-950 dark:text-white font-mono uppercase text-[10px] block mb-0.5">Clinical Takeaway:</strong>
              <span>{currentFact.takeaway}</span>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
