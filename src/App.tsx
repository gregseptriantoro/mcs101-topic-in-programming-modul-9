import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DashboardSidebar } from './components/DashboardSidebar';
import { HeroSection } from './components/HeroSection';
import { LearningDeck } from './components/LearningDeck';
import { SimulationStage } from './components/SimulationStage';
import { StructureSelectorGrid } from './components/StructureSelectorGrid';
import { ToastContainer } from './components/ToastContainer';
import { StructureComparison } from './components/StructureComparison';
import { TopBar } from './components/TopBar';
import { CURRICULUM, TOPIC_ORDER } from './data/curriculum';
import {
  generateArrayAccessSteps,
  generateArrayDeleteAtSteps,
  generateArrayInsertAtSteps,
  generateArraySearchSteps,
  generateGraphAddEdgeSteps,
  generateGraphTraversalSteps,
  generateLinkedListAppendSteps,
  generateLinkedListDeleteSteps,
  generateLinkedListSearchSteps,
  generateQueueDequeueSteps,
  generateQueueEnqueueSteps,
  generateStackPeekSteps,
  generateStackPopSteps,
  generateStackPushSteps,
  generateTreeInorderSteps,
  generateTreeInsertSteps,
  generateTreeSearchSteps,
  getInitialArrayState,
  getInitialGraphState,
  getInitialLinkedListState,
  getInitialQueueState,
  getInitialStackState,
  getInitialTreeState,
} from './engine/simulators';
import {
  ArrayState,
  DataStructureId,
  GraphState,
  Language,
  LinkedListState,
  NotificationItem,
  QueueState,
  SignificantEventPayload,
  SimulationStep,
  StackState,
  StructureDataState,
  ThemeMode,
  TreeState,
} from './types/simulation';

function getInitialIdleStep(id: DataStructureId): SimulationStep {
  const topic = CURRICULUM[id];
  switch (id) {
    case 'array':
      return {
        state: getInitialArrayState(),
        highlightedIds: [],
        narration: {
          id: 'Siap mensimulasikan Array. Pilih operasi Sisip, Akses O(1), Cari, atau Hapus.',
          en: 'Ready to simulate Array. Choose Insert, Access O(1), Search, or Delete.',
        },
        pseudocodeLines: topic.defaultPseudocode,
        activeLine: -1,
        activeOperation: 'ready',
        activeComplexity: 'O(1)',
      };
    case 'linked-list':
      return {
        state: getInitialLinkedListState(),
        highlightedIds: [],
        narration: {
          id: 'HEAD menunjuk ke node 12. Masukkan nilai lalu klik Tambah di akhir, Cari, atau Hapus.',
          en: 'HEAD points to node 12. Enter a value and click Append, Search, or Delete.',
        },
        pseudocodeLines: topic.defaultPseudocode,
        activeLine: -1,
        activeOperation: 'ready',
        activeComplexity: 'O(n)',
      };
    case 'stack':
      return {
        state: getInitialStackState(),
        highlightedIds: [],
        narration: {
          id: 'Stack siap dengan 3 elemen. Gunakan Push, Pop, atau Peek untuk melihat prinsip LIFO.',
          en: 'Stack ready with 3 items. Try Push, Pop, or Peek to observe LIFO behavior.',
        },
        pseudocodeLines: topic.defaultPseudocode,
        activeLine: -1,
        activeOperation: 'ready',
        activeComplexity: 'O(1)',
      };
    case 'queue':
      return {
        state: getInitialQueueState(),
        highlightedIds: [],
        narration: {
          id: 'Queue siap dengan 3 elemen. Gunakan Enqueue (REAR) dan Dequeue (FRONT).',
          en: 'Queue ready with 3 items. Try Enqueue (REAR) and Dequeue (FRONT).',
        },
        pseudocodeLines: topic.defaultPseudocode,
        activeLine: -1,
        activeOperation: 'ready',
        activeComplexity: 'O(1)',
      };
    case 'tree':
      return {
        state: getInitialTreeState(),
        highlightedIds: [],
        narration: {
          id: 'Binary Search Tree siap. Sisipkan node baru, cari nilai, atau jalankan Inorder.',
          en: 'Binary Search Tree ready. Insert a node, search a value, or run Inorder.',
        },
        pseudocodeLines: topic.defaultPseudocode,
        activeLine: -1,
        activeOperation: 'ready',
        activeComplexity: 'O(log n)',
      };
    case 'graph':
      return {
        state: getInitialGraphState(),
        highlightedIds: [],
        narration: {
          id: 'Graph berbobot siap dengan 6 simpul (A–F). Pilih simpul awal lalu jalankan BFS atau DFS.',
          en: 'Weighted Graph ready with 6 vertices (A–F). Pick a start vertex and run BFS or DFS.',
        },
        pseudocodeLines: topic.defaultPseudocode,
        activeLine: -1,
        activeOperation: 'ready',
        activeComplexity: 'O(V + E)',
      };
  }
}

function countElements(id: DataStructureId, state: StructureDataState): number {
  switch (id) {
    case 'array':
      return (state as ArrayState).items.length;
    case 'linked-list':
      return (state as LinkedListState).nodes.length;
    case 'stack':
      return (state as StackState).items.length;
    case 'queue':
      return (state as QueueState).items.length;
    case 'tree':
      return Object.keys((state as TreeState).nodes).length;
    case 'graph':
      return (state as GraphState).nodes.length;
  }
}

export default function App() {
  // Preferences persisted in localStorage
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('structlab_lang');
    return saved === 'en' ? 'en' : 'id';
  });

  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('structlab_theme');
    return saved === 'light' || saved === 'dark' || saved === 'auto' ? saved : 'auto';
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('structlab_quizzes');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Active simulation & playback state
  const [activeStructure, setActiveStructure] = useState<DataStructureId>('linked-list');
  const [steps, setSteps] = useState<SimulationStep[]>(() => [
    getInitialIdleStep('linked-list'),
  ]);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<'learning' | 'comparison'>('learning');

  // Notifications & Web Notification API
  const [toasts, setToasts] = useState<NotificationItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [browserNotifPermission, setBrowserNotifPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? window.Notification.permission
      : 'unsupported'
  );
  const [browserNotifEnabled, setBrowserNotifEnabled] = useState<boolean>(() => {
    return (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      window.Notification.permission === 'granted' &&
      localStorage.getItem('structlab_browser_push') !== 'false'
    );
  });

  const runIdRef = useRef<number>(0);
  const notifiedStepRef = useRef<string>('');

  // Apply automatic dark mode & manual override
  useEffect(() => {
    localStorage.setItem('structlab_theme', themeMode);
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark =
        themeMode === 'dark' || (themeMode === 'auto' && media.matches);
      document.documentElement.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('structlab_lang', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('structlab_quizzes', JSON.stringify(quizAnswers));
  }, [quizAnswers]);

  const dispatchNotification = useCallback(
    (payload: SignificantEventPayload, structureId: DataStructureId) => {
      const now = new Date();
      const timestamp = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      const item: NotificationItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: payload.title[language],
        message: payload.message[language],
        type: payload.level,
        timestamp,
        structureId,
      };

      setNotifications((prev) => [item, ...prev].slice(0, 20));
      setToasts((prev) => [item, ...prev].slice(0, 3));

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== item.id));
      }, 4500);

      if (
        browserNotifEnabled &&
        typeof window !== 'undefined' &&
        'Notification' in window &&
        window.Notification.permission === 'granted'
      ) {
        try {
          new window.Notification(`StructLab · ${item.title}`, {
            body: item.message,
          });
        } catch {
          // Ignore browser restriction errors inside embedded iframes
        }
      }
    },
    [browserNotifEnabled, language]
  );

  const currentStep = steps[stepIndex] ?? steps[0];

  // Fire significant event notification when step changes
  useEffect(() => {
    const key = `${runIdRef.current}-${stepIndex}`;
    if (currentStep?.significantEvent && notifiedStepRef.current !== key) {
      notifiedStepRef.current = key;
      dispatchNotification(currentStep.significantEvent, activeStructure);
    }
  }, [stepIndex, currentStep, activeStructure, dispatchNotification]);

  // Auto-playback interval
  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const delay = Math.round(900 / playbackSpeed);
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length, playbackSpeed]);

  const handleSelectStructure = (id: DataStructureId) => {
    setActiveView('learning');
    runIdRef.current += 1;
    notifiedStepRef.current = '';
    setIsPlaying(false);
    setActiveStructure(id);
    setSteps([getInitialIdleStep(id)]);
    setStepIndex(0);
  };

  const handleResetStructure = () => {
    runIdRef.current += 1;
    notifiedStepRef.current = '';
    setIsPlaying(false);
    setSteps([getInitialIdleStep(activeStructure)]);
    setStepIndex(0);
    dispatchNotification(
      {
        title: { id: 'Simulasi Diatur Ulang', en: 'Simulation Reset' },
        message: {
          id: `Struktur ${CURRICULUM[activeStructure].name.id} dikembalikan ke kondisi awal.`,
          en: `${CURRICULUM[activeStructure].name.en} restored to initial state.`,
        },
        level: 'info',
      },
      activeStructure
    );
  };

  const handleRunOperation = (
    op: string,
    payload?: { value?: number; index?: number; from?: string; to?: string }
  ) => {
    const baseState = currentStep.state;
    const val = payload?.value ?? 10;
    const idx = payload?.index ?? 0;
    let generated: SimulationStep[] = [];

    switch (activeStructure) {
      case 'array': {
        const st = baseState as ArrayState;
        if (op === 'insertAt') generated = generateArrayInsertAtSteps(st, idx, val);
        else if (op === 'search') generated = generateArraySearchSteps(st, val);
        else if (op === 'deleteAt') generated = generateArrayDeleteAtSteps(st, idx);
        else if (op === 'access') generated = generateArrayAccessSteps(st, idx);
        break;
      }
      case 'linked-list': {
        const st = baseState as LinkedListState;
        if (op === 'append') generated = generateLinkedListAppendSteps(st, val);
        else if (op === 'search') generated = generateLinkedListSearchSteps(st, val);
        else if (op === 'delete') generated = generateLinkedListDeleteSteps(st, val);
        break;
      }
      case 'stack': {
        const st = baseState as StackState;
        if (op === 'push') generated = generateStackPushSteps(st, val);
        else if (op === 'pop') generated = generateStackPopSteps(st);
        else if (op === 'peek') generated = generateStackPeekSteps(st);
        break;
      }
      case 'queue': {
        const st = baseState as QueueState;
        if (op === 'enqueue') generated = generateQueueEnqueueSteps(st, val);
        else if (op === 'dequeue') generated = generateQueueDequeueSteps(st);
        break;
      }
      case 'tree': {
        const st = baseState as TreeState;
        if (op === 'insert') generated = generateTreeInsertSteps(st, val);
        else if (op === 'search') generated = generateTreeSearchSteps(st, val);
        else if (op === 'inorder') generated = generateTreeInorderSteps(st);
        break;
      }
      case 'graph': {
        const st = baseState as GraphState;
        const from = payload?.from ?? 'A';
        const to = payload?.to ?? 'F';
        if (op === 'bfs') generated = generateGraphTraversalSteps(st, from, 'bfs');
        else if (op === 'dfs') generated = generateGraphTraversalSteps(st, from, 'dfs');
        else if (op === 'addEdge') generated = generateGraphAddEdgeSteps(st, from, to, val);
        break;
      }
    }

    if (generated.length > 0) {
      runIdRef.current += 1;
      notifiedStepRef.current = '';
      setSteps(generated);
      setStepIndex(0);
      setIsPlaying(generated.length > 1);
    }
  };

  const handleToggleBrowserNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserNotifPermission('unsupported');
      return;
    }

    if (window.Notification.permission === 'granted') {
      const nextVal = !browserNotifEnabled;
      setBrowserNotifEnabled(nextVal);
      localStorage.setItem('structlab_browser_push', String(nextVal));
      dispatchNotification(
        {
          title: nextVal
            ? { id: 'Push Browser Diaktifkan', en: 'Browser Push Enabled' }
            : { id: 'Push Browser Dijeda', en: 'Browser Push Paused' },
          message: nextVal
            ? {
                id: 'Anda akan menerima notifikasi browser saat pembaruan data signifikan terjadi.',
                en: 'You will receive browser alerts on significant data updates.',
              }
            : {
                id: 'Notifikasi tetap tampil sebagai toast di dalam aplikasi.',
                en: 'Notifications will remain active as in-app toasts.',
              },
          level: 'info',
        },
        activeStructure
      );
      return;
    }

    try {
      const result = await window.Notification.requestPermission();
      setBrowserNotifPermission(result);
      if (result === 'granted') {
        setBrowserNotifEnabled(true);
        localStorage.setItem('structlab_browser_push', 'true');
        dispatchNotification(
          {
            title: { id: 'Push Browser Aktif', en: 'Browser Push Active' },
            message: {
              id: 'Izin notifikasi diberikan! Anda siap menerima pembaruan simulasi real-time.',
              en: 'Permission granted! Real-time simulation alerts are enabled.',
            },
            level: 'success',
          },
          activeStructure
        );
      } else {
        dispatchNotification(
          {
            title: { id: 'Izin Notifikasi Ditolak', en: 'Notification Permission Denied' },
            message: {
              id: 'Notifikasi tetap tersedia melalui toast in-app dan panel riwayat.',
              en: 'Alerts remain active via in-app toasts and the history panel.',
            },
            level: 'warning',
          },
          activeStructure
        );
      }
    } catch {
      // Fallback safely to in-app toast
    }
  };

  const quizScores = useMemo(() => {
    const scores = {} as Record<DataStructureId, number>;
    for (const id of TOPIC_ORDER) {
      scores[id] = CURRICULUM[id].quizzes.filter(
        (q) => quizAnswers[q.id] === q.correctIndex
      ).length;
    }
    return scores;
  }, [quizAnswers]);

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => {
      const updated = { ...prev, [questionId]: optionIndex };
      const topic = CURRICULUM[activeStructure];
      const newScore = topic.quizzes.filter(
        (q) => updated[q.id] === q.correctIndex
      ).length;

      if (newScore === topic.quizzes.length) {
        dispatchNotification(
          {
            title: {
              id: `Topik ${topic.name.id} Tuntas!`,
              en: `${topic.name.en} Mastered!`,
            },
            message: {
              id: `Selamat! Anda menjawab benar semua ${newScore}/${topic.quizzes.length} pertanyaan kuis.`,
              en: `Awesome! You answered all ${newScore}/${topic.quizzes.length} quiz questions correctly.`,
            },
            level: 'success',
          },
          activeStructure
        );
      }
      return updated;
    });
  };

  const handleResetTopicQuiz = (structureId: DataStructureId) => {
    setQuizAnswers((prev) => {
      const next = { ...prev };
      for (const q of CURRICULUM[structureId].quizzes) {
        delete next[q.id];
      }
      return next;
    });
  };

  const scrollToSimulation = () => {
    document.getElementById('simulasi')?.scrollIntoView({ behavior: 'smooth' });
  };

  const elementCount = countElements(activeStructure, currentStep.state);

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 dark:bg-[#0B0E11] dark:text-[#F3F4F6]">
      {/* Responsive Dashboard Sidebar */}
      <DashboardSidebar
        language={language}
        themeMode={themeMode}
        activeStructure={activeStructure}
        activeView={activeView}
        elementCount={elementCount}
        activeComplexity={currentStep.activeComplexity}
        quizScores={quizScores}
        notifications={notifications}
        browserNotifPermission={browserNotifPermission}
        browserNotifEnabled={browserNotifEnabled}
        isOpenMobile={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSelectStructure={handleSelectStructure}
        onSelectView={setActiveView}
        onChangeLanguage={setLanguage}
        onChangeTheme={setThemeMode}
        onToggleBrowserNotifications={handleToggleBrowserNotifications}
        onClearNotifications={() => setNotifications([])}
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          language={language}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onJumpToSim={scrollToSimulation}
        />

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 pb-16">
          {activeView === 'comparison' ? (
            <StructureComparison language={language} />
          ) : (
            <>
          <HeroSection
            language={language}
            activeStructure={activeStructure}
            onTrySimulation={scrollToSimulation}
          />

          <StructureSelectorGrid
            language={language}
            activeStructure={activeStructure}
            quizScores={quizScores}
            onSelectStructure={(id) => {
              handleSelectStructure(id);
              scrollToSimulation();
            }}
          />

          <SimulationStage
            language={language}
            activeStructure={activeStructure}
            currentStep={currentStep}
            stepIndex={stepIndex}
            totalSteps={steps.length}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            onNextStep={() => {
              setIsPlaying(false);
              setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
            }}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            onChangeSpeed={setPlaybackSpeed}
            onRunOperation={handleRunOperation}
            onResetStructure={handleResetStructure}
          />

          <LearningDeck
            language={language}
            activeStructure={activeStructure}
            currentStep={currentStep}
            selectedAnswers={quizAnswers}
            onSelectQuizAnswer={handleSelectQuizAnswer}
            onResetTopicQuiz={handleResetTopicQuiz}
          />
            </>
          )}
        </main>

        {/* Quiet Footer */}
        <footer className="border-t border-slate-200 dark:border-white/[0.06] py-6 px-4 sm:px-8 text-xs text-slate-500 dark:text-slate-400">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <span>
              StructLab ·{' '}
              {language === 'id'
                ? 'Platform Pembelajaran Struktur Data Interaktif'
                : 'Interactive Data Structures Learning Platform'}
            </span>
            <span>
              {language === 'id'
                ? 'Array · Linked List · Stack · Queue · Tree · Graph'
                : 'Array · Linked List · Stack · Queue · Tree · Graph'}
            </span>
          </div>
        </footer>
      </div>

      {/* Real-time In-App Toast Notifications */}
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
