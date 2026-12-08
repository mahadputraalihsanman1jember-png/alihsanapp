'use client';

import React, { useMemo, useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { DAFTAR_KELAS, DATA_KURIKULUM } from '@/lib/data';
import { AbsensiStatus, KelasName, SesiTarbiyah } from '@/types';

const STATUS_OPTIONS: { code: AbsensiStatus; label: string; active: string }[] = [
  { code: 'HADIR', label: 'Hadir', active: 'bg-emerald-600 text-white border-emerald-600' },
  { code: 'SAKIT', label: 'Sakit', active: 'bg-amber-500 text-white border-amber-500' },
  { code: 'IZIN', label: 'Izin', active: 'bg-sky-600 text-white border-sky-600' },
  { code: 'ALFA', label: 'Alfa', active: 'bg-red-600 text-white border-red-600' },
];

export default function JurnalTarbiyahPage() {
  const { santriByKelas, user, showToast, tarbiyahAbsensi, setTarbiyahAbsensi } =
    useApp();

  const [selectedKelas, setSelectedKelas] = useState<KelasName>('X MANPK');
  const [sesi, setSesi] = useState<SesiTarbiyah>('Diniyah Malam 1');
  const [materi, setMateri] = useState('');

  const daftarSantri = useMemo(
    () => santriByKelas[selectedKelas].filter((s) => s.nama.trim() !== ''),
    [santriByKelas, selectedKelas]
  );

  const kurikulumKelas = DATA_KURIKULUM[selectedKelas];

  const handleStatusChange = (nis: string, status: AbsensiStatus) => {
    setTarbiyahAbsensi((prev) => ({
      ...prev,
      [`${selectedKelas}-${sesi}-${nis}`]: status,
    }));
  };

  const getStatus = (nis: string): AbsensiStatus =>
    tarbiyahAbsensi[`${selectedKelas}-${sesi}-${nis}`] || 'HADIR';

  const handleSimpan = () => {
    showToast(
      `Jurnal Tarbiyah (${sesi}) kelas ${selectedKelas} & capaian pembelajaran tersimpan!`
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Jurnal Tarbiyah (Diniyah Malam)
          </h1>
          <p className="text-sm text-slate-500">
            Presensi kehadiran &amp; capaian pembelajaran Diniyah Malam 1 dan 2.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 self-start">
          Pengajar: {user?.label}
        </span>
      </div>

      {/* Filter & Target Kurikulum */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Sesi Pembelajaran
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Diniyah Malam 1', 'Diniyah Malam 2'] as SesiTarbiyah[]).map(
                  (s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSesi(s)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        sesi === s
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {s}
                    </button>
                  )
                )}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Kelas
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

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Capaian Pembelajaran / Materi Hari Ini
            </label>
            <input
              type="text"
              value={materi}
              onChange={(e) => setMateri(e.target.value)}
              placeholder="Contoh: Setoran Hadis Arbain ke-5 & Bab Thoharoh..."
              className="w-full p-2.5 text-sm border border-slate-300 rounded-xl"
            />
          </div>
        </div>

        {/* Kartu Acuan Kurikulum Kelas */}
        <div className="bg-emerald-900 text-white p-4 rounded-2xl shadow-sm">
          <div className="text-xs font-bold uppercase text-amber-300 tracking-wider">
            Target Kurikulum {selectedKelas}
          </div>
          <div className="mt-2 space-y-2 text-xs">
            <div>
              <span className="font-semibold text-emerald-200 block">
                Semester 1:
              </span>
              <ul className="list-disc list-inside text-emerald-50 mt-0.5 space-y-0.5">
                {kurikulumKelas.sem1.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Kehadiran Santri */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-xs uppercase text-slate-600">
                <th className="p-3.5 w-12">No</th>
                <th className="p-3.5">Nama Santri</th>
                <th className="p-3.5 text-center">Kehadiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {daftarSantri.map((santri, idx) => {
                const currentStatus = getStatus(santri.nis);
                return (
                  <tr key={santri.nis || idx} className="hover:bg-slate-50">
                    <td className="p-3.5 text-slate-500">{idx + 1}</td>
                    <td className="p-3.5 font-semibold text-slate-800">
                      {santri.nama}
                      <span className="block text-[11px] font-mono font-normal text-slate-400">
                        NIS: {santri.nis}
                      </span>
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
            <span>Simpan Jurnal Tarbiyah</span>
          </button>
        </div>
      </div>
    </div>
  );
}
