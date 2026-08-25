import React, { useState } from 'react';
import { 
  Sparkles, Compass, Heart, Gamepad2, Moon, 
  ArrowRight, RefreshCw, CheckCircle2, Award, Share2 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function PetPersonalityQuiz({ personalityData = {} }) {
  const { showToast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState({ explorer: 0, cuddle: 0, playful: 0, zen: 0 });
  const [resultArchetype, setResultArchetype] = useState(null);

  const questions = personalityData.questions || [];
  const archetypes = personalityData.archetypes || {};
  const currentQ = questions[currentStep];

  const handleSelectOption = (type) => {
    const nextScores = { ...scores, [type]: (scores[type] || 0) + 1 };
    setScores(nextScores);

    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Calculate highest archetype
      let topType = 'explorer';
      let maxScore = -1;
      Object.entries(nextScores).forEach(([key, val]) => {
        if (val > maxScore) {
          maxScore = val;
          topType = key;
        }
      });

      const selected = archetypes[topType] || archetypes['explorer'];
      setResultArchetype(selected);

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#18181b', '#71717a', '#ffffff', '#e4e4e7']
        });
      } catch (e) {}

      showToast(`Discovered personality: ${selected.name}!`, 'success');
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setScores({ explorer: 0, cuddle: 0, playful: 0, zen: 0 });
    setResultArchetype(null);
  };

  const handleShare = () => {
    showToast('Personality badge copied to clipboard (Demo)!', 'info');
  };

  return (
    <section id="personality-quiz" className="py-20 bg-theme-bg border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2.5 font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bonding &amp; Archetype Discovery</span>
            </div>
            <h2 className="text-heading-section text-zinc-950 dark:text-white">
              Discover Your Pet's Personality
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Answer 4 intuitive questions to unlock your companion’s signature behavioral archetype and tailored play matches.
            </p>
          </div>

          {!resultArchetype ? (
            /* QUIZ QUESTIONS */
            currentQ && (
              <div className="space-y-6 max-w-2xl mx-auto">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-zinc-400">
                    <span>Question {currentStep + 1} of {questions.length}</span>
                    <span>Archetype Analysis</span>
                  </div>
                  <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-zinc-950 dark:bg-white h-full rounded-full transition-all duration-300"
                      style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                  <h3 className="text-lg sm:text-xl font-extrabold text-zinc-950 dark:text-white">
                    {currentQ.question}
                  </h3>
                </div>

                <div className="space-y-3">
                  {currentQ.options?.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(opt.type)}
                      className="w-full p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-950 dark:hover:border-white bg-white dark:bg-zinc-900 text-left font-medium text-xs sm:text-sm text-zinc-900 dark:text-white transition-all flex items-center justify-between group shadow-sm hover:shadow-md"
                    >
                      <span>{opt.text}</span>
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 group-hover:text-zinc-950 dark:group-hover:text-white transition-all" />
                    </button>
                  ))}
                </div>

                {currentStep > 0 && (
                  <div className="pt-2 text-right">
                    <button
                      onClick={() => setCurrentStep(prev => prev - 1)}
                      className="text-xs font-mono text-zinc-400 hover:underline"
                    >
                      ← Previous Question
                    </button>
                  </div>
                )}
              </div>
            )
          ) : (
            /* ARCHETYPE RESULT CARD */
            <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
              <TiltCard maxTilt={6} scale={1.01}>
                <div className="p-6 sm:p-8 rounded-3xl border border-zinc-950 dark:border-white bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-white/20 dark:bg-black/10 backdrop-blur-sm">
                      Companion Archetype Unlocked
                    </span>
                    <Award className="w-6 h-6 text-amber-400" />
                  </div>

                  <h3 className="text-3xl font-black tracking-tight">
                    {resultArchetype.name}
                  </h3>
                  <div className="text-xs font-mono text-zinc-300 dark:text-zinc-600 mt-0.5">
                    {resultArchetype.subtitle}
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 dark:text-zinc-700 mt-4 leading-relaxed italic">
                    "{resultArchetype.tagline}"
                  </p>

                  <p className="text-xs text-zinc-300 dark:text-zinc-700 mt-3 leading-relaxed">
                    {resultArchetype.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/20 dark:border-black/10 space-y-3">
                    <div>
                      <h4 className="text-[11px] uppercase font-mono font-bold tracking-wider opacity-80 mb-2">
                        Recommended Enrichment Rituals:
                      </h4>
                      <ul className="space-y-1.5 text-xs">
                        {resultArchetype.idealActivities?.map((act, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-current mt-1.5 shrink-0" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/10 dark:bg-black/5 text-xs">
                      <strong className="block text-[11px] font-mono uppercase mb-0.5 opacity-90">Best Toy &amp; Gear Match:</strong>
                      <span>{resultArchetype.bestToyMatch}</span>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 rounded-full border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake Personality Quiz</span>
                </button>

                <button
                  onClick={handleShare}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold shadow-lg hover:scale-102 transition-transform flex items-center justify-center gap-2"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Personality Card</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
