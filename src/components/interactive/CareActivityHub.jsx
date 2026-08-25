import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Brain, Scissors, GraduationCap, Droplets, Heart, 
  Play, Pause, RotateCcw, CheckCircle2, Circle, Clock, Flame, 
  Sparkles, ChevronRight, X, Award, Check 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function CareActivityHub({ hubData = {} }) {
  const { showToast } = useToast();
  const [activeCategory, setActiveCategory] = useState('hub-move');
  
  // Exercise Timer State
  const [timerSeconds, setTimerSeconds] = useState(600); // 10 mins default
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [selectedMoveActivity, setSelectedMoveActivity] = useState(null);
  const timerRef = useRef(null);

  // Grooming Steps Completed
  const [groomingDone, setGroomingDone] = useState({});

  // Hydration Checked State
  const [hydrationChecked, setHydrationChecked] = useState(false);
  const [waterDrops, setWaterDrops] = useState(3);

  // Selected Training Cue
  const [selectedCueId, setSelectedCueId] = useState('cue-sit');

  const hubCategories = hubData.hubCategories || [];
  const moveActivities = hubData.moveActivities || [];
  const brainActivities = hubData.brainActivities || [];
  const groomingSteps = hubData.groomingSteps || [];
  const trainingCues = hubData.trainingCues || [];
  const bondingIdeas = hubData.bondingIdeas || [];

  // Timer Tick
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsTimerRunning(false);
            try {
              confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
            } catch (e) {}
            showToast('🎉 Move & Play workout session completed! Well done!', 'success');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerRunning]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStartMoveActivity = (act) => {
    setSelectedMoveActivity(act);
    setTimerSeconds(act.duration || 600);
    setIsTimerRunning(true);
    showToast(`Started "${act.title}" timer!`, 'info');
  };

  const handleCompleteTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(0);
    try {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    } catch (e) {}
    showToast(`Activity "${selectedMoveActivity?.title || 'Session'}" marked complete!`, 'success');
  };

  const toggleGroomingStep = (id, step) => {
    setGroomingDone(prev => {
      const next = !prev[id];
      if (next) showToast(`Completed step: "${step}"!`, 'success');
      return { ...prev, [id]: next };
    });
  };

  const handleHydrationCheck = () => {
    setHydrationChecked(true);
    setWaterDrops(prev => prev + 1);
    try {
      confetti({ particleCount: 40, spread: 40, origin: { y: 0.7 } });
    } catch (e) {}
    showToast('💧 Water check recorded! Clean hydration logged.', 'success');
  };

  const handleCompleteTraining = (name) => {
    try {
      confetti({ particleCount: 70, spread: 50, origin: { y: 0.65 } });
    } catch (e) {}
    showToast(`Mastered 5-minute "${name}" training drill!`, 'success');
  };

  const currentCue = trainingCues.find(c => c.id === selectedCueId) || trainingCues[0];

  return (
    <section id="care-activities" className="py-20 bg-theme-bg border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3 font-mono">
            <Activity className="w-3.5 h-3.5" />
            <span>Interactive Care Experience</span>
          </div>
          <h2 className="text-heading-section text-zinc-950 dark:text-white">
            Care Activity Hub
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400 mt-2">
            Structured physical workouts, mental stimulation games, grooming guides, and bonding rituals designed for daily pet wellness.
          </p>
        </div>

        {/* Category Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {hubCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`p-4 rounded-3xl border text-left transition-all flex flex-col justify-between h-32 ${
                  isSelected
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 border-zinc-950 dark:border-white shadow-xl scale-102'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 shadow-sm'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-70">
                    {cat.tag}
                  </span>
                  <h4 className="text-xs font-bold mt-1 leading-snug">
                    {cat.title}
                  </h4>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-current/10">
                  <span>{cat.activitiesCount} Activities</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* DYNAMIC ACTIVITY PANEL */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-2xl animate-fadeIn">
          
          {/* TAB 1: MOVE & PLAY (EXERCISE WITH INTERACTIVE TIMER) */}
          {activeCategory === 'hub-move' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-100 dark:border-zinc-800">
                <div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    Cardio &amp; Muscle Conditioning
                  </span>
                  <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                    Move &amp; Play Workouts
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">Select a workout and run the interactive session timer.</p>
                </div>

                {/* Workout Stopwatch / Timer Widget */}
                <div className="p-4 rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 flex items-center gap-5 shadow-lg shrink-0">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider opacity-70">Session Timer</div>
                    <div className="text-2xl font-black font-mono tracking-widest">{formatTime(timerSeconds)}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsTimerRunning(!isTimerRunning)}
                      className="p-2.5 rounded-xl bg-white/20 dark:bg-black/10 hover:bg-white/30 text-white dark:text-zinc-950 font-bold transition-transform active:scale-95"
                      title={isTimerRunning ? "Pause" : "Start"}
                    >
                      {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>
                    <button
                      onClick={() => { setIsTimerRunning(false); setTimerSeconds(600); }}
                      className="p-2.5 rounded-xl bg-white/20 dark:bg-black/10 hover:bg-white/30 text-white dark:text-zinc-950 font-bold transition-transform active:scale-95"
                      title="Reset 10 Min"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCompleteTimer}
                      className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                    >
                      Complete
                    </button>
                  </div>
                </div>
              </div>

              {/* Move Activities Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {moveActivities.map((act) => (
                  <div
                    key={act.id}
                    className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 flex flex-col justify-between h-56 hover:border-zinc-400 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2">
                        <span>{act.difficulty}</span>
                        <span>{act.durationLabel} • {act.calories}</span>
                      </div>
                      <h4 className="text-base font-bold text-zinc-950 dark:text-white">{act.title}</h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed line-clamp-3">
                        {act.instructions}
                      </p>
                    </div>

                    <button
                      onClick={() => handleStartMoveActivity(act)}
                      className="w-full mt-3 py-2 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm hover:scale-102 transition-transform"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Start Activity</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: BRAIN TIME (MENTAL STIMULATION) */}
          {activeCategory === 'hub-brain' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  Cognitive Enrichment &amp; Scent Puzzles
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                  Brain Time Enrichment
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {brainActivities.map((act) => (
                  <div
                    key={act.id}
                    className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                        Difficulty: {act.difficulty} • {act.time}
                      </span>
                      <Brain className="w-4 h-4 text-zinc-400" />
                    </div>

                    <h4 className="text-lg font-bold text-zinc-950 dark:text-white">{act.title}</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {act.instructions}
                    </p>

                    <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-[11px] text-zinc-500">
                      <strong className="text-zinc-900 dark:text-white">Cognitive Reward: </strong>{act.reward}
                    </div>

                    <button
                      onClick={() => showToast(`Enrichment game "${act.title}" initiated!`, 'success')}
                      className="w-full py-2 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs"
                    >
                      Start Brain Game
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: GROOMING GUIDE CHECKLIST */}
          {activeCategory === 'hub-groom' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  Hygiene &amp; Coat Protocol
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                  Grooming Guide &amp; Hygiene Checklist
                </h3>
              </div>

              <div className="space-y-3">
                {groomingSteps.map((step, idx) => {
                  const isDone = groomingDone[step.id];
                  return (
                    <div
                      key={step.id}
                      onClick={() => toggleGroomingStep(step.id, step.step)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isDone
                          ? 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20'
                          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 hover:border-zinc-400'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${isDone ? 'bg-emerald-600 text-white' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}>
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className={`text-sm font-bold ${isDone ? 'line-through text-emerald-900 dark:text-emerald-300 opacity-80' : 'text-zinc-950 dark:text-white'}`}>
                            {step.step}
                          </h4>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${isDone ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-zinc-300 dark:border-zinc-700'}`}>
                        {isDone && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: 5-MIN TRAINING */}
          {activeCategory === 'hub-train' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  Marker Training &amp; Positive Cues
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                  5-Minute Command Practice
                </h3>
              </div>

              {/* Cue Selector Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {trainingCues.map((cue) => (
                  <button
                    key={cue.id}
                    onClick={() => setSelectedCueId(cue.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                      selectedCueId === cue.id
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Command: {cue.name}
                  </button>
                ))}
              </div>

              {currentCue && (
                <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-zinc-950 dark:text-white">Practice: "{currentCue.name}"</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">{currentCue.objective}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    {currentCue.steps?.map((st, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-[10px] flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-zinc-700 dark:text-zinc-300">{st}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleCompleteTraining(currentCue.name)}
                    className="w-full py-3 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-md hover:scale-102 transition-transform"
                  >
                    Complete 5-Minute Session
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: HYDRATION CHECK */}
          {activeCategory === 'hub-hydration' && (
            <div className="max-w-xl mx-auto text-center space-y-6 py-6">
              <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto shadow-lg">
                <Droplets className="w-10 h-10 animate-bounce" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                  Hydration &amp; Fountain Check
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-md mx-auto">
                  Ensure ceramic water fountain is freshly filtered and clean. Ample fluid intake preserves kidney function and metabolic equilibrium.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-6 font-mono text-xs">
                <div>
                  <div className="text-zinc-400 text-[10px] uppercase">Today's Checks</div>
                  <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{waterDrops} Logged</div>
                </div>
                <div className="border-l border-zinc-200 dark:border-zinc-800 pl-6">
                  <div className="text-zinc-400 text-[10px] uppercase">Fountain Status</div>
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">Fresh &amp; Filtered</div>
                </div>
              </div>

              <button
                onClick={handleHydrationCheck}
                className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto"
              >
                <Droplets className="w-4 h-4" />
                <span>Log Fresh Water Refill</span>
              </button>
            </div>
          )}

          {/* TAB 6: QUALITY TIME & BONDING */}
          {activeCategory === 'hub-bond' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                  Uninterrupted Affection
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white mt-1">
                  10-Minute Quality Bonding Time
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bondingIdeas.map((idea) => (
                  <div
                    key={idea.id}
                    className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 flex flex-col justify-between h-44"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-rose-500 mb-1">
                        <Heart className="w-4 h-4 fill-current" />
                        <span className="text-[10px] font-mono uppercase font-bold text-zinc-400">Bonding Ritual</span>
                      </div>
                      <h4 className="text-base font-bold text-zinc-950 dark:text-white">{idea.title}</h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                        {idea.desc}
                      </p>
                    </div>

                    <button
                      onClick={() => showToast(`Enjoy your quiet moments with "${idea.title}"!`, 'info')}
                      className="text-xs font-bold text-zinc-950 dark:text-white hover:underline text-left pt-2"
                    >
                      Begin 10 Min Bonding →
                    </button>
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
