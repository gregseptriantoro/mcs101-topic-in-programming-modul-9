import { ArrowUpRight } from 'lucide-react';
import { CURRICULUM, TOPIC_ORDER } from '../data/curriculum';
import { DataStructureId, Language } from '../types/simulation';

interface Props {
  language: Language;
  activeStructure: DataStructureId;
  quizScores: Record<DataStructureId, number>;
  onSelectStructure: (id: DataStructureId) => void;
}

export function StructureSelectorGrid({
  language,
  activeStructure,
  quizScores,
  onSelectStructure,
}: Props) {
  return (
    <section id="jenis-struktur" className="py-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {language === 'id' ? 'Jenis struktur data' : 'Data structure types'}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {language === 'id'
            ? 'Prioritas dasar: Array, Linked List, Stack · Lanjutan: Queue, Tree, Graph'
            : 'Core fundamentals: Array, Linked List, Stack · Next: Queue, Tree, Graph'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TOPIC_ORDER.map((id) => {
          const topic = CURRICULUM[id];
          const isActive = activeStructure === id;
          const score = quizScores[id] ?? 0;
          const totalQuiz = topic.quizzes.length;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectStructure(id)}
              className={`text-left rounded-xl border p-5 transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[112px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#65A30D] dark:focus-visible:ring-[#C8FF4C] ${
                isActive
                  ? 'bg-[#F7FEE7] dark:bg-[#141A12] border-[#65A30D] dark:border-[#C8FF4C]'
                  : 'bg-white dark:bg-[#12161C] border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-display text-base font-semibold ${
                      isActive
                        ? 'text-[#3F6212] dark:text-[#C8FF4C]'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {topic.name[language]}
                  </span>
                  {isActive && (
                    <ArrowUpRight className="w-4 h-4 text-[#3F6212] dark:text-[#C8FF4C] shrink-0" />
                  )}
                </div>

                <p className="mt-1.5 text-sm leading-snug text-slate-600 dark:text-slate-400">
                  {topic.shortDesc[language]}
                </p>
              </div>

              {score > 0 && (
                <div className="mt-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {language === 'id' ? 'Kuis' : 'Quiz'} · {score}/{totalQuiz}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
