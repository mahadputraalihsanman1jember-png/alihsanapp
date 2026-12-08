import {
  GrafikRow,
  KelasName,
  KurikulumKelas,
  NavItem,
  PelanggaranEntry,
  PeriodeGrafik,
  Role,
  SantriByKelas,
  SantriSlot,
  UserSession,
} from '@/types';

export const DATA_GURU: {
  pengasuh: { nama: string; jabatan: string };
  asatidz: { id: number; nama: string; tugas: string }[];
  murobbi: { id: number; nama: string; kelas: KelasName }[];
} = {
  pengasuh: { nama: 'Ustadz Masruri', jabatan: "Pengasuh Ma'had Putra Al-Ihsan" },
  asatidz: [
    { id: 1, nama: 'Ustadz Masruri', tugas: 'Pembina Kelas XII' },
    { id: 2, nama: 'Ustadz Rahmad Hidayat', tugas: 'Pembina Kelas XI' },
    { id: 3, nama: 'Ustadz Saiful Huda', tugas: 'Pembina Kelas X' },
  ],
  murobbi: [
    { id: 1, nama: 'Ustadz Afif', kelas: 'X MANPK' },
    { id: 2, nama: 'Ustadz Jadid', kelas: 'XI MANPK' },
    { id: 3, nama: 'Ustadz Ayat', kelas: 'XII MANPK' },
    { id: 4, nama: 'Ustadz Rosi', kelas: 'X BIC' },
    { id: 5, nama: 'Ustadz Badrul', kelas: 'XI BIC' },
    { id: 6, nama: 'Ustadz Andre', kelas: 'XII BIC' },
  ],
};

export const DAFTAR_KELAS: KelasName[] = [
  'X MANPK',
  'XI MANPK',
  'XII MANPK',
  'X BIC',
  'XI BIC',
  'XII BIC',
];

export const DATA_KURIKULUM: Record<KelasName, KurikulumKelas> = {
  'X MANPK': {
    sem1: [
      'Nahwu Shorof (Teori Dasar)',
      'Kitab Jurumiyah',
      "Al Qur'an Juz 30",
      '8/42 Hadis Arbain',
    ],
    sem2: [
      'Kitab Fathul Qorib Bab Awal-Thoharoh',
      "Al Qur'an Juz 1",
      '16/42 Hadis Arbain',
    ],
  },
  'XI MANPK': {
    sem1: [
      'Kitab Fathul Qorib Ubudiyah Bab Sholat, Zakat, Puasa dan Haji',
      "Al Qur'an Juz 2",
      '24/42 Hadis Arbain',
    ],
    sem2: [
      'Kitab Fathul Qorib Bab Muamalah',
      "Al Qur'an Juz 3",
      '32/42 Hadis Arbain',
    ],
  },
  'XII MANPK': {
    sem1: [
      'Kitab Fathul Qorib Bab Munakahat, Jinayat',
      'Al-Quran Juz 4',
      '42/42 Hadis Arbain',
    ],
    sem2: [
      'Kitab Fathul Qorib (Murojaah)',
      'Al-Quran (Murojaah 5 Juz)',
      "42/42 Hadis Arbain (Muroja'ah)",
    ],
  },
  'X BIC': {
    sem1: [
      'Al-Quran Juz 30',
      '8/42 Hadis Arbain',
      'Nadzom Aqidatul Awam',
    ],
    sem2: [
      'Al-Quran Juz 1',
      '16/42 Hadis Arbain',
      'Nadzom Aqidatul Awam',
    ],
  },
  'XI BIC': {
    sem1: [
      'Al-Quran Juz 2',
      '24/42 Hadis Arbain',
      'Nadzom Aqidatul Awam',
    ],
    sem2: [
      'Al-Quran Juz 3',
      '24/42 Hadis Arbain',
      'Nadzom Aqidatul Awam',
    ],
  },
  'XII BIC': {
    sem1: [
      'Al-Quran Juz 4',
      '42/42 Hadis Arbain',
      'Nadzom Aqidatul Awam',
    ],
    sem2: [
      "Al-Quran (Muroja'ah)",
      "42/42 Hadis Arbain (Muroja'ah)",
      'Nadzom Aqidatul Awam',
    ],
  },
};

const SAMPLE_NAMES: Record<KelasName, string[]> = {
  'X MANPK': [
    'Ahmad Zaki Mubarak',
    'Muhammad Fathan Al-Farisi',
    'Rizky Maulana Hakim',
    'Naufal Daffa Pratama',
    'Ibrahimovic Al-Jemberi',
  ],
  'XI MANPK': [
    'Syafiqurrahman',
    'Abdullah Azam',
    'Luqmanul Hakim',
    'Zaidan Haris',
    'Farhan Kamil',
  ],
  'XII MANPK': [
    'Muhammad Al-Fatih',
    'Salman Al-Farisi',
    'Hafidz Abdurrahman',
    'Thoriq Bin Ziyad',
    'Ammar Yasir',
  ],
  'X BIC': [
    'Fajar Shodiq',
    'Ilham Ramadhan',
    'Bagus Setiawan',
    'Dimas Anggara',
    'Galih Pratama',
  ],
  'XI BIC': [
    'Arif Rahman',
    'Bima Sakti',
    'Choirul Anam',
    'Deni Kurniawan',
    'Eko Prasetyo',
  ],
  'XII BIC': [
    'Faisal Tanjung',
    'Gilang Dirga',
    'Hendra Wijaya',
    'Indra Lesmana',
    'Joko Susilo',
  ],
};

export function generateInitialSantri(): SantriByKelas {
  const result = {} as SantriByKelas;
  DAFTAR_KELAS.forEach((kelas, kIdx) => {
    const slots: SantriSlot[] = [];
    for (let i = 0; i < 40; i++) {
      const existingName = SAMPLE_NAMES[kelas]?.[i] || '';
      slots.push({
        no: i + 1,
        nis: existingName ? `2026${kIdx + 1}${String(i + 1).padStart(3, '0')}` : '',
        nama: existingName,
      });
    }
    result[kelas] = slots;
  });
  return result;
}

export const INITIAL_PELANGGARAN: PelanggaranEntry[] = [
  {
    id: 1,
    tanggal: '2026-12-07',
    kelas: 'X BIC',
    nama: 'Bagus Setiawan',
    pelanggaran: "Terlambat jama'ah Subuh 10 menit",
    poin: 5,
  },
  {
    id: 2,
    tanggal: '2026-12-06',
    kelas: 'XI BIC',
    nama: 'Deni Kurniawan',
    pelanggaran: 'Tidak membawa kitab saat Diniyah Malam',
    poin: 10,
  },
];

export const DATA_GRAFIK_MENTORING: Record<PeriodeGrafik, GrafikRow[]> = {
  mingguan: [
    { kelas: 'X MANPK', ubudiyah: 96, tarbiyah: 94, capaian: 85, pelanggaran: 5 },
    { kelas: 'XI MANPK', ubudiyah: 98, tarbiyah: 95, capaian: 88, pelanggaran: 0 },
    { kelas: 'XII MANPK', ubudiyah: 99, tarbiyah: 97, capaian: 92, pelanggaran: 0 },
    { kelas: 'X BIC', ubudiyah: 91, tarbiyah: 89, capaian: 80, pelanggaran: 15 },
    { kelas: 'XI BIC', ubudiyah: 93, tarbiyah: 92, capaian: 84, pelanggaran: 10 },
    { kelas: 'XII BIC', ubudiyah: 95, tarbiyah: 94, capaian: 90, pelanggaran: 5 },
  ],
  bulanan: [
    { kelas: 'X MANPK', ubudiyah: 94, tarbiyah: 92, capaian: 78, pelanggaran: 15 },
    { kelas: 'XI MANPK', ubudiyah: 96, tarbiyah: 94, capaian: 82, pelanggaran: 5 },
    { kelas: 'XII MANPK', ubudiyah: 98, tarbiyah: 96, capaian: 89, pelanggaran: 5 },
    { kelas: 'X BIC', ubudiyah: 89, tarbiyah: 87, capaian: 75, pelanggaran: 35 },
    { kelas: 'XI BIC', ubudiyah: 92, tarbiyah: 90, capaian: 80, pelanggaran: 20 },
    { kelas: 'XII BIC', ubudiyah: 94, tarbiyah: 93, capaian: 86, pelanggaran: 10 },
  ],
  semester: [
    { kelas: 'X MANPK', ubudiyah: 95, tarbiyah: 93, capaian: 88, pelanggaran: 25 },
    { kelas: 'XI MANPK', ubudiyah: 97, tarbiyah: 95, capaian: 91, pelanggaran: 10 },
    { kelas: 'XII MANPK', ubudiyah: 98, tarbiyah: 97, capaian: 95, pelanggaran: 5 },
    { kelas: 'X BIC', ubudiyah: 90, tarbiyah: 88, capaian: 82, pelanggaran: 60 },
    { kelas: 'XI BIC', ubudiyah: 93, tarbiyah: 91, capaian: 85, pelanggaran: 35 },
    { kelas: 'XII BIC', ubudiyah: 95, tarbiyah: 94, capaian: 92, pelanggaran: 15 },
  ],
};

export function authenticateUser(username: string, password: string): UserSession | null {
  const u = username.trim();
  const p = password.trim();

  if (u === 'Internal' && p === 'Alihsan2027') {
    return { username: 'Internal', role: 'INTERNAL', label: "Guru Ma'had (Full Akses)" };
  }
  if (u === 'Pengajar' && p === 'diniyahmalam') {
    return { username: 'Pengajar', role: 'PENGAJAR', label: 'Guru Pengajar Diniyah' };
  }
  if (u === 'OSIM' && p === 'josjis') {
    return { username: 'OSIM', role: 'OSIM', label: "Pengurus OSIM Ma'had" };
  }
  return null;
}

export function getDefaultRouteForRole(role: Role): string {
  if (role === 'INTERNAL') return '/dashboard';
  if (role === 'PENGAJAR') return '/tarbiyah';
  return '/ubudiyah';
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Beranda Utama', iconName: 'LayoutDashboard', roles: ['INTERNAL'] },
  { href: '/ubudiyah', label: 'Jurnal Ubudiyah', iconName: 'Moon', roles: ['INTERNAL', 'OSIM'] },
  { href: '/tarbiyah', label: 'Jurnal Tarbiyah', iconName: 'BookOpen', roles: ['INTERNAL', 'PENGAJAR'] },
  { href: '/pelanggaran', label: 'Tata Tertib & Pelanggaran', iconName: 'ShieldAlert', roles: ['INTERNAL'] },
  { href: '/grafik', label: 'Grafik Mentoring', iconName: 'TrendingUp', roles: ['INTERNAL'] },
  { href: '/data-master', label: 'Data Guru & Santri', iconName: 'Users', roles: ['INTERNAL'] },
  { href: '/kurikulum', label: "Kurikulum Ma'had", iconName: 'GraduationCap', roles: ['INTERNAL'] },
  { href: '/kesehatan', label: 'Jurnal Kesehatan', iconName: 'HeartPulse', roles: ['INTERNAL'], badge: 'Nanti' },
  { href: '/erapot', label: 'E-Rapot Santri', iconName: 'Award', roles: ['INTERNAL'], badge: 'Nanti' },
];
