'use client';

import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DAFTAR_KELAS, DATA_GURU } from '@/lib/data';
import { KelasName } from '@/types';

export default function DataMasterPage() {
  const { santriByKelas, setSantriByKelas, showToast } = useApp();
  const [selectedKelas, setSelectedKelas] = useState<KelasName>('X MANPK');

  const handleSantriChange = (
    index: number,
    field: 'nis' | 'nama',
    value: string
  ) => {
    setSantriByKelas((prev) => {
      const updatedList = [...prev[selectedKelas]];
      updatedList[index] = { ...updatedList[index], [field]: value };
      return { ...prev, [selectedKelas]: updatedList };
    });
  };

  const handleSaveSantri = () => {
    const terisi = santriByKelas[selectedKelas].filter(
      (s) => s.nama.trim() !== ''
    ).length;
    showToast(
      `Data ${terisi} santri pada kelas ${selectedKelas} berhasil disimpan!`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Data Guru &amp; Santri Ma&apos;had
        </h1>
        <p className="text-sm text-slate-500">
          Struktur Dewan Asatidz, Dewan Murobbi, dan input manual 40 slot santri
          per kelas.
        </p>
      </div>

      {/* Struktur Dewan Guru */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-emerald-900 text-sm uppercase tracking-wider mb-3">
            Pengasuh &amp; Dewan Asatidz
          </h3>
          <div className="space-y-2 text-sm">
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <div className="text-xs text-amber-800 font-semibold">
                Pengasuh Ma&apos;had
              </div>
              <div className="font-bold text-slate-900">
                {DATA_GURU.pengasuh.nama}
              </div>
            </div>
            {DATA_GURU.asatidz.map((a) => (
              <div
                key={a.id}
                className="flex justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <span className="font-semibold text-slate-800">{a.nama}</span>
                <span className="text-xs text-slate-500">{a.tugas}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-emerald-900 text-sm uppercase tracking-wider mb-3">
            Dewan Murobbi (Wali Santri)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {DATA_GURU.murobbi.map((m) => (
              <div
                key={m.id}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="text-xs font-bold text-emerald-700">
                  {m.kelas}
                </div>
                <div className="font-semibold text-slate-800">{m.nama}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Manajemen 40 Kolom Santri Per Kelas */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-emerald-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base">
              Input Data Santri (40 Slot Per Kelas)
            </h3>
            <p className="text-xs text-emerald-300">
              Pilih kelas untuk mengisi NIS dan Nama Santri secara manual.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSaveSantri}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-emerald-950 px-4 py-2 rounded-xl text-xs font-bold shadow cursor-pointer self-start"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Data {selectedKelas}</span>
          </button>
        </div>

        {/* Tab Kelas */}
        <div className="flex overflow-x-auto bg-slate-100 border-b border-slate-200 p-2 gap-1.5">
          {DAFTAR_KELAS.map((kelas) => (
            <button
              key={kelas}
              type="button"
              onClick={() => setSelectedKelas(kelas)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedKelas === kelas
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-200'
              }`}
            >
              {kelas}
            </button>
          ))}
        </div>

        {/* 40 Baris Input */}
        <div className="max-h-[450px] overflow-y-auto divide-y divide-slate-100">
          {santriByKelas[selectedKelas].map((slot, idx) => (
            <div
              key={slot.no}
              className="grid grid-cols-12 gap-2 p-2.5 items-center hover:bg-slate-50 text-sm"
            >
              <div className="col-span-2 sm:col-span-1 text-center font-bold text-slate-400 text-xs">
                #{slot.no}
              </div>
              <div className="col-span-4 sm:col-span-3">
                <input
                  type="text"
                  value={slot.nis}
                  onChange={(e) =>
                    handleSantriChange(idx, 'nis', e.target.value)
                  }
                  placeholder="NIS..."
                  className="w-full p-2 text-xs font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div className="col-span-6 sm:col-span-8">
                <input
                  type="text"
                  value={slot.nama}
                  onChange={(e) =>
                    handleSantriChange(idx, 'nama', e.target.value)
                  }
                  placeholder={`Nama lengkap santri ke-${slot.no}...`}
                  className="w-full p-2 text-xs font-medium border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
