import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Language, LinkedListState, SimulationStep } from '../../types/simulation';

interface Props {
  step: SimulationStep<LinkedListState>;
  language: Language;
}

export function LinkedListVisualizer({ step, language }: Props) {
  const { nodes } = step.state;

  return (
    <div className="flex items-center justify-center py-8 px-6 select-none">
      <div className="flex items-center gap-3">
        {/* HEAD Pointer */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300">
            HEAD
          </span>
          <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
        </div>

        {/* Linked List Nodes */}
        <AnimatePresence mode="popLayout">
          {nodes.map((node, index) => {
            const isFound = step.foundId === node.id;
            const isError = step.errorId === node.id;
            const isActive = step.activeId === node.id;
            const isVisited = step.visitedIds?.includes(node.id);
            const isTail = index === nodes.length - 1;

            let borderStyle =
              'bg-white dark:bg-[#161B22] border-slate-300 dark:border-white/15';
            let textStyle = 'text-slate-900 dark:text-slate-100';
            let dividerStyle = 'border-slate-200 dark:border-white/10';
            let arrowStyle = 'text-slate-400 dark:text-slate-500';
            let statusLabel: string | null = null;

            if (isFound) {
              borderStyle =
                'bg-[#ECFCCB] dark:bg-[#1E2A12] border-[#65A30D] dark:border-[#C8FF4C]';
              textStyle = 'text-[#1A2E05] dark:text-[#C8FF4C]';
              dividerStyle = 'border-[#84CC16]/40 dark:border-[#C8FF4C]/30';
              arrowStyle = 'text-[#65A30D] dark:text-[#C8FF4C]';
              statusLabel = language === 'id' ? 'BARU / COCOK' : 'TARGET';
            } else if (isError) {
              borderStyle =
                'bg-rose-50 dark:bg-rose-950/50 border-rose-500';
              textStyle = 'text-rose-700 dark:text-rose-300';
              dividerStyle = 'border-rose-300 dark:border-rose-500/30';
              arrowStyle = 'text-rose-500';
              statusLabel = language === 'id' ? 'HAPUS' : 'DELETE';
            } else if (isActive) {
              borderStyle =
                'bg-sky-50 dark:bg-sky-950/50 border-sky-500';
              textStyle = 'text-sky-800 dark:text-sky-300';
              dividerStyle = 'border-sky-300 dark:border-sky-500/30';
              arrowStyle = 'text-sky-500';
              statusLabel = 'CURR';
            } else if (isVisited) {
              borderStyle =
                'bg-slate-100 dark:bg-[#12161C] border-slate-300 dark:border-white/10';
              textStyle = 'text-slate-600 dark:text-slate-300';
            }

            return (
              <motion.div
                key={node.id}
                layout
                initial={{ opacity: 0, scale: 0.85, x: 18 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.78, y: 16 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3"
              >
                <div className="relative flex flex-col items-center">
                  {/* Optional status indicator above node */}
                  <div className="h-4 mb-1 text-[10px] font-mono font-semibold tracking-wider">
                    {statusLabel && (
                      <span
                        className={
                          isFound
                            ? 'text-[#4D7C0F] dark:text-[#C8FF4C]'
                            : isError
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-sky-600 dark:text-sky-400'
                        }
                      >
                        {statusLabel}
                      </span>
                    )}
                  </div>

                  {/* Split [DATA | NEXT •] Node matching screenshot */}
                  <div
                    className={`flex items-stretch rounded-xl border transition-colors duration-150 ${borderStyle}`}
                  >
                    <div className="px-4 py-2.5 flex flex-col justify-center min-w-[66px]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400">
                        DATA
                      </span>
                      <span
                        className={`text-base font-mono font-bold tabular-nums mt-0.5 ${textStyle}`}
                      >
                        {node.value}
                      </span>
                    </div>

                    <div
                      className={`px-3.5 py-2.5 border-l flex flex-col items-center justify-center ${dividerStyle}`}
                    >
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400">
                        NEXT
                      </span>
                      <span
                        className={`mt-1 w-2 h-2 rounded-full ${
                          isTail
                            ? 'bg-slate-400 dark:bg-slate-500'
                            : isFound
                              ? 'bg-[#65A30D] dark:bg-[#C8FF4C]'
                              : 'bg-slate-700 dark:bg-slate-200'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Pointer Arrow to next node or NULL */}
                <ArrowRight className={`w-4 h-4 shrink-0 mt-4 ${arrowStyle}`} />
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* NULL Terminator */}
        <div className="mt-4 px-2 font-mono text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 shrink-0">
          NULL
        </div>
      </div>
    </div>
  );
}
