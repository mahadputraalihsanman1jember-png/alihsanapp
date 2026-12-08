'use client';

import React, { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { DAFTAR_KELAS } from '@/lib/data';
import { KelasName, PelanggaranEntry } from '@/types';

export default function JurnalPelanggaranPage() {
  const { santriByKelas, pelanggaranList, setPelanggaranList, showToast } =
    useApp();

  const [tanggal, setTanggal] = useState('2026-12-08');
  const [kelas, setKelas] = useState<KelasName>('X MANPK');
  const [namaSantri, setNamaSantri] = useState('');
  const [pelanggaran, setPelanggaran] = useState('');
  const [poin, setPoin] = useState<number>(5);

  const daftarSantri = useMemo(
    () => santriByKelas[kelas].filter((s) => s.nama.trim() !== ''),
    [santriByKelas, kelas]
  );

  const handleTambah = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const targetNama = namaSantri || daftarSantri[0]?.nama || 'Santri';
    const numericPoin = Number(poin);
    const newEntry: PelanggaranEntry = {
      id: Date.now(),
      tanggal,
      kelas,
      nama: targetNama,
      pelanggaran,
      poin: numericPoin,
    };
    setPelanggaranList((prev) => [newEntry, ...prev]);
    setPelanggaran('');
    setPoin(5);
    showToast(
      `Pelanggaran untuk ${targetNama} (+${numericPoin} poin) berhasil dicatat.`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Tata Tertib &amp; Jurnal Pelanggaran
        </h1>
        <p className="text-sm text-slate-500">
          Pencatatan kedisiplinan santri oleh Guru Internal Ma&apos;had.
        </p>
      </div>

      {/* Form Input Pelanggaran */}
      <form
        onSubmit={handleTambah}
        className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Tanggal
            </label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full p-2.5 text-sm border border-slate-300 rounded-xl"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Kelas
            </label>
            <select
              value={kelas}
              onChange={(e) => {
                setKelas(e.target.value as KelasName);
                setNamaSantri('');
              }}
              className="w-full p-2.5 text-sm border border-slate-300 rounded-xl bg-white"
            >
              {DAFTAR_KELAS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Nama Santri
            </label>
            <select
              value={namaSantri}
              onChange={(e) => setNamaSantri(e.target.value)}
              className="w-full p-2.5 text-sm border border-slate-300 rounded-xl bg-white"
            >
              {daftarSantri.map((s) => (
                <option key={s.nis || s.no} value={s.nama}>
                  {s.nama} ({s.nis})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Poin Pelanggaran
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={poin}
              onChange={(e) => setPoin(Number(e.target.value))}
              className="w-full p-2.5 text-sm border border-slate-300 rounded-xl font-bold text-red-600"
              required
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={pelanggaran}
            onChange={(e) => setPelanggaran(e.target.value)}
            placeholder="Deskripsi pelanggaran tata tertib..."
            className="flex-1 p-2.5 text-sm border border-slate-300 rounded-xl"
            required
          />
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm cursor-pointer shrink-0"
          >
            + Catat Pelanggaran
          </button>
        </div>
      </form>

      {/* Tabel Riwayat Pelanggaran */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5">Kelas</th>
                <th className="p-3.5">Nama Santri</th>
                <th className="p-3.5">Pelanggaran</th>
                <th className="p-3.5 text-center">Poin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {pelanggaranList.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="p-3.5 text-slate-600 font-mono text-xs">
                    {item.tanggal}
                  </td>
                  <td className="p-3.5 font-semibold text-emerald-800">
                    {item.kelas}
                  </td>
                  <td className="p-3.5 font-semibold text-slate-800">
                    {item.nama}
                  </td>
                  <td className="p-3.5 text-slate-600">{item.pelanggaran}</td>
                  <td className="p-3.5 text-center">
                    <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-bold text-xs">
                      +{item.poin}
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
