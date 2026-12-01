import {
  Bell,
  BookOpen,
  BellOff,
  CheckCircle2,
  Languages,
  Monitor,
  Moon,
  Scale,
  Sun,
  X,
} from 'lucide-react';
import { CURRICULUM, TOPIC_ORDER } from '../data/curriculum';
import {
  DataStructureId,
  Language,
  NotificationItem,
  ThemeMode,
} from '../types/simulation';

interface Props {
  language: Language;
  themeMode: ThemeMode;
  activeStructure: DataStructureId;
  activeView: 'learning' | 'comparison';
  elementCount: number;
  activeComplexity: string;
  quizScores: Record<DataStructureId, number>;
  notifications: NotificationItem[];
  browserNotifPermission: NotificationPermission | 'unsupported';
  browserNotifEnabled: boolean;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onSelectStructure: (id: DataStructureId) => void;
  onSelectView: (view: 'learning' | 'comparison') => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeTheme: (mode: ThemeMode) => void;
  onToggleBrowserNotifications: () => void;
  onClearNotifications: () => void;
}

export function DashboardSidebar({
  language,
  themeMode,
  activeStructure,
  activeView,
  elementCount,
  activeComplexity,
  quizScores,
  notifications,
  browserNotifPermission,
  browserNotifEnabled,
  isOpenMobile,
  onCloseMobile,
  onSelectStructure,
  onSelectView,
  onChangeLanguage,
  onChangeTheme,
  onToggleBrowserNotifications,
  onClearNotifications,
}: Props) {
  const totalMastered = TOPIC_ORDER.filter(
    (id) => (quizScores[id] ?? 0) === CURRICULUM[id].quizzes.length
  ).length;

  const content = (
    <div className="h-full flex flex-col justify-between p-5 bg-white dark:bg-[#0F1318] border-r border-slate-200 dark:border-white/[0.08] overflow-y-auto">
      <div className="space-y-6">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="font-display text-base font-bold text-slate-900 dark:text-white">
              {language === 'id' ? 'Dashboard Belajar' : 'Learning Dashboard'}
            </div>
            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {totalMastered}/6 {language === 'id' ? 'topik tuntas' : 'topics mastered'}
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={language === 'id' ? 'Tutup menu' : 'Close menu'}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Telemetry Summary */}
        <div className="rounded-xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#141920] p-3.5 space-y-2.5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {language === 'id' ? 'Ringkasan Simulasi' : 'Simulation Snapshot'}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Elemen' : 'Elements'}
              </div>
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                {elementCount}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Kompleksitas' : 'Complexity'}
              </div>
              <div className="font-mono text-lg font-bold text-[#4D7C0F] dark:text-[#C8FF4C] tabular-nums">
                {activeComplexity}
              </div>
            </div>
          </div>
        </div>

        {/* Main workspace navigation */}
        <div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
            {language === 'id' ? 'Workspace' : 'Workspace'}
          </div>
          <nav className="space-y-1">
            <button
              type="button"
              onClick={() => { onSelectView('learning'); onCloseMobile(); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${activeView === 'learning'
                ? 'bg-[#ECFCCB] text-[#1A2E05] font-semibold dark:bg-[#1A2414] dark:text-[#C8FF4C]'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]'}`}
            >
              <BookOpen className="w-4 h-4" />
              {language === 'id' ? 'Pembelajaran & Simulasi' : 'Learning & Simulators'}
            </button>
            <button
              type="button"
              onClick={() => { onSelectView('comparison'); onCloseMobile(); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${activeView === 'comparison'
                ? 'bg-[#ECFCCB] text-[#1A2E05] font-semibold dark:bg-[#1A2414] dark:text-[#C8FF4C]'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]'}`}
            >
              <Scale className="w-4 h-4" />
              {language === 'id' ? 'Komparasi Struktur' : 'Compare Structures'}
            </button>
          </nav>
        </div>

        {/* Topic Navigation */}
        <div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
            {language === 'id' ? 'Kurikulum Topik' : 'Topic Curriculum'}
          </div>
          <nav className="space-y-1">
            {TOPIC_ORDER.map((id) => {
              const topic = CURRICULUM[id];
              const isActive = id === activeStructure;
              const score = quizScores[id] ?? 0;
              const maxScore = topic.quizzes.length;
              const mastered = score === maxScore;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onSelectStructure(id);
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#ECFCCB] text-[#1A2E05] font-semibold dark:bg-[#1A2414] dark:text-[#C8FF4C]'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="font-mono text-xs opacity-60 tabular-nums">
                      0{topic.priorityOrder}
                    </span>
                    <span className="truncate">{topic.name[language]}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-mono opacity-75 tabular-nums shrink-0">
                    {mastered && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-[#C8FF4C]" />
                    )}
                    <span>
                      {score}/{maxScore}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Push Notifications Panel */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {language === 'id' ? 'Notifikasi Push' : 'Push Alerts'}
            </span>
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={onClearNotifications}
                className="text-[11px] text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                {language === 'id' ? 'Bersihkan' : 'Clear'}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleBrowserNotifications}
            disabled={browserNotifPermission === 'unsupported'}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              browserNotifEnabled
                ? 'border-[#65A30D]/50 dark:border-[#C8FF4C]/40 bg-[#F7FEE7] dark:bg-[#171F12] text-[#3F6212] dark:text-[#C8FF4C]'
                : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#141920] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'
            }`}
          >
            <span className="flex items-center gap-2 truncate">
              {browserNotifEnabled ? (
                <Bell className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <BellOff className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate">
                {browserNotifPermission === 'unsupported'
                  ? language === 'id'
                    ? 'Browser tidak mendukung'
                    : 'Unsupported browser'
                  : browserNotifEnabled
                    ? language === 'id'
                      ? 'Notifikasi Browser Aktif'
                      : 'Browser Push Active'
                    : language === 'id'
                      ? 'Aktifkan Push Browser'
                      : 'Enable Browser Push'}
              </span>
            </span>
          </button>

          {/* Recent Alerts Log */}
          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
            {notifications.length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 py-2">
                {language === 'id'
                  ? 'Belum ada pembaruan signifikan.'
                  : 'No significant updates yet.'}
              </p>
            ) : (
              notifications.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-[#141920] p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {item.title}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 shrink-0 tabular-nums">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {item.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom Preferences: Language & Theme Mode */}
      <div className="pt-5 mt-5 border-t border-slate-200 dark:border-white/[0.08] space-y-3">
        {/* Language Toggle */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <Languages className="w-3.5 h-3.5" />
            <span>{language === 'id' ? 'Bahasa' : 'Language'}</span>
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#161B22] p-0.5">
            {(['id', 'en'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`px-2.5 py-1 text-xs font-mono font-semibold uppercase rounded-md transition-colors cursor-pointer ${
                  language === lang
                    ? 'bg-white dark:bg-[#0B0E11] text-slate-900 dark:text-[#C8FF4C]'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Switcher (Auto / Dark / Light) */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-600 dark:text-slate-400">
            {language === 'id' ? 'Tema' : 'Theme'}
          </span>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#161B22] p-0.5">
            {(
              [
                { id: 'auto', icon: Monitor, label: 'Auto' },
                { id: 'dark', icon: Moon, label: 'Dark' },
                { id: 'light', icon: Sun, label: 'Light' },
              ] as const
            ).map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangeTheme(id)}
                title={label}
                aria-label={label}
                className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                  themeMode === id
                    ? 'bg-white dark:bg-[#0B0E11] text-slate-900 dark:text-[#C8FF4C] font-medium'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[11px]">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 sticky top-0 h-screen">
        {content}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] h-full">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
