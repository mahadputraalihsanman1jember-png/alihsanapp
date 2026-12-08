'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Users } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DATA_GURU } from '@/lib/data';

export default function DashboardPage() {
  const { santriByKelas, pelanggaranList } = useApp();

  const totalSantriTerdaftar = useMemo(() => {
    let count = 0;
    Object.values(santriByKelas).forEach((list) => {
      count += list.filter((s) => s.nama.trim() !== '').length;
    });
    return count;
  }, [santriByKelas]);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-900 to-teal-800 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider bg-amber-400/20 text-amber-300 px-2.5 py-1 rounded-full">
              Tahun Pelajaran 2026/2027
            </span>
            <h1 className="text-2xl md:text-3xl font-bold mt-2">
              Ahlan Wa Sahlan, Dewan Asatidz
            </h1>
            <p className="text-emerald-100 text-sm mt-1">
              Sistem Monitoring Terpadu Ma&apos;had Putra Al-Ihsan MAN 1 Jember
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-3.5 rounded-xl border border-white/15 text-right">
            <div className="text-xs text-emerald-200">Pengasuh Ma&apos;had</div>
            <div className="font-bold text-amber-300">
              {DATA_GURU.pengasuh.nama}
            </div>
          </div>
        </div>
      </div>

      {/* Kartu Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">
            Santri Terinput
          </div>
          <div className="text-2xl font-bold text-emerald-800 mt-1">
            {totalSantriTerdaftar}{' '}
            <span className="text-xs font-normal text-slate-400">
              / 240 Kapasitas
            </span>
          </div>
          <Link
            href="/data-master"
            className="inline-block text-xs text-emerald-700 font-semibold mt-3 hover:underline"
          >
            Kelola 40 slot/kelas &rarr;
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">
            Jama&apos;ah Hari Ini
          </div>
          <div className="text-2xl font-bold text-sky-700 mt-1">96.4%</div>
          <Link
            href="/ubudiyah"
            className="inline-block text-xs text-sky-700 font-semibold mt-3 hover:underline"
          >
            Buka Jurnal Ubudiyah &rarr;
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">
            Diniyah Malam
          </div>
          <div className="text-2xl font-bold text-amber-600 mt-1">94.8%</div>
          <Link
            href="/tarbiyah"
            className="inline-block text-xs text-amber-700 font-semibold mt-3 hover:underline"
          >
            Buka Jurnal Tarbiyah &rarr;
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 uppercase">
            Catatan Pelanggaran
          </div>
          <div className="text-2xl font-bold text-red-600 mt-1">
            {pelanggaranList.length} Kasus
          </div>
          <Link
            href="/pelanggaran"
            className="inline-block text-xs text-red-600 font-semibold mt-3 hover:underline"
          >
            Input Pelanggaran &rarr;
          </Link>
        </div>
      </div>

      {/* Ringkasan Wali Santri (Dewan Murobbi) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-700" />
          <span>Dewan Murobbi (Wali Santri Per Kelas)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {DATA_GURU.murobbi.map((m) => (
            <div
              key={m.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center"
            >
              <div>
                <div className="text-xs font-bold text-emerald-800">
                  {m.kelas}
                </div>
                <div className="text-sm font-semibold text-slate-700">
                  {m.nama}
                </div>
              </div>
              <span className="text-[11px] px-2 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-medium">
                {santriByKelas[m.kelas].filter((s) => s.nama.trim() !== '').length}{' '}
                Santri
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
