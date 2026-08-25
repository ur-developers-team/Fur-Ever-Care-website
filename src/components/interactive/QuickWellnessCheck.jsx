import React, { useState } from 'react';
import { 
  HeartPulse, ShieldAlert, CheckCircle2, AlertCircle, Info, 
  ArrowRight, RefreshCw, PhoneCall, Stethoscope, Sparkles 
} from 'lucide-react';
import { useToast } from '../common/Toast';

export function QuickWellnessCheck({ wellnessData = {}, onNavigate }) {
  const { showToast } = useToast();
  const [answers, setAnswers] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = wellnessData.questions || [];
  const recommendations = wellnessData.recommendations || {};
  const disclaimer = wellnessData.disclaimer || "General wellness guidance — not a veterinary diagnosis.";

  const handleSelectOption = (questionId, option) => {
    const nextAnswers = { ...answers, [questionId]: option };
    setAnswers(nextAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsCompleted(true);
      showToast('Wellness evaluation complete!', 'success');
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  // Compute Score Level
  const computeResult = () => {
    let totalScore = 0;
    let hasAlert = false;

    Object.values(answers).forEach(ans => {
      totalScore += ans.score || 0;
      if (ans.flag === 'alert') hasAlert = true;
    });

    if (hasAlert || totalScore <= 4) return recommendations.low || {};
    if (totalScore <= 7) return recommendations.medium || {};
    return recommendations.high || {};
  };

  const result = computeResult();
  const currentQ = questions[currentStep];

  return (
    <section id="wellness-check" className="py-20 bg-zinc-50/50 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2.5 font-mono">
              <HeartPulse className="w-3.5 h-3.5" />
              <span>Interactive Health Telemetry</span>
            </div>
            <h2 className="text-heading-section text-zinc-950 dark:text-white">
              Quick Wellness Check
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Answer 5 non-diagnostic lifestyle observations to generate personalized home monitoring advice.
            </p>
            {/* Responsible Disclaimer Banner */}
            <div className="mt-3 p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-[11px] text-zinc-500 font-mono">
              {disclaimer}
            </div>
          </div>

          {!isCompleted ? (
            /* QUESTION FLOW */
            currentQ && (
              <div className="space-y-6 max-w-2xl mx-auto">
                {/* Progress Meter */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-zinc-400">
                    <span>Question {currentStep + 1} of {questions.length}</span>
                    <span>{currentQ.category}</span>
                  </div>
                  <div className="w-full bg-zinc-200 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-zinc-950 dark:bg-white h-full rounded-full transition-all duration-300"
                      style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question Prompt */}
                <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800">
                  <h3 className="text-lg sm:text-xl font-extrabold text-zinc-950 dark:text-white">
                    {currentQ.question}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    {currentQ.description}
                  </p>
                </div>

                {/* Options List */}
                <div className="space-y-3">
                  {currentQ.options?.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(currentQ.id, opt)}
                      className="w-full p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-950 dark:hover:border-white bg-white dark:bg-zinc-900 text-left font-medium text-xs sm:text-sm text-zinc-900 dark:text-white transition-all flex items-center justify-between group shadow-sm hover:shadow-md"
                    >
                      <span>{opt.label}</span>
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 group-hover:text-zinc-950 dark:group-hover:text-white transition-all" />
                    </button>
                  ))}
                </div>

                {/* Navigation Back */}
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
            /* COMPLETED SUMMARY REPORT */
            <div className="space-y-6 max-w-2xl mx-auto animate-fadeIn">
              <div className="p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    {result.badge}
                  </span>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Summary Generated
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                  {result.rating}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {result.summary}
                </p>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                  <h4 className="text-xs font-bold uppercase text-zinc-400 font-mono">
                    Guardian Care Action Items:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    {result.points?.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-950 dark:bg-white mt-1.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 rounded-full border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Start New Check</span>
                </button>

                <button
                  onClick={() => { if (onNavigate) onNavigate('veterinary'); }}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-bold shadow-lg hover:scale-102 transition-transform flex items-center justify-center gap-2"
                >
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>Consult Clinical Team</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
