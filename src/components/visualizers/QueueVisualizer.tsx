import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, QueueState, SimulationStep } from '../../types/simulation';

interface Props {
  step: SimulationStep<QueueState>;
  language: Language;
}

export function QueueVisualizer({ step, language }: Props) {
  const { items, maxCapacity } = step.state;

  return (
    <div className="flex flex-col items-center justify-center py-6 px-6 select-none">
      <div className="mb-4 flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>FIFO (First-In, First-Out)</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">
          {items.length}/{maxCapacity}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Dequeue exit label */}
        <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-rose-600 dark:text-rose-400 shrink-0">
          <span>OUT</span>
          <ArrowRight className="w-3.5 h-3.5 rotate-180" />
        </div>

        {/* Queue Pipe Container */}
        <div className="min-w-[340px] min-h-[108px] rounded-xl border-y-2 border-slate-300 dark:border-white/20 bg-slate-100/50 dark:bg-white/[0.02] px-4 py-3 flex items-center gap-2.5">
          {items.length === 0 && (
            <div className="w-full text-center text-xs font-mono text-slate-400 dark:text-slate-500">
              {language === 'id' ? 'ANTREAN KOSONG (EMPTY)' : 'EMPTY QUEUE'}
            </div>
          )}

          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => {
              const isFront = idx === 0;
              const isRear = idx === items.length - 1;
              const isFound = step.foundId === item.id;
              const isError = step.errorId === item.id;

              let boxStyle =
                'bg-white dark:bg-[#161B22] border-slate-300 dark:border-white/15 text-slate-900 dark:text-slate-100';
              if (isFound) {
                boxStyle =
                  'bg-[#ECFCCB] dark:bg-[#1E2A12] border-[#65A30D] dark:border-[#C8FF4C] text-[#1A2E05] dark:text-[#C8FF4C]';
              } else if (isError) {
                boxStyle =
                  'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-700 dark:text-rose-300';
              } else if (isFront) {
                boxStyle =
                  'bg-sky-50 dark:bg-sky-950/40 border-sky-500/70 text-sky-900 dark:text-sky-200';
              }

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 28, scale: 0.88 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -28, scale: 0.88 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="h-4 text-[10px] font-mono font-semibold tracking-wider">
                    {isFront && isRear ? (
                      <span className="text-[#4D7C0F] dark:text-[#C8FF4C]">
                        FRONT / REAR
                      </span>
                    ) : isFront ? (
                      <span className="text-sky-600 dark:text-sky-400">FRONT</span>
                    ) : isRear ? (
                      <span className="text-[#4D7C0F] dark:text-[#C8FF4C]">
                        REAR
                      </span>
                    ) : null}
                  </div>

                  <div
                    className={`w-16 h-16 rounded-lg border flex flex-col items-center justify-center transition-colors ${boxStyle}`}
                  >
                    <span className="text-lg font-mono font-bold tabular-nums">
                      {item.value}
                    </span>
                    <span className="text-[10px] font-mono opacity-60">
                      #{idx}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Enqueue entrance label */}
        <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#4D7C0F] dark:text-[#C8FF4C] shrink-0">
          <ArrowRight className="w-3.5 h-3.5 rotate-180" />
          <span>IN</span>
        </div>
      </div>
    </div>
  );
}
