'use client';

import React, { useMemo, useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DAFTAR_KELAS } from '@/lib/data';
import { AbsensiStatus, KelasName, WaktuUbudiyah } from '@/types';

const STATUS_OPTIONS: { code: AbsensiStatus; label: string; active: string }[] = [
  { code: 'HADIR', label: 'Hadir', active: 'bg-emerald-600 text-white border-emerald-600' },
  { code: 'SAKIT', label: 'Sakit', active: 'bg-amber-500 text-white border-amber-500' },
  { code: 'IZIN', label: 'Izin', active: 'bg-sky-600 text-white border-sky-600' },
  { code: 'ALFA', label: 'Alfa', active: 'bg-red-600 text-white border-red-600' },
];

export default function JurnalUbudiyahPage() {
  const { santriByKelas, user, showToast, ubudiyahAbsensi, setUbudiyahAbsensi } =
    useApp();

  const [selectedKelas, setSelectedKelas] = useState<KelasName>('X MANPK');
  const [waktu, setWaktu] = useState<WaktuUbudiyah>('SUBUH');
  const [tanggal, setTanggal] = useState('2026-12-08');

  const daftarSantri = useMemo(
    () => santriByKelas[selectedKelas].filter((s) => s.nama.trim() !== ''),
    [santriByKelas, selectedKelas]
  );

  const handleStatusChange = (nis: string, status: AbsensiStatus) => {
    setUbudiyahAbsensi((prev) => ({
      ...prev,
      [`${selectedKelas}-${waktu}-${nis}`]: status,
    }));
  };

  const getStatus = (nis: string): AbsensiStatus =>
    ubudiyahAbsensi[`${selectedKelas}-${waktu}-${nis}`] || 'HADIR';

  const handleSimpan = () => {
    showToast(
      `Presensi Jama'ah ${waktu} kelas ${selectedKelas} (${tanggal}) berhasil disimpan oleh ${user?.username ?? 'Petugas'}!`
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Jurnal Ubudiyah (Jama&apos;ah)
          </h1>
          <p className="text-sm text-slate-500">
            Presensi sholat berjama&apos;ah Subuh &amp; Maghrib santri Ma&apos;had Putra.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-sky-100 text-sky-800 self-start">
          Petugas: {user?.label}
        </span>
      </div>

      {/* Filter Kontrol */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Tanggal
          </label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full p-2.5 text-sm border border-slate-300 rounded-xl"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Waktu Jama&apos;ah
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['SUBUH', 'MAGHRIB'] as WaktuUbudiyah[]).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWaktu(w)}
                className={`py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  waktu === w
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Pilih Kelas
          </label>
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value as KelasName)}
            className="w-full p-2.5 text-sm border border-slate-300 rounded-xl bg-white font-medium"
          >
            {DAFTAR_KELAS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabel Presensi */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
                <th className="p-3.5 w-12">No</th>
                <th className="p-3.5">NIS</th>
                <th className="p-3.5">Nama Santri</th>
                <th className="p-3.5 text-center">Keterangan Kehadiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {daftarSantri.map((santri, idx) => {
                const currentStatus = getStatus(santri.nis);
                return (
                  <tr key={santri.nis || idx} className="hover:bg-slate-50">
                    <td className="p-3.5 font-medium text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="p-3.5 font-mono text-xs text-slate-600">
                      {santri.nis}
                    </td>
                    <td className="p-3.5 font-semibold text-slate-800">
                      {santri.nama}
                    </td>
                    <td className="p-3.5">
                      <div className="flex flex-wrap justify-center gap-1.5">
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() =>
                              handleStatusChange(santri.nis, opt.code)
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                              currentStatus === opt.code
                                ? opt.active
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={handleSimpan}
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Presensi {waktu}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
