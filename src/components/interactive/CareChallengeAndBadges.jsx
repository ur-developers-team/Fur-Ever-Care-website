import React, { useState } from 'react';
import { 
  Award, CheckCircle2, Circle, Trophy, Star, Sparkles, 
  Heart, Scissors, GraduationCap, Zap, ShieldCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function CareChallengeAndBadges({ challenges = [], achievements = [] }) {
  const { showToast } = useToast();
  const [completedDays, setCompletedDays] = useState({ 1: true, 2: true });

  const toggleDay = (dayNum, title) => {
    setCompletedDays(prev => {
      const nextState = !prev[dayNum];
      if (nextState) {
        showToast(`Day ${dayNum}: "${title}" completed!`, 'success');
        
        // If completed all 7 days
        const totalDone = Object.keys(prev).filter(k => prev[k]).length + 1;
        if (totalDone === 7) {
          try {
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#000000', '#ffffff', '#fbbf24', '#a1a1aa']
            });
          } catch (e) {}
          showToast('🎉 Extraordinary! You unlocked the "7-Day Companion" Trophy!', 'success', 5000);
        }
      }
      return { ...prev, [dayNum]: nextState };
    });
  };

  const completedCount = Object.keys(completedDays).filter(k => completedDays[k]).length;
  const progressPercent = Math.round((completedCount / (challenges.length || 7)) * 100);

  const iconMap = {
    Heart,
    Award,
    Scissors,
    GraduationCap,
    Zap,
    ShieldCheck
  };

  return (
    <section id="challenges-badges" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* 1. 7-DAY PET CARE CHALLENGE */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2 font-mono">
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span>7-Day Bonding Journey</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                7-Day Pet Care Challenge
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Seven simple daily actions to elevate your companion’s health, joy, and sensory enrichment.
              </p>
            </div>

            {/* Progress Meter Header */}
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 min-w-[220px]">
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className="font-bold text-zinc-900 dark:text-white">Challenge Progress</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{completedCount} / {challenges.length || 7} Days</span>
              </div>
              <div className="w-full bg-zinc-200 dark:bg-zinc-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-zinc-950 dark:bg-white h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="text-[10px] text-zinc-400 font-mono mt-1 text-right">
                {progressPercent}% Complete
              </div>
            </div>
          </div>

          {/* 7 Days List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {challenges.map((c) => {
              const isDone = completedDays[c.day];
              return (
                <div
                  key={c.day}
                  onClick={() => toggleDay(c.day, c.title)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between h-48 ${
                    isDone
                      ? 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20 shadow-sm'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-zinc-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                        Day {c.day} • {c.category}
                      </span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-zinc-300 dark:border-zinc-700'
                      }`}>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>

                    <h4 className={`text-sm font-bold mt-1 ${isDone ? 'text-emerald-900 dark:text-emerald-300 line-through opacity-80' : 'text-zinc-950 dark:text-white'}`}>
                      {c.title}
                    </h4>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {c.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-800 text-[10px] text-zinc-400 truncate">
                    <strong className="text-zinc-700 dark:text-zinc-300">Benefit: </strong>{c.benefit}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. PET CARE ACHIEVEMENTS & BADGES */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono">
              Care Milestones
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 dark:text-white mt-2">
              Guardian Achievements
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Subtle honors commemorating your continuous dedication to companion well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach) => {
              const Icon = iconMap[ach.icon] || Award;
              const isUnlocked = ach.unlockedByDefault || completedCount >= 7;

              return (
                <TiltCard key={ach.id} maxTilt={5} scale={1.02}>
                  <div className={`p-6 rounded-3xl border transition-all flex items-start gap-4 h-full ${
                    isUnlocked
                      ? 'border-zinc-900 dark:border-zinc-200 bg-white dark:bg-zinc-900 shadow-lg'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 opacity-50'
                  }`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      isUnlocked
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-md'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-zinc-400">
                          {ach.rarity}
                        </span>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                          isUnlocked
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                            : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'
                        }`}>
                          {isUnlocked ? 'Unlocked' : 'In Progress'}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-zinc-950 dark:text-white mt-1 truncate">
                        {ach.title}
                      </h4>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
