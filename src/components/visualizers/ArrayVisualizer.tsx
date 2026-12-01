import { AnimatePresence, motion } from 'motion/react';
import { ArrayState, Language, SimulationStep } from '../../types/simulation';

interface Props {
  step: SimulationStep<ArrayState>;
  language: Language;
}

export function ArrayVisualizer({ step, language }: Props) {
  const { items, capacity } = step.state;
  const emptySlots = Math.max(0, capacity - items.length);

  return (
    <div className="flex flex-col items-center justify-center py-6 px-4 select-none">
      {/* Memory header */}
      <div className="mb-4 flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>{language === 'id' ? 'Memori Bersebelahan' : 'Contiguous Memory'}</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          {items.length}/{capacity} {language === 'id' ? 'terisi' : 'occupied'}
        </span>
      </div>

      {/* Array Cells */}
      <div className="flex items-center gap-2">
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => {
            const isFound = step.foundId === item.id;
            const isError = step.errorId === item.id;
            const isActive = step.activeId === item.id;
            const isVisited = step.visitedIds?.includes(item.id);

            let cardStyle =
              'bg-white dark:bg-[#161B22] border-slate-300 dark:border-white/15 text-slate-900 dark:text-slate-100';
            let statusTag: string | null = null;

            if (isFound) {
              cardStyle =
                'bg-[#ECFCCB] dark:bg-[#1E2A12] border-[#65A30D] dark:border-[#C8FF4C] text-[#1A2E05] dark:text-[#C8FF4C] shadow-sm';
              statusTag = language === 'id' ? 'COCOK' : 'MATCH';
            } else if (isError) {
              cardStyle =
                'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-700 dark:text-rose-300';
              statusTag = language === 'id' ? 'HAPUS' : 'REMOVE';
            } else if (isActive) {
              cardStyle =
                'bg-sky-50 dark:bg-sky-950/50 border-sky-500 text-sky-800 dark:text-sky-300';
              statusTag = language === 'id' ? 'CEK' : 'SCAN';
            } else if (isVisited) {
              cardStyle =
                'bg-slate-100 dark:bg-white/[0.04] border-slate-300 dark:border-white/10 text-slate-500 dark:text-slate-400';
            }

            const memAddr = `0x${(100 + index * 4).toString(16).toUpperCase()}`;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.82, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.78, y: 12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="h-4 text-[10px] font-mono font-semibold tracking-wide text-slate-600 dark:text-slate-300">
                  {statusTag && (
                    <span
                      className={
                        isFound
                          ? 'text-[#4D7C0F] dark:text-[#C8FF4C]'
                          : isError
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-sky-600 dark:text-sky-400'
                      }
                    >
                      {statusTag}
                    </span>
                  )}
                </div>

                <div
                  className={`w-20 h-20 rounded-xl border flex flex-col items-center justify-center transition-colors duration-150 ${cardStyle}`}
                >
                  <span className="text-[10px] font-mono opacity-60 mb-0.5">
                    arr[{index}]
                  </span>
                  <span className="text-xl font-mono font-bold tabular-nums">
                    {item.value}
                  </span>
                </div>

                <div className="flex flex-col items-center text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>[{index}]</span>
                  <span className="text-[10px] opacity-65">{memAddr}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Empty Reserved Slots */}
        {Array.from({ length: emptySlots }).map((_, idx) => {
          const slotIndex = items.length + idx;
          return (
            <div
              key={`empty-${slotIndex}`}
              className="flex flex-col items-center gap-1.5 opacity-45"
            >
              <div className="h-4" />
              <div className="w-20 h-20 rounded-xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-100/60 dark:bg-white/[0.02] flex flex-col items-center justify-center">
                <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                  empty
                </span>
              </div>
              <div className="flex flex-col items-center text-[11px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                <span>[{slotIndex}]</span>
                <span className="text-[10px] opacity-65">
                  0x{(100 + slotIndex * 4).toString(16).toUpperCase()}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
