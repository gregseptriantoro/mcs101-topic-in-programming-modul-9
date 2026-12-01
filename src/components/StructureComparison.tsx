import { useState } from 'react';
import { ArrowDownUp, ArrowRight, Info, Search } from 'lucide-react';
import { COMPARISONS, COMPARISON_TABS, STRUCTURE_LABELS, type ComparisonOperation } from '../data/comparisons';
import type { Language } from '../types/simulation';

interface Props {
  language: Language;
}

export function StructureComparison({ language }: Props) {
  const [operation, setOperation] = useState<ComparisonOperation>('add');
  const selectedTab = COMPARISON_TABS.find((tab) => tab.id === operation)!;
  const rows = COMPARISONS[operation];

  return (
    <main className="comparison-page flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 pb-16 pt-8">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-lime-600/20 dark:border-lime-300/20 bg-lime-50 dark:bg-lime-300/[0.07] px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] text-lime-800 dark:text-lime-200">
          <ArrowDownUp className="w-3.5 h-3.5" />
          {language === 'id' ? 'PANDUAN MEMILIH STRUKTUR' : 'STRUCTURE SELECTION GUIDE'}
        </div>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          {language === 'id' ? 'Komparasi Struktur Data' : 'Data Structure Comparison'}
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {language === 'id'
            ? 'Bandingkan bagaimana enam struktur data menangani operasi yang umum. Perhatikan bahwa operasi native dan asumsi implementasi memengaruhi kompleksitas.'
            : 'Compare how six data structures handle common operations. Keep in mind that native operations and implementation assumptions affect complexity.'}
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-4 sm:p-6 mb-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label={language === 'id' ? 'Pilih operasi' : 'Choose operation'}>
          {COMPARISON_TABS.map((tab) => {
            const active = tab.id === operation;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setOperation(tab.id)}
                className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${active
                  ? 'border-lime-600 bg-lime-100 text-lime-950 dark:border-lime-300/50 dark:bg-lime-300/10 dark:text-lime-200'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#0D1117] dark:text-slate-300 dark:hover:border-white/20'}`}
              >
                {tab.label[language]}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-white/[0.06] p-4">
          <Info className="w-5 h-5 shrink-0 text-lime-700 dark:text-lime-300 mt-0.5" />
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedTab.description[language]}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-200 dark:border-white/[0.08]">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-lime-700 dark:text-lime-300" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {language === 'id' ? `Perbandingan operasi: ${selectedTab.label.id}` : `Operation comparison: ${selectedTab.label.en}`}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {language === 'id' ? 'Kompleksitas waktu untuk operasi yang ditampilkan.' : 'Time complexity for the operations shown.'}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-[#0D1117] text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-white/[0.08]">
                <th className="px-5 py-3 font-semibold">{language === 'id' ? 'Struktur Data' : 'Data Structure'}</th>
                <th className="px-5 py-3 font-semibold">{language === 'id' ? 'Operasi' : 'Operation'}</th>
                <th className="px-5 py-3 font-semibold whitespace-nowrap">{language === 'id' ? 'Rata-rata' : 'Average'}</th>
                <th className="px-5 py-3 font-semibold whitespace-nowrap">{language === 'id' ? 'Terburuk' : 'Worst case'}</th>
                <th className="px-5 py-3 font-semibold">{language === 'id' ? 'Mengapa / Catatan' : 'Why / Notes'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/[0.06]">
              {rows.map((row) => (
                <tr key={row.structureId} className="align-top hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-semibold text-sm text-slate-900 dark:text-white whitespace-nowrap">
                    {STRUCTURE_LABELS[row.structureId][language]}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700 dark:text-slate-300">
                    {row.action[language]}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-lime-800 dark:text-lime-300 whitespace-nowrap">
                    {row.average}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {row.worst}
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400 min-w-[240px]">
                    {row.explanation[language]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-200 dark:border-white/[0.08] px-5 py-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {language === 'id'
            ? 'Catatan: O(n) berarti waktu bertambah sebanding dengan jumlah elemen; O(log n) berarti jumlah langkah tumbuh secara logaritmik. Average/worst case bergantung pada representasi dan asumsi yang disebutkan di kolom catatan.'
            : 'Note: O(n) means time grows in proportion to the number of elements; O(log n) means the number of steps grows logarithmically. Average/worst case depends on the representation and assumptions stated in the notes column.'}
        </div>
      </section>

      <section className="mt-6 grid md:grid-cols-2 gap-4">
        <article className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5">
          <h3 className="font-bold text-slate-900 dark:text-white">{language === 'id' ? 'Add vs Insert' : 'Add vs Insert'}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {language === 'id'
              ? 'Add berarti menambahkan elemen melalui titik masuk alami struktur (misalnya Push pada Stack atau Enqueue pada Queue). Insert berarti menempatkan elemen pada posisi tertentu atau mengikuti aturan pengurutan. Karena itu, Stack dan Queue tidak memiliki Insert arbitrer sebagai operasi native.'
              : 'Add means adding an element through a structure’s natural entry point (for example, Push on a Stack or Enqueue on a Queue). Insert means placing an element at a particular position or according to an ordering rule. Therefore, Stack and Queue do not have arbitrary Insert as a native operation.'}
          </p>
        </article>
        <article className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11151B] p-5">
          <h3 className="font-bold text-slate-900 dark:text-white">{language === 'id' ? 'Pilih berdasarkan kebutuhan' : 'Choose based on your needs'}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {language === 'id'
              ? 'Pilih struktur data berdasarkan pola akses, urutan pemrosesan, hubungan antar-data, dan operasi yang paling sering dilakukan—bukan hanya berdasarkan satu angka Big-O.'
              : 'Choose a data structure based on access patterns, processing order, relationships between data, and the operations performed most often—not just one Big-O number.'}
          </p>
        </article>
      </section>

      <div className="mt-6 flex justify-end">
        <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-2">
          {language === 'id' ? 'Kembali ke pembelajaran' : 'Back to learning'} <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </main>
  );
}
