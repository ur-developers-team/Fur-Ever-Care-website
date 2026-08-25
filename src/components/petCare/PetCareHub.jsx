import React, { useState } from 'react';
import { 
  HeartPulse, Utensils, Scissors, ShieldAlert, GraduationCap, 
  ChevronDown, ChevronUp, Play, CheckCircle, Info, Sparkles, BookOpen, Clock, AlertTriangle 
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';

export function PetCareHub({ careTips = {} }) {
  const [activeTab, setActiveTab] = useState('feeding'); // feeding, grooming, health, training
  const [expandedFeedId, setExpandedFeedId] = useState('feed-puppy');
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [checkedTrainSteps, setCheckedTrainSteps] = useState({});

  const feedingGuides = careTips.feeding || [];
  const groomingGuides = careTips.grooming || [];
  const healthTips = careTips.health || [];
  const trainingGuides = careTips.training || [];

  const toggleTrainCheck = (guideId, stepIdx) => {
    const key = `${guideId}-${stepIdx}`;
    setCheckedTrainSteps(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const tabs = [
    { id: 'feeding', label: 'Feeding Guide', icon: Utensils, badge: 'Clinical Diet' },
    { id: 'grooming', label: 'Grooming & Hygiene', icon: Scissors, badge: 'Pro Care' },
    { id: 'health', label: 'Health & Prevention', icon: HeartPulse, badge: 'Vitality' },
    { id: 'training', label: 'Behaviour & Training', icon: GraduationCap, badge: 'Positive Academy' },
  ];

  return (
    <section id="pet-care" className="py-20 bg-theme-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Master Veterinary Knowledge Hub</span>
          </div>
          <h2 className="text-heading-section text-zinc-950 dark:text-white">
            Comprehensive Pet Care Hub
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 mt-3">
            Peer-reviewed nutritional guides, clinical grooming protocols, disease prevention strategies, and humane training psychology.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2.5 shadow-sm ${
                  isActive
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 scale-105 shadow-md'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Content */}

        {/* 1. FEEDING GUIDE */}
        {activeTab === 'feeding' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {feedingGuides.map((guide) => {
                const isExpanded = expandedFeedId === guide.id;
                return (
                  <div
                    key={guide.id}
                    className={`rounded-3xl border transition-all duration-300 p-6 sm:p-8 bg-white dark:bg-zinc-900 ${
                      isExpanded
                        ? 'border-zinc-950 dark:border-white shadow-xl'
                        : 'border-zinc-200 dark:border-zinc-800 shadow-md hover:border-zinc-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="px-3 py-1 rounded-full text-[10px] uppercase font-mono font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">
                          {guide.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 dark:text-white mt-2">
                          {guide.stage}
                        </h3>
                      </div>
                      <button
                        onClick={() => setExpandedFeedId(isExpanded ? null : guide.id)}
                        className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                        aria-label="Toggle details"
                      >
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
                      {guide.overview}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                        <div className="font-bold text-zinc-400 uppercase text-[10px]">Frequency</div>
                        <div className="font-bold text-zinc-900 dark:text-white mt-0.5">{guide.mealsPerDay}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
                        <div className="font-bold text-zinc-400 uppercase text-[10px]">Daily Portion</div>
                        <div className="font-bold text-zinc-900 dark:text-white mt-0.5">{guide.portionGuide}</div>
                      </div>
                    </div>

                    {/* Expandable Deep Dive */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800 space-y-4 animate-fadeIn">
                        <div>
                          <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-2">
                            Key Micronutrients
                          </h4>
                          <ul className="space-y-1.5">
                            {guide.keyNutrients?.map((n, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-white mt-1.5 shrink-0" />
                                <span>{n}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 text-xs">
                          <span className="font-bold text-zinc-900 dark:text-white">Clinical Pro Tip: </span>
                          <span className="text-zinc-600 dark:text-zinc-300">{guide.proTips}</span>
                        </div>

                        {guide.warning && (
                          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs flex items-start gap-2.5 text-amber-900 dark:text-amber-200">
                            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                            <span>{guide.warning}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. GROOMING GUIDE */}
        {activeTab === 'grooming' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {groomingGuides.map((item) => (
              <TiltCard key={item.id} maxTilt={6} scale={1.02}>
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg flex flex-col h-full group">
                  {/* Video / Media Placeholder Thumbnail */}
                  <div className="relative h-44 w-full overflow-hidden bg-zinc-950">
                    <img
                      src={item.videoPlaceholder?.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <button
                        onClick={() => setActiveVideoModal(item)}
                        className="w-12 h-12 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group-hover:bg-white"
                        title="Play Demonstration Guide"
                      >
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </button>
                    </div>
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white backdrop-blur-sm">
                      {item.videoPlaceholder?.duration || '4:15'}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-zinc-400 font-mono mb-1">
                        Frequency: {item.frequency}
                      </div>
                      <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                        {item.title}
                      </h3>
                      <ol className="mt-3 space-y-1.5">
                        {item.steps?.slice(0, 2).map((s, i) => (
                          <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
                            <span className="font-bold text-zinc-400">{i + 1}.</span>
                            <span className="line-clamp-2">{s}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <button
                      onClick={() => setActiveVideoModal(item)}
                      className="mt-5 w-full py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-white transition-colors"
                    >
                      View Protocol &amp; Equipment
                    </button>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        )}

        {/* 3. HEALTH TIPS */}
        {activeTab === 'health' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {healthTips.map((tip) => (
              <div
                key={tip.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-lg space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-zinc-950 dark:text-white">
                    {tip.category}
                  </h3>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    Clinical Priority
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  {tip.importance}
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tip.summary}
                </p>

                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase text-zinc-400 tracking-wider mb-2">
                    Actionable Preventative Steps:
                  </h4>
                  <div className="space-y-2">
                    {tip.keyActions?.map((action, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-zinc-950 dark:text-white shrink-0 mt-0.5" />
                        <span>{action}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. TRAINING TIPS */}
        {activeTab === 'training' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trainingGuides.map((guide) => (
              <div
                key={guide.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {guide.category}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.timeToMaster}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-zinc-950 dark:text-white mt-3">
                    {guide.title}
                  </h3>

                  <div className="mt-5 space-y-2.5">
                    <h4 className="text-xs font-bold uppercase text-zinc-400">Step-by-Step Training Protocol:</h4>
                    {guide.method?.map((step, idx) => {
                      const isChecked = checkedTrainSteps[`${guide.id}-${idx}`];
                      return (
                        <div
                          key={idx}
                          onClick={() => toggleTrainCheck(guide.id, idx)}
                          className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-3 select-none ${
                            isChecked
                              ? 'bg-zinc-100 dark:bg-zinc-800/80 border-zinc-400 dark:border-zinc-600 line-through text-zinc-400'
                              : 'bg-zinc-50 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                            isChecked
                              ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 border-zinc-950 dark:border-white'
                              : 'border-zinc-400 dark:border-zinc-600'
                          }`}>
                            {isChecked && <CheckCircle className="w-3 h-3" />}
                          </div>
                          <span>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-400 flex items-center justify-between">
                  <span>Interactive Practice Checklist</span>
                  <span className="font-mono">FurEver Academy Certified</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Video & Media Demo Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setActiveVideoModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              ✕
            </button>

            <div className="aspect-video w-full rounded-2xl bg-zinc-900 flex flex-col items-center justify-center relative overflow-hidden mb-6">
              <img
                src={activeVideoModal.videoPlaceholder?.thumbnail}
                alt="Video Placeholder"
                className="w-full h-full object-cover grayscale opacity-40"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                <div className="w-14 h-14 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-xl mb-3">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
                <h4 className="text-lg font-bold">{activeVideoModal.videoPlaceholder?.title}</h4>
                <p className="text-xs text-zinc-300 mt-1">Simulated Clinical Masterclass Demonstration</p>
              </div>
            </div>

            <h3 className="text-2xl font-extrabold">{activeVideoModal.title}</h3>
            <p className="text-xs text-zinc-500 font-mono mt-1">Recommended Interval: {activeVideoModal.frequency}</p>

            <div className="mt-5 space-y-4 text-xs">
              <div>
                <h5 className="font-bold uppercase text-zinc-400 mb-2">Detailed Steps</h5>
                <ul className="space-y-1.5">
                  {activeVideoModal.steps?.map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-zinc-600 dark:text-zinc-300">
                      <span className="font-bold text-zinc-900 dark:text-white">{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="font-bold uppercase text-zinc-400 mb-2">Recommended Equipment</h5>
                <div className="flex flex-wrap gap-2">
                  {activeVideoModal.toolsNeeded?.map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
