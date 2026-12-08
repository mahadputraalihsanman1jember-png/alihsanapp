export type Role = 'INTERNAL' | 'PENGAJAR' | 'OSIM';

export interface UserSession {
  username: string;
  role: Role;
  label: string;
}

export type KelasName =
  | 'X MANPK'
  | 'XI MANPK'
  | 'XII MANPK'
  | 'X BIC'
  | 'XI BIC'
  | 'XII BIC';

export interface SantriSlot {
  no: number;
  nis: string;
  nama: string;
}

export type SantriByKelas = Record<KelasName, SantriSlot[]>;

export interface PelanggaranEntry {
  id: number;
  tanggal: string;
  kelas: KelasName;
  nama: string;
  pelanggaran: string;
  poin: number;
}

export type AbsensiStatus = 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA';

export type WaktuUbudiyah = 'SUBUH' | 'MAGHRIB';

export type SesiTarbiyah = 'Diniyah Malam 1' | 'Diniyah Malam 2';

export type PeriodeGrafik = 'mingguan' | 'bulanan' | 'semester';

export type SemesterKey = 'sem1' | 'sem2';

export interface GrafikRow {
  kelas: KelasName;
  ubudiyah: number;
  tarbiyah: number;
  capaian: number;
  pelanggaran: number;
}

export interface KurikulumKelas {
  sem1: string[];
  sem2: string[];
}

export type NavIconName =
  | 'LayoutDashboard'
  | 'Moon'
  | 'BookOpen'
  | 'ShieldAlert'
  | 'TrendingUp'
  | 'Users'
  | 'GraduationCap'
  | 'HeartPulse'
  | 'Award';

export interface NavItem {
  href: string;
  label: string;
  iconName: NavIconName;
  roles: Role[];
  badge?: string;
}
