import { Check, HelpCircle, X } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum';
import { STRUCTURE_INSIGHTS } from '../data/structureInsights';
import { DataStructureId, Language, SimulationStep } from '../types/simulation';

interface Props {
  language: Language;
  activeStructure: DataStructureId;
  currentStep: SimulationStep;
  selectedAnswers: Record<string, number>;
  onSelectQuizAnswer: (questionId: string, optionIndex: number) => void;
  onResetTopicQuiz: (structureId: DataStructureId) => void;
}

export function LearningDeck({
  language,
  activeStructure,
  currentStep,
  selectedAnswers,
  onSelectQuizAnswer,
  onResetTopicQuiz,
}: Props) {
  const topic = CURRICULUM[activeStructure];
  const insight = STRUCTURE_INSIGHTS[activeStructure];

  const correctCount = topic.quizzes.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const answeredCount = topic.quizzes.filter(
    (q) => selectedAnswers[q.id] !== undefined
  ).length;

  return (
    <div className="space-y-10 py-6">
      {/* WHY this structure matters */}
      <section id="why-it-matters" className="space-y-4">
        <div>
          <p className="text-[10px] font-bold tracking-[0.18em] text-lime-700 dark:text-lime-300">
            {language === 'id' ? 'KONSEP & PENERAPAN' : 'CONCEPTS & APPLICATION'}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
            {language === 'id' ? `Mengapa ${topic.name.id} diperlukan?` : `Why do we need ${topic.name.en}?`}
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <article className="rounded-2xl border border-lime-600/20 dark:border-lime-300/20 bg-lime-50/70 dark:bg-[#141B11] p-5 sm:p-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-lime-800 dark:text-lime-300">
              {language === 'id' ? 'Apa itu?' : 'What is it?'}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {insight.overview[language]}
            </p>
            <div className="mt-5 pt-4 border-t border-lime-700/10 dark:border-lime-200/10">
              <div className="text-xs font-semibold uppercase tracking-wider text-lime-800 dark:text-lime-300">
                {language === 'id' ? 'WHY — Mengapa dibutuhkan?' : 'WHY — Why does it matter?'}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {insight.why[language]}
              </p>
            </div>
          </article>
          <article className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5 sm:p-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {language === 'id' ? 'Kapan digunakan?' : 'When should it be used?'}
            </div>
            <ul className="mt-3 space-y-2.5">
              {insight.whenToUse[language].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-600 dark:bg-lime-300" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5 sm:p-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {language === 'id' ? 'Contoh penerapan' : 'Real-world examples'}
            </div>
            <ul className="mt-3 space-y-2.5">
              {insight.examples[language].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-amber-300/50 dark:border-amber-200/10 bg-amber-50/70 dark:bg-amber-300/[0.04] p-5 sm:p-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-200">
              {language === 'id' ? 'Trade-off / Hal yang perlu dipertimbangkan' : 'Trade-offs / What to consider'}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {insight.tradeoff[language]}
            </p>
          </article>
        </div>
      </section>

      {/* Section 1: Synchronized Pseudocode + Big-O Complexity Matrix */}
      <section id="pembelajaran" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Synchronized Pseudocode */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {language === 'id' ? 'Pseudocode Sinkron' : 'Synchronized Pseudocode'}
              </h3>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {currentStep.activeOperation}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-[#0B0E11] p-3 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
              {currentStep.pseudocodeLines.map((line, idx) => {
                const isLineActive = idx === currentStep.activeLine;
                return (
                  <div
                    key={`${idx}-${line}`}
                    className={`flex items-start gap-3 px-2.5 py-1 rounded-md transition-colors duration-150 ${
                      isLineActive
                        ? 'bg-[#ECFCCB] text-[#1A2E05] font-semibold dark:bg-[#1D2812] dark:text-[#C8FF4C]'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span className="w-4 text-right opacity-50 select-none tabular-nums shrink-0">
                      {idx + 1}
                    </span>
                    <pre className="whitespace-pre font-mono">{line}</pre>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Beginner Analogy */}
          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/[0.06]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              {language === 'id' ? 'Analogi Pemula' : 'Beginner Analogy'}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {topic.analogy[language]}
            </p>
          </div>
        </div>

        {/* Right: Big-O Time & Space Complexity Matrix */}
        <div
          id="kompleksitas"
          className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {language === 'id' ? 'Analisis Kompleksitas Big-O' : 'Big-O Complexity Analysis'}
              </h3>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Memori:' : 'Space:'}{' '}
                <strong className="text-slate-900 dark:text-white">{topic.spaceComplexity}</strong>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/[0.08] text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-3 font-medium">
                      {language === 'id' ? 'Operasi' : 'Operation'}
                    </th>
                    <th className="py-2.5 px-3 font-medium">
                      {language === 'id' ? 'Rata-rata' : 'Average'}
                    </th>
                    <th className="py-2.5 pl-3 font-medium">
                      {language === 'id' ? 'Terburuk' : 'Worst'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06] text-sm">
                  {topic.complexities.map((row) => (
                    <tr key={row.operation.en}>
                      <td className="py-3 pr-3">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {row.operation[language]}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {row.note[language]}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs font-semibold text-[#4D7C0F] dark:text-[#C8FF4C] tabular-nums whitespace-nowrap">
                        {row.average}
                      </td>
                      <td className="py-3 pl-3 font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {row.worst}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/[0.06] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              {language === 'id' ? 'Operasi berjalan saat ini' : 'Currently running operation'}
            </span>
            <span className="font-mono font-semibold text-[#4D7C0F] dark:text-[#C8FF4C]">
              {currentStep.activeOperation} · {currentStep.activeComplexity}
            </span>
          </div>
        </div>
      </section>

      {/* Section 2: Beginner Interactive Quiz per Topic */}
      <section
        id="kuis"
        className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#4D7C0F] dark:text-[#C8FF4C]" />
              <span>
                {language === 'id'
                  ? `Kuis Pemula: ${topic.name.id}`
                  : `Beginner Check: ${topic.name.en}`}
              </span>
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {language === 'id'
                ? 'Uji pemahaman konsep dasar setelah bereksperimen dengan simulasi di atas.'
                : 'Verify your grasp of the core concept after experimenting with the simulation above.'}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-slate-600 dark:text-slate-300 tabular-nums">
              {language === 'id' ? 'Skor:' : 'Score:'} {correctCount}/{topic.quizzes.length}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => onResetTopicQuiz(activeStructure)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {language === 'id' ? 'Ulangi kuis' : 'Retry quiz'}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {topic.quizzes.map((q, qIdx) => {
            const picked = selectedAnswers[q.id];
            const isAnswered = picked !== undefined;
            const isCorrect = picked === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-white/[0.07] bg-slate-50/70 dark:bg-[#0D1117] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-slate-400 dark:text-slate-500 mb-2 tabular-nums">
                    0{qIdx + 1} / 0{topic.quizzes.length}
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug mb-4">
                    {q.question[language]}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isThisPicked = picked === optIdx;
                      const isRightOption = optIdx === q.correctIndex;

                      let btnStyle =
                        'border-slate-200 dark:border-white/10 bg-white dark:bg-[#141920] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25';

                      if (isAnswered) {
                        if (isRightOption) {
                          btnStyle =
                            'border-[#65A30D] dark:border-[#C8FF4C] bg-[#ECFCCB] dark:bg-[#1D2812] text-[#1A2E05] dark:text-[#C8FF4C] font-medium';
                        } else if (isThisPicked) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300';
                        } else {
                          btnStyle =
                            'border-slate-200 dark:border-white/[0.06] bg-white/50 dark:bg-[#141920]/50 text-slate-400 dark:text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => onSelectQuizAnswer(q.id, optIdx)}
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs leading-relaxed transition-colors flex items-start justify-between gap-2 cursor-pointer ${btnStyle}`}
                        >
                          <span>{opt[language]}</span>
                          {isAnswered && isRightOption && (
                            <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isThisPicked && !isRightOption && (
                            <X className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isAnswered && (
                  <p
                    className={`mt-3 pt-3 border-t border-slate-200 dark:border-white/[0.06] text-xs leading-relaxed ${
                      isCorrect
                        ? 'text-[#3F6212] dark:text-[#C8FF4C]'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {q.explanation[language]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
