import { ArrowDown, ArrowRight } from 'lucide-react';
import { DataStructureId, Language } from '../types/simulation';

interface Props {
  language: Language;
  activeStructure: DataStructureId;
  onTrySimulation: () => void;
}

export function HeroSection({
  language,
  activeStructure,
  onTrySimulation,
}: Props) {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Hero Typography */}
        <div className="lg:col-span-6">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.05] text-slate-900 dark:text-white [text-wrap:balance]">
            {language === 'id' ? (
              <>
                Struktur
                <br />
                Data Utama.
              </>
            ) : (
              <>
                Core Data
                <br />
                Structures.
              </>
            )}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
            {language === 'id'
              ? 'Kenali cara data disusun, lalu ikuti perubahan hubungan antardata secara real-time dalam simulasi interaktif.'
              : 'Understand how data is organized in memory, and watch pointers, indices, and branches update in real time.'}
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={onTrySimulation}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#D9F99D] text-[#1A2E05] hover:bg-[#BEF264] dark:bg-[#C8FF4C] dark:text-[#0B0E11] dark:hover:bg-[#d6ff75] transition-colors cursor-pointer"
            >
              <span>
                {language === 'id' ? 'Coba simulasi' : 'Try simulation'}
              </span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Live Preview Card matching screenshot */}
        <div className="lg:col-span-6">
          <div
            onClick={onTrySimulation}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onTrySimulation();
              }
            }}
            className="group sim-grid-bg rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-8 sm:p-10 flex flex-col items-center justify-center min-h-[210px] cursor-pointer hover:border-[#65A30D]/50 dark:hover:border-[#C8FF4C]/40 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <div className="w-14 h-12 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#181E27] flex items-center justify-center font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                12
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              <div className="w-14 h-12 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#181E27] flex items-center justify-center font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                27
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              <div className="w-14 h-12 rounded-lg border border-[#65A30D] dark:border-[#C8FF4C] bg-[#ECFCCB] dark:bg-[#1D2812] flex items-center justify-center font-mono text-sm font-semibold text-[#1A2E05] dark:text-[#C8FF4C] tabular-nums transition-transform group-hover:scale-105">
                35
              </div>
              <ArrowRight className="w-4 h-4 text-[#65A30D] dark:text-[#C8FF4C]" />
              <span className="font-mono text-sm font-semibold text-[#4D7C0F] dark:text-[#C8FF4C] tracking-wide">
                NULL
              </span>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {language === 'id' ? 'Simulasi aktif:' : 'Active simulator:'}
              </span>
              <span className="font-medium text-slate-800 dark:text-slate-200 capitalize">
                {activeStructure.replace('-', ' ')}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'id' ? 'Klik untuk eksplorasi' : 'Click to explore'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
