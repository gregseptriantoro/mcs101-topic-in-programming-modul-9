import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import { CURRICULUM } from '../data/curriculum';
import {
  ArrayState,
  DataStructureId,
  GraphState,
  Language,
  LinkedListState,
  QueueState,
  SimulationStep,
  StackState,
  TreeState,
} from '../types/simulation';
import { ArrayVisualizer } from './visualizers/ArrayVisualizer';
import { GraphVisualizer } from './visualizers/GraphVisualizer';
import { LinkedListVisualizer } from './visualizers/LinkedListVisualizer';
import { QueueVisualizer } from './visualizers/QueueVisualizer';
import { StackVisualizer } from './visualizers/StackVisualizer';
import { TreeVisualizer } from './visualizers/TreeVisualizer';

interface Props {
  language: Language;
  activeStructure: DataStructureId;
  currentStep: SimulationStep;
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  playbackSpeed: number;
  onNextStep: () => void;
  onTogglePlay: () => void;
  onChangeSpeed: (speed: number) => void;
  onRunOperation: (op: string, payload?: { value?: number; index?: number; from?: string; to?: string }) => void;
  onResetStructure: () => void;
}

export function SimulationStage({
  language,
  activeStructure,
  currentStep,
  stepIndex,
  totalSteps,
  isPlaying,
  playbackSpeed,
  onNextStep,
  onTogglePlay,
  onChangeSpeed,
  onRunOperation,
  onResetStructure,
}: Props) {
  const topic = CURRICULUM[activeStructure];

  // Controlled operation inputs
  const [nodeValue, setNodeValue] = useState<string>('10');
  const [arrayIndex, setArrayIndex] = useState<string>('1');
  const [graphFrom, setGraphFrom] = useState<string>('A');
  const [graphTo, setGraphTo] = useState<string>('F');

  // Zoom & Pan state
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const clampZoom = (val: number) => Math.min(2.2, Math.max(0.4, Number(val.toFixed(2))));

  const handleZoomIn = () => setZoom((z) => clampZoom(z + 0.15));
  const handleZoomOut = () => setZoom((z) => clampZoom(z - 0.15));
  const handleResetViewport = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      setZoom((z) => clampZoom(z + delta));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const parsedValue = Number.isFinite(Number(nodeValue)) ? Math.round(Number(nodeValue)) : 10;
  const parsedIndex = Number.isFinite(Number(arrayIndex)) ? Math.max(0, Math.round(Number(arrayIndex))) : 0;

  const canStepForward = stepIndex < totalSteps - 1;

  const primaryBtnClass =
    'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#D9F99D] text-[#1A2E05] hover:bg-[#BEF264] dark:bg-[#C8FF4C] dark:text-[#0B0E11] dark:hover:bg-[#d6ff75] transition-colors whitespace-nowrap shrink-0 cursor-pointer';
  const secondaryBtnClass =
    'px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#1B212A] text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-[#232A36] transition-colors whitespace-nowrap shrink-0 cursor-pointer';
  const inputClass =
    'w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1117] text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#65A30D] dark:focus:ring-[#C8FF4C] tabular-nums';

  const renderControls = () => {
    switch (activeStructure) {
      case 'linked-list':
        return (
          <div className="flex flex-wrap items-end gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Nilai node' : 'Node value'}
              </span>
              <input
                type="number"
                value={nodeValue}
                onChange={(e) => setNodeValue(e.target.value)}
                className={inputClass}
              />
            </label>
            <button
              type="button"
              onClick={() => onRunOperation('append', { value: parsedValue })}
              className={primaryBtnClass}
            >
              {language === 'id' ? 'Tambah di akhir' : 'Append tail'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('search', { value: parsedValue })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Cari nilai' : 'Search value'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('delete', { value: parsedValue })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Hapus nilai' : 'Delete value'}
            </button>
            <button
              type="button"
              onClick={onResetStructure}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Atur ulang' : 'Reset'}
            </button>
          </div>
        );

      case 'array':
        return (
          <div className="flex flex-wrap items-end gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Nilai' : 'Value'}
              </span>
              <input
                type="number"
                value={nodeValue}
                onChange={(e) => setNodeValue(e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Indeks' : 'Index'}
              </span>
              <input
                type="number"
                min={0}
                max={7}
                value={arrayIndex}
                onChange={(e) => setArrayIndex(e.target.value)}
                className="w-20 px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1117] text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#65A30D] dark:focus:ring-[#C8FF4C] tabular-nums"
              />
            </label>
            <button
              type="button"
              onClick={() =>
                onRunOperation('insertAt', { value: parsedValue, index: parsedIndex })
              }
              className={primaryBtnClass}
            >
              {language === 'id' ? 'Sisip di indeks' : 'Insert at index'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('access', { index: parsedIndex })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Akses O(1)' : 'Access O(1)'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('search', { value: parsedValue })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Cari nilai' : 'Search'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('deleteAt', { index: parsedIndex })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Hapus indeks' : 'Delete index'}
            </button>
            <button
              type="button"
              onClick={onResetStructure}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Atur ulang' : 'Reset'}
            </button>
          </div>
        );

      case 'stack':
        return (
          <div className="flex flex-wrap items-end gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Nilai elemen' : 'Element value'}
              </span>
              <input
                type="number"
                value={nodeValue}
                onChange={(e) => setNodeValue(e.target.value)}
                className={inputClass}
              />
            </label>
            <button
              type="button"
              onClick={() => onRunOperation('push', { value: parsedValue })}
              className={primaryBtnClass}
            >
              Push
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('pop')}
              className={secondaryBtnClass}
            >
              Pop
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('peek')}
              className={secondaryBtnClass}
            >
              Peek
            </button>
            <button
              type="button"
              onClick={onResetStructure}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Atur ulang' : 'Reset'}
            </button>
          </div>
        );

      case 'queue':
        return (
          <div className="flex flex-wrap items-end gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Nilai elemen' : 'Element value'}
              </span>
              <input
                type="number"
                value={nodeValue}
                onChange={(e) => setNodeValue(e.target.value)}
                className={inputClass}
              />
            </label>
            <button
              type="button"
              onClick={() => onRunOperation('enqueue', { value: parsedValue })}
              className={primaryBtnClass}
            >
              Enqueue
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('dequeue')}
              className={secondaryBtnClass}
            >
              Dequeue
            </button>
            <button
              type="button"
              onClick={onResetStructure}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Atur ulang' : 'Reset'}
            </button>
          </div>
        );

      case 'tree':
        return (
          <div className="flex flex-wrap items-end gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Nilai node' : 'Node value'}
              </span>
              <input
                type="number"
                value={nodeValue}
                onChange={(e) => setNodeValue(e.target.value)}
                className={inputClass}
              />
            </label>
            <button
              type="button"
              onClick={() => onRunOperation('insert', { value: parsedValue })}
              className={primaryBtnClass}
            >
              {language === 'id' ? 'Sisipkan node' : 'Insert node'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('search', { value: parsedValue })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Cari nilai' : 'Search value'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('inorder')}
              className={secondaryBtnClass}
            >
              Inorder
            </button>
            <button
              type="button"
              onClick={onResetStructure}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Atur ulang' : 'Reset'}
            </button>
          </div>
        );

      case 'graph': {
        const graphState = currentStep.state as GraphState;
        const nodeIds = graphState.nodes.map((n) => n.id);
        return (
          <div className="flex flex-wrap items-end gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Simpul asal' : 'Start node'}
              </span>
              <select
                value={graphFrom}
                onChange={(e) => setGraphFrom(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1117] text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#65A30D] dark:focus:ring-[#C8FF4C]"
              >
                {nodeIds.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'id' ? 'Tujuan (Edge)' : 'Target (Edge)'}
              </span>
              <select
                value={graphTo}
                onChange={(e) => setGraphTo(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1117] text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#65A30D] dark:focus:ring-[#C8FF4C]"
              >
                {nodeIds.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => onRunOperation('bfs', { from: graphFrom })}
              className={primaryBtnClass}
            >
              {language === 'id' ? 'Jalankan BFS' : 'Run BFS'}
            </button>
            <button
              type="button"
              onClick={() => onRunOperation('dfs', { from: graphFrom })}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Jalankan DFS' : 'Run DFS'}
            </button>
            <button
              type="button"
              onClick={() =>
                onRunOperation('addEdge', {
                  from: graphFrom,
                  to: graphTo,
                  value: Math.max(1, Math.min(20, Math.abs(parsedValue))),
                })
              }
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Tambah Sisi' : 'Add Edge'}
            </button>
            <button
              type="button"
              onClick={onResetStructure}
              className={secondaryBtnClass}
            >
              {language === 'id' ? 'Atur ulang' : 'Reset'}
            </button>
          </div>
        );
      }
    }
  };

  const renderVisualizer = () => {
    switch (activeStructure) {
      case 'array':
        return (
          <ArrayVisualizer
            step={currentStep as SimulationStep<ArrayState>}
            language={language}
          />
        );
      case 'linked-list':
        return (
          <LinkedListVisualizer
            step={currentStep as SimulationStep<LinkedListState>}
            language={language}
          />
        );
      case 'stack':
        return (
          <StackVisualizer
            step={currentStep as SimulationStep<StackState>}
            language={language}
          />
        );
      case 'queue':
        return (
          <QueueVisualizer
            step={currentStep as SimulationStep<QueueState>}
            language={language}
          />
        );
      case 'tree':
        return (
          <TreeVisualizer
            step={currentStep as SimulationStep<TreeState>}
            language={language}
          />
        );
      case 'graph':
        return (
          <GraphVisualizer
            step={currentStep as SimulationStep<GraphState>}
            language={language}
          />
        );
    }
  };

  return (
    <section id="simulasi" className="py-8">
      {/* Section Header */}
      <div className="mb-5">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {topic.simTitle[language]}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {topic.simDesc[language]}
        </p>
      </div>

      {/* Main Simulation Console Box */}
      <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-4 sm:p-6">
        {/* Top Controls Bar */}
        <div className="pb-4 border-b border-slate-200 dark:border-white/[0.08] flex flex-wrap items-end justify-between gap-4">
          {renderControls()}

          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>{currentStep.activeOperation}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#4D7C0F] dark:text-[#C8FF4C]">
              {currentStep.activeComplexity}
            </span>
          </div>
        </div>

        {/* Interactive Zoom & Pan Canvas */}
        <div
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative mt-4 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50/70 dark:bg-[#0B0E11] sim-grid-bg min-h-[300px] sm:min-h-[340px] overflow-hidden flex items-center justify-center ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Floating Zoom & Pan Toolbar */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#161B22]/95 p-1 backdrop-blur-sm">
            <button
              type="button"
              onClick={handleZoomOut}
              title={language === 'id' ? 'Perkecil' : 'Zoom out'}
              aria-label={language === 'id' ? 'Perkecil' : 'Zoom out'}
              className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono font-medium text-slate-700 dark:text-slate-200 tabular-nums min-w-[46px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              title={language === 'id' ? 'Perbesar' : 'Zoom in'}
              aria-label={language === 'id' ? 'Perbesar' : 'Zoom in'}
              className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetViewport}
              title={language === 'id' ? 'Reset tampilan kanvas' : 'Reset zoom & pan'}
              aria-label={language === 'id' ? 'Reset tampilan kanvas' : 'Reset zoom & pan'}
              className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Subtle drag/zoom hint */}
          <div className="pointer-events-none absolute bottom-2.5 left-3 z-10 text-[11px] font-mono text-slate-400 dark:text-slate-500">
            {language === 'id'
              ? 'Seret untuk menggeser · Ctrl+Scroll atau tombol +/- untuk zoom'
              : 'Drag to pan · Ctrl+Scroll or +/- buttons to zoom'}
          </div>

          {/* Transformed Stage */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            className="transition-transform duration-75 ease-out will-change-transform"
          >
            {renderVisualizer()}
          </div>
        </div>

        {/* Bottom Playback & Live Step Narration Bar */}
        <div className="mt-4 pt-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onNextStep}
              disabled={!canStepForward}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#1B212A] text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-[#232A36] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <StepForward className="w-3.5 h-3.5" />
              <span>
                {language === 'id' ? 'Langkah berikutnya' : 'Next step'}
              </span>
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              disabled={!canStepForward && !isPlaying}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#1B212A] text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-[#232A36] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{language === 'id' ? 'Jeda' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {language === 'id' ? 'Putar otomatis' : 'Auto play'}
                  </span>
                </>
              )}
            </button>

            {/* Speed Selector */}
            <div className="inline-flex items-center rounded-lg border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-[#1B212A] p-0.5">
              {[0.5, 1, 2].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => onChangeSpeed(spd)}
                  className={`px-2 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                    playbackSpeed === spd
                      ? 'bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#C8FF4C] font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onResetStructure}
              aria-label={language === 'id' ? 'Reset data' : 'Reset data'}
              className="p-2 rounded-lg border border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Live Narration + Step Counter */}
          <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 min-w-0">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
              {stepIndex + 1}/{totalSteps}
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-white/15">
              ·
            </span>
            <p className="leading-snug">{currentStep.narration[language]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
