'use client';

import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DATA_GRAFIK_MENTORING } from '@/lib/data';
import { PeriodeGrafik } from '@/types';

const PERIODE_OPTIONS: { id: PeriodeGrafik; label: string }[] = [
  { id: 'mingguan', label: 'Mingguan' },
  { id: 'bulanan', label: 'Bulanan' },
  { id: 'semester', label: 'Semester' },
];

export default function GrafikMentoringPage() {
  const [periode, setPeriode] = useState<PeriodeGrafik>('mingguan');
  const data = DATA_GRAFIK_MENTORING[periode];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Grafik &amp; Tabel Mentoring
          </h1>
          <p className="text-sm text-slate-500">
            Rekapitulasi perkembangan Ubudiyah, Tarbiyah, Capaian Pembelajaran
            &amp; Pelanggaran per kelas.
          </p>
        </div>

        {/* Filter Periode */}
        <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm self-start">
          {PERIODE_OPTIONS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriode(p.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                periode === p.id
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grafik Visual */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wider">
          Persentase Kehadiran &amp; Capaian Pembelajaran ({periode})
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="kelas" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="ubudiyah"
                name="Ubudiyah (%)"
                fill="#047857"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="tarbiyah"
                name="Tarbiyah (%)"
                fill="#d97706"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="capaian"
                name="Capaian Kitab/Qur'an (%)"
                fill="#0284c7"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabel Rekapitulasi Angka */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
                <th className="p-3.5">Kelas</th>
                <th className="p-3.5 text-center">Ubudiyah (%)</th>
                <th className="p-3.5 text-center">Tarbiyah (%)</th>
                <th className="p-3.5 text-center">Capaian Pembelajaran (%)</th>
                <th className="p-3.5 text-center">Total Poin Pelanggaran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {data.map((row) => (
                <tr key={row.kelas} className="hover:bg-slate-50">
                  <td className="p-3.5 font-bold text-slate-800">
                    {row.kelas}
                  </td>
                  <td className="p-3.5 text-center font-semibold text-emerald-700">
                    {row.ubudiyah}%
                  </td>
                  <td className="p-3.5 text-center font-semibold text-amber-600">
                    {row.tarbiyah}%
                  </td>
                  <td className="p-3.5 text-center font-semibold text-sky-700">
                    {row.capaian}%
                  </td>
                  <td className="p-3.5 text-center">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        row.pelanggaran === 0
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {row.pelanggaran} Poin
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
