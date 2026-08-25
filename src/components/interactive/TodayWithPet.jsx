import React, { useState } from 'react';
import { 
  Utensils, Scissors, Gamepad2, GraduationCap, HeartPulse, 
  Sparkles, CheckCircle2, Circle, Clock, ChevronRight, Activity, 
  Brain, Heart, Moon, Droplets, Compass, Sun, Zap 
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function TodayWithPet({ activitiesData = {} }) {
  const { showToast } = useToast();
  const [completedActivities, setCompletedActivities] = useState({});
  const [completedTimeline, setCompletedTimeline] = useState({});
  const [selectedActivityModal, setSelectedActivityModal] = useState(null);
  const [selectedNeedId, setSelectedNeedId] = useState('need-mental');

  const todayActivities = activitiesData.todayActivities || [];
  const dailyTimeline = activitiesData.dailyTimeline || [];
  const needsCategories = activitiesData.needsCategories || [];

  const toggleActivityComplete = (id, title) => {
    setCompletedActivities(prev => {
      const nextState = !prev[id];
      if (nextState) {
        showToast(`"${title}" marked completed for today!`, 'success');
      }
      return { ...prev, [id]: nextState };
    });
  };

  const toggleTimelineStep = (id, title) => {
    setCompletedTimeline(prev => {
      const nextState = !prev[id];
      if (nextState) {
        showToast(`Routine step "${title}" completed!`, 'info');
      }
      return { ...prev, [id]: nextState };
    });
  };

  const currentNeed = needsCategories.find(n => n.id === selectedNeedId) || needsCategories[0];

  const iconMap = {
    Utensils,
    Scissors,
    Gamepad2,
    GraduationCap,
    HeartPulse,
    Sparkles,
    Activity,
    Brain,
    Heart,
    Moon,
    Droplets,
    Compass,
    Sun,
    Zap
  };

  return (
    <section id="today-pet" className="py-20 bg-theme-bg border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* 1. TODAY WITH YOUR PET: Interactive Activity Cards */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3 font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Daily Interactive Engagement</span>
            </div>
            <h2 className="text-heading-section text-zinc-950 dark:text-white">
              Today With Your Pet
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 mt-2">
              Choose an intentional bonding activity today. Each guided micro-session strengthens well-being and reciprocal trust.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {todayActivities.map((act) => {
              const Icon = iconMap[act.icon] || Sparkles;
              const isDone = completedActivities[act.id];

              return (
                <TiltCard key={act.id} maxTilt={6} scale={1.02}>
                  <div
                    className={`rounded-3xl border p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between h-full bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl ${
                      isDone 
                        ? 'border-emerald-500/80 dark:border-emerald-500/60 bg-emerald-50/10' 
                        : 'border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                          {act.type} • {act.duration}
                        </span>
                        {isDone && (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                            Completed
                          </span>
                        )}
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-white shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-[11px] font-mono text-zinc-400 italic">
                            "{act.tagline}"
                          </div>
                          <h3 className="text-lg font-bold text-zinc-950 dark:text-white mt-0.5">
                            {act.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-4 leading-relaxed">
                        {act.guide}
                      </p>

                      <div className="mt-4 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 text-[11px] text-zinc-600 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800">
                        <strong className="text-zinc-900 dark:text-white">Pro Tip: </strong>{act.tip}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                      <button
                        onClick={() => toggleActivityComplete(act.id, act.title)}
                        className={`w-full py-2.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                          isDone
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                            : 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:scale-102 shadow-md'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                        <span>{isDone ? 'Completed Today' : 'Mark Complete'}</span>
                      </button>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>

        {/* 2. DAILY CARE ROUTINE & VISUAL TIMELINE */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono mb-1">
                24-Hour Rhythm
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                Daily Care Routine &amp; Timeline
              </h3>
            </div>
            <div className="text-xs text-zinc-500 font-mono">
              Click any step to check off your progress today
            </div>
          </div>

          {/* Timeline Steps Grid / Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dailyTimeline.map((step, idx) => {
              const isChecked = completedTimeline[step.id];
              const Icon = iconMap[step.icon] || Clock;

              return (
                <div
                  key={step.id}
                  onClick={() => toggleTimelineStep(step.id, step.title)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between h-48 ${
                    isChecked
                      ? 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20 shadow-sm'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-zinc-400'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-zinc-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {step.time}
                      </span>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isChecked
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-zinc-300 dark:border-zinc-700'
                      }`}>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <Icon className={`w-4 h-4 ${isChecked ? 'text-emerald-500' : 'text-zinc-500'}`} />
                      <h4 className={`text-sm font-bold truncate ${
                        isChecked 
                          ? 'text-emerald-900 dark:text-emerald-300 line-through opacity-80' 
                          : 'text-zinc-950 dark:text-white'
                      }`}>
                        {step.title}
                      </h4>
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-200/60 dark:border-zinc-800 text-[10px] font-mono uppercase text-zinc-400 flex justify-between">
                    <span>Step {idx + 1} of {dailyTimeline.length}</span>
                    <span className={isChecked ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}>
                      {isChecked ? 'Done' : 'Pending'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. WHAT DOES YOUR PET NEED TODAY? Dynamic Activity Selector */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
              What Does Your Pet Need Most Today?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Select a core enrichment pillar to see targeted veterinary-approved suggestions.
            </p>
          </div>

          {/* Need Category Pills */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-8">
            {needsCategories.map((need) => {
              const Icon = iconMap[need.icon] || Sparkles;
              const isSelected = selectedNeedId === need.id;
              return (
                <button
                  key={need.id}
                  onClick={() => setSelectedNeedId(need.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 shadow-sm ${
                    isSelected
                      ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 scale-105 shadow-md'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{need.title}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Need Recommended Activities Grid */}
          {currentNeed && (
            <div className="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    {currentNeed.badge}
                  </span>
                  <h4 className="text-xl font-bold text-zinc-950 dark:text-white mt-1">
                    {currentNeed.title} Recommendations
                  </h4>
                  <p className="text-xs text-zinc-500 mt-0.5">{currentNeed.desc}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {currentNeed.activities?.map((act, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-3 shadow-sm"
                  >
                    <div className="w-6 h-6 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-[11px] flex items-center justify-center shrink-0">
                      {i + 1}
                    </div>
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
