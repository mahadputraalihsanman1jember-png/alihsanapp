'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, BookOpen, Lock, User } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getDefaultRouteForRole } from '@/lib/data';

export default function LoginPortal() {
  const router = useRouter();
  const { user, isHydrated, login, quickLogin } = useApp();

  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (isHydrated && user) {
      router.replace(getDefaultRouteForRole(user.role));
    }
  }, [isHydrated, user, router]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError('');

    const result = login(loginUsername, loginPassword);
    if (result.ok && result.redirectTo) {
      router.push(result.redirectTo);
    } else if (result.error) {
      setLoginError(result.error);
    }
  };

  const handleQuickLogin = (u: string, p: string) => {
    setLoginUsername(u);
    setLoginPassword(p);
    setLoginError('');
    const redirectTo = quickLogin(u, p);
    if (redirectTo) {
      router.push(redirectTo);
    }
  };

  if (!isHydrated || user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 flex items-center justify-center p-4 font-sans">
        <div className="text-emerald-100 text-sm font-medium">
          Memuat Portal Ma&apos;had...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-emerald-100">
        {/* Header Portal */}
        <div className="bg-emerald-800 p-6 text-center text-white relative overflow-hidden">
          <div className="w-16 h-16 bg-amber-400/20 border-2 border-amber-400 rounded-2xl mx-auto flex items-center justify-center mb-3 shadow-inner">
            <BookOpen className="w-8 h-8 text-amber-300" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">AL-IHSAN APP</h1>
          <p className="text-emerald-200 text-xs mt-1 uppercase tracking-wider font-medium">
            Jurnal Santri Ma&apos;had Putra MAN 1 Jember
          </p>
        </div>

        {/* Form Login */}
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          {loginError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
              Username Pengguna
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="Contoh: Internal / Pengajar / OSIM"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
              Kata Sandi (Password)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Masukkan kata sandi..."
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 rounded-xl shadow-md transition-all cursor-pointer"
          >
            Masuk ke Portal Ma&apos;had
          </button>

          {/* Tombol Pintas Simulasi Review */}
          <div className="pt-4 border-t border-slate-100">
            <p className="text-[11px] text-center text-slate-500 font-medium mb-2.5">
              Mode Pratinjau Cepat (Klik untuk uji hak akses tiap Role):
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('Internal', 'Alihsan2027')}
                className="p-2 text-center rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition cursor-pointer"
              >
                <div className="text-xs font-bold text-emerald-900">
                  Guru Ma&apos;had
                </div>
                <div className="text-[10px] text-emerald-600">Semua Fitur</div>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('Pengajar', 'diniyahmalam')}
                className="p-2 text-center rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 transition cursor-pointer"
              >
                <div className="text-xs font-bold text-amber-900">Pengajar</div>
                <div className="text-[10px] text-amber-700">Tarbiyah Saja</div>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('OSIM', 'josjis')}
                className="p-2 text-center rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 transition cursor-pointer"
              >
                <div className="text-xs font-bold text-sky-900">OSIM</div>
                <div className="text-[10px] text-sky-700">Ubudiyah Saja</div>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
