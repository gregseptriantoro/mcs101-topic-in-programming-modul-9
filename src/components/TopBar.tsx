import { Menu } from 'lucide-react';
import { Language } from '../types/simulation';

interface Props {
  language: Language;
  onOpenMobileSidebar: () => void;
  onJumpToSim: () => void;
}

export function TopBar({ language, onOpenMobileSidebar, onJumpToSim }: Props) {
  const navLinks =
    language === 'id'
      ? [
          { href: '#jenis-struktur', label: 'Struktur Data' },
          { href: '#simulasi', label: 'Simulasi' },
          { href: '#pembelajaran', label: 'Pseudocode' },
          { href: '#kuis', label: 'Kuis' },
        ]
      : [
          { href: '#jenis-struktur', label: 'Structures' },
          { href: '#simulasi', label: 'Simulation' },
          { href: '#pembelajaran', label: 'Pseudocode' },
          { href: '#kuis', label: 'Quizzes' },
        ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-white/[0.08] bg-slate-50/90 dark:bg-[#0B0E11]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label={language === 'id' ? 'Buka dashboard' : 'Open dashboard'}
            className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/[0.08] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            StructLab
          </a>
        </div>

        {/* Zone 2: Concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onJumpToSim}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#D9F99D] text-[#1A2E05] hover:bg-[#BEF264] dark:bg-[#C8FF4C] dark:text-[#0B0E11] dark:hover:bg-[#d6ff75] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {language === 'id' ? 'Mulai Simulasi' : 'Start Simulation'}
          </button>
        </div>
      </div>
    </header>
  );
}
