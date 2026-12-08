'use client';

import React, { useState } from 'react';
import { DAFTAR_KELAS, DATA_KURIKULUM } from '@/lib/data';
import { SemesterKey } from '@/types';

export default function KurikulumPage() {
  const [semester, setSemester] = useState<SemesterKey>('sem1');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Kurikulum Pembelajaran Ma&apos;had
          </h1>
          <p className="text-sm text-slate-500">
            Target Capaian Pembelajaran TP 2026/2027 untuk masing-masing kelas.
          </p>
        </div>

        <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm self-start">
          <button
            type="button"
            onClick={() => setSemester('sem1')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              semester === 'sem1'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Semester 1
          </button>
          <button
            type="button"
            onClick={() => setSemester('sem2')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              semester === 'sem2'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Semester 2
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DAFTAR_KELAS.map((kelas) => (
          <div
            key={kelas}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="bg-emerald-900 text-white px-4 py-3 flex justify-between items-center">
              <span className="font-bold text-sm">{kelas}</span>
              <span className="text-[11px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full">
                {semester === 'sem1' ? 'Semester 1' : 'Semester 2'}
              </span>
            </div>
            <div className="p-4">
              <ul className="space-y-2.5">
                {DATA_KURIKULUM[kelas][semester].map((target, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="font-medium">{target}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
