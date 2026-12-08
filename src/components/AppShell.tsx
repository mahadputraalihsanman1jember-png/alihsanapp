'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShieldAlert,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { NAV_ITEMS, getDefaultRouteForRole } from '@/lib/data';
import { NavIconName } from '@/types';

const ICON_MAP: Record<NavIconName, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Moon,
  BookOpen,
  ShieldAlert,
  TrendingUp,
  Users,
  GraduationCap,
  HeartPulse,
  Award,
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isHydrated, toastMsg, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = useMemo(() => {
    if (!user) return [];
    return NAV_ITEMS.filter((m) => m.roles.includes(user.role));
  }, [user]);

  const currentNavItem = useMemo(
    () => NAV_ITEMS.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)),
    [pathname]
  );

  const isAuthorized = useMemo(() => {
    if (!user) return false;
    if (!currentNavItem) return true;
    return currentNavItem.roles.includes(user.role);
  }, [user, currentNavItem]);

  useEffect(() => {
    if (!isHydrated) return;

    if (!user) {
      router.replace('/');
      return;
    }

    if (!isAuthorized) {
      router.replace(getDefaultRouteForRole(user.role));
    }
  }, [isHydrated, user, isAuthorized, router]);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    router.push('/');
  };

  if (!isHydrated || !user || !isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans text-slate-500 text-sm">
        Memeriksa akses portal...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden bg-emerald-900 text-white p-4 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          <div>
            <div className="font-bold text-sm leading-tight">AL-IHSAN APP</div>
            <div className="text-[10px] text-emerald-300">
              Ma&apos;had Putra MAN 1 Jember
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          className="p-2 rounded-lg bg-emerald-800 hover:bg-emerald-700 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigasi */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } md:flex md:flex-col w-full md:w-64 bg-emerald-950 text-white shrink-0 md:min-h-screen justify-between`}
      >
        <div>
          {/* Brand Logo */}
          <div className="hidden md:flex items-center gap-3 p-5 border-b border-emerald-800/80">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="font-bold text-base tracking-wide text-white">
                AL-IHSAN APP
              </h2>
              <p className="text-[11px] text-emerald-300">MAN 1 Jember</p>
            </div>
          </div>

          {/* Info Akun Aktif */}
          <div className="p-4 m-3 rounded-xl bg-emerald-900/70 border border-emerald-800">
            <div className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
              Akses Aktif
            </div>
            <div className="text-sm font-bold text-white mt-0.5">
              {user.label}
            </div>
            <div className="text-xs text-amber-300 mt-0.5">
              User: {user.username}
            </div>
          </div>

          {/* Daftar Menu Sesuai Hak Akses */}
          <nav className="px-3 space-y-1 mt-2">
            {menuItems.map((item) => {
              const Icon = ICON_MAP[item.iconName];
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-amber-500 text-emerald-950 font-bold shadow-md'
                      : 'text-emerald-100 hover:bg-emerald-900/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-emerald-950' : 'text-emerald-300'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-800 text-emerald-200">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Tombol Keluar */}
        <div className="p-4 border-t border-emerald-900">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 text-sm font-medium transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar / Ganti Akun</span>
          </button>
        </div>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
