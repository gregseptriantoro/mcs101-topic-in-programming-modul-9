import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, SimulationStep, StackState } from '../../types/simulation';

interface Props {
  step: SimulationStep<StackState>;
  language: Language;
}

export function StackVisualizer({ step, language }: Props) {
  const { items, maxCapacity } = step.state;
  // Render top-to-bottom visually (highest index at top)
  const reversed = [...items].reverse();

  return (
    <div className="flex flex-col items-center justify-center py-4 px-6 select-none">
      <div className="mb-3 flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>LIFO (Last-In, First-Out)</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          {items.length}/{maxCapacity}
        </span>
      </div>

      {/* Stack Bucket */}
      <div className="relative w-56 min-h-[260px] rounded-b-2xl border-x-2 border-b-2 border-slate-300 dark:border-white/20 bg-slate-100/50 dark:bg-white/[0.02] p-3 flex flex-col justify-end gap-2">
        {items.length === 0 && (
          <div className="my-auto text-center text-xs font-mono text-slate-400 dark:text-slate-500">
            {language === 'id' ? 'STACK KOSONG (NULL)' : 'EMPTY STACK (NULL)'}
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {reversed.map((item, visualIdx) => {
            const isTop = visualIdx === 0;
            const isFound = step.foundId === item.id;
            const isError = step.errorId === item.id;

            let itemStyle =
              'bg-white dark:bg-[#161B22] border-slate-300 dark:border-white/15 text-slate-900 dark:text-slate-100';
            if (isFound) {
              itemStyle =
                'bg-[#ECFCCB] dark:bg-[#1E2A12] border-[#65A30D] dark:border-[#C8FF4C] text-[#1A2E05] dark:text-[#C8FF4C]';
            } else if (isError) {
              itemStyle =
                'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-700 dark:text-rose-300';
            } else if (isTop) {
              itemStyle =
                'bg-sky-50 dark:bg-sky-950/40 border-sky-500/70 text-sky-900 dark:text-sky-200';
            }

            const stackIndex = items.length - 1 - visualIdx;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -26, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -28, scale: 0.9 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center"
              >
                <div
                  className={`w-full h-11 rounded-lg border px-4 flex items-center justify-between transition-colors ${itemStyle}`}
                >
                  <span className="text-[11px] font-mono opacity-60">
                    [{stackIndex}]
                  </span>
                  <span className="text-base font-mono font-bold tabular-nums">
                    {item.value}
                  </span>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider opacity-80">
                    {isError
                      ? 'POP'
                      : isFound
                        ? 'TOP'
                        : isTop
                          ? 'TOP'
                          : ''}
                  </span>
                </div>

                {/* External TOP pointer arrow */}
                {isTop && (
                  <div className="absolute -right-24 flex items-center gap-1.5 text-xs font-mono font-semibold text-[#4D7C0F] dark:text-[#C8FF4C]">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>TOP</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
