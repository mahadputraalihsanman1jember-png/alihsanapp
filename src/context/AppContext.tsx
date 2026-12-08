'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AbsensiStatus,
  PelanggaranEntry,
  SantriByKelas,
  UserSession,
} from '@/types';
import {
  INITIAL_PELANGGARAN,
  authenticateUser,
  generateInitialSantri,
  getDefaultRouteForRole,
} from '@/lib/data';

const STORAGE_KEY = 'al_ihsan_user';

interface LoginResult {
  ok: boolean;
  error?: string;
  redirectTo?: string;
}

interface AppContextValue {
  user: UserSession | null;
  isHydrated: boolean;
  santriByKelas: SantriByKelas;
  setSantriByKelas: React.Dispatch<React.SetStateAction<SantriByKelas>>;
  pelanggaranList: PelanggaranEntry[];
  setPelanggaranList: React.Dispatch<React.SetStateAction<PelanggaranEntry[]>>;
  ubudiyahAbsensi: Record<string, AbsensiStatus>;
  setUbudiyahAbsensi: React.Dispatch<React.SetStateAction<Record<string, AbsensiStatus>>>;
  tarbiyahAbsensi: Record<string, AbsensiStatus>;
  setTarbiyahAbsensi: React.Dispatch<React.SetStateAction<Record<string, AbsensiStatus>>>;
  toastMsg: string | null;
  showToast: (msg: string) => void;
  login: (username: string, password: string) => LoginResult;
  quickLogin: (username: string, password: string) => string | null;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  const [santriByKelas, setSantriByKelas] = useState<SantriByKelas>(() =>
    generateInitialSantri()
  );
  const [pelanggaranList, setPelanggaranList] =
    useState<PelanggaranEntry[]>(INITIAL_PELANGGARAN);
  const [ubudiyahAbsensi, setUbudiyahAbsensi] = useState<
    Record<string, AbsensiStatus>
  >({});
  const [tarbiyahAbsensi, setTarbiyahAbsensi] = useState<
    Record<string, AbsensiStatus>
  >({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UserSession;
        if (parsed && parsed.username && parsed.role && parsed.label) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setUser(parsed);
        }
      }
    } catch {
      // Abaikan error localStorage jika parsing gagal atau akses dibatasi
    } finally {
      setIsHydrated(true);
    }

    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 3500);
  }, []);

  const persistUser = useCallback((session: UserSession | null) => {
    try {
      if (session) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Abaikan error penyimpanan
    }
  }, []);

  const login = useCallback(
    (username: string, password: string): LoginResult => {
      const authenticated = authenticateUser(username, password);
      if (!authenticated) {
        return {
          ok: false,
          error:
            'Username atau Password tidak valid. Silakan periksa kembali.',
        };
      }
      setUser(authenticated);
      persistUser(authenticated);
      return {
        ok: true,
        redirectTo: getDefaultRouteForRole(authenticated.role),
      };
    },
    [persistUser]
  );

  const quickLogin = useCallback(
    (username: string, password: string): string | null => {
      const authenticated = authenticateUser(username, password);
      if (!authenticated) return null;
      setUser(authenticated);
      persistUser(authenticated);
      return getDefaultRouteForRole(authenticated.role);
    },
    [persistUser]
  );

  const logout = useCallback(() => {
    setUser(null);
    persistUser(null);
  }, [persistUser]);

  return (
    <AppContext.Provider
      value={{
        user,
        isHydrated,
        santriByKelas,
        setSantriByKelas,
        pelanggaranList,
        setPelanggaranList,
        ubudiyahAbsensi,
        setUbudiyahAbsensi,
        tarbiyahAbsensi,
        setTarbiyahAbsensi,
        toastMsg,
        showToast,
        login,
        quickLogin,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp harus digunakan di dalam AppProvider');
  }
  return ctx;
}
