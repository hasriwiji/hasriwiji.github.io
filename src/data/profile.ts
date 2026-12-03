// Semua konten situs ada di file ini.
// Ganti teks dalam [kurung siku] dengan konten asli.

export type Link = { label: string; href: string; short: string; color: string };

export const profile = {
  name: '[Nama Lengkap]',
  greetingName: '[Nama Panggilan]',
  degrees: '[S.Si., M.Si., Ph.D.]',
  role: 'Dosen Statistika',
  affiliation: 'Institut Teknologi Sepuluh Nopember',
  affiliationShort: 'ITS',
  tagline:
    '[Satu kalimat tentang fokus riset, misalnya: Saya meneliti analisis deret waktu dan pembelajaran mesin untuk data sosial-ekonomi.]',
  email: '[email]@its.ac.id',
  office: 'Departemen Statistika, Kampus ITS Sukolilo, Surabaya 60111',
  // Taruh foto di folder public/, lalu isi misalnya '/foto.jpg'
  photo: null as string | null,
  metrics: {
    citations: null as number | null,
    hIndex: null as number | null,
    i10: null as number | null,
    publications: null as number | null,
    source: 'Google Scholar',
    updated: '[tanggal]',
  },
};

// Widget "Jadwal" di desktop (gaya widget Kalender "Up Next" macOS)
export const schedule: { title: string; time: string; place: string; color: string }[] = [
  { title: '[Mata kuliah]', time: 'Senin, 07.30–10.00', place: '[Ruang]', color: '#ff9f0a' },
  { title: 'Jam konsultasi', time: 'Rabu, 13.00–15.00', place: '[Ruang dosen]', color: '#30b0c7' },
  { title: '[Bimbingan / rapat]', time: 'Kamis, 09.00', place: '[Lokasi]', color: '#bf5af2' },
];

export const links: Link[] = [
  { label: 'Email', href: `mailto:${profile.email}`, short: '@', color: '#0f766e' },
  { label: 'Google Scholar', href: '#', short: 'GS', color: '#2563eb' },
  { label: 'Scopus', href: '#', short: 'Sc', color: '#ea580c' },
  { label: 'SINTA', href: '#', short: 'Si', color: '#1d4ed8' },
  { label: 'ORCID', href: '#', short: 'iD', color: '#65a30d' },
  { label: 'GitHub', href: '#', short: 'GH', color: '#18181b' },
  { label: 'LinkedIn', href: '#', short: 'in', color: '#0369a1' },
];

export type Folder =
  | { id: string; title: string; kind: 'about' }
  | { id: string; title: string; kind: 'research'; items: { title: string; text: string }[] }
  | { id: string; title: string; kind: 'publications'; items: Publication[] }
  | { id: string; title: string; kind: 'teaching'; items: { name: string; note?: string; href?: string }[] }
  | { id: string; title: string; kind: 'software'; items: { name: string; type: string; text: string; href?: string }[] }
  | { id: string; title: string; kind: 'timeline'; groups: { heading: string; items: TimelineItem[] }[] };

export type Publication = {
  year: number;
  title: string;
  authors: string;
  venue: string;
  href?: string;
};

export type TimelineItem = { period: string; title: string; place: string };

export const about = {
  bio: [
    '[Paragraf bio pertama: posisi sekarang, sejak kapan mengajar di ITS, dan bidang keahlian.]',
    '[Paragraf bio kedua: minat riset dan hal yang sedang dikerjakan.]',
  ],
  interests: ['[Minat 1]', '[Minat 2]', '[Minat 3]', '[Minat 4]'],
  education: [
    { period: '[tahun]', title: 'S3, [Program Studi]', place: '[Universitas]' },
    { period: '[tahun]', title: 'S2, [Program Studi]', place: '[Universitas]' },
    { period: '[tahun]', title: 'S1, Statistika', place: '[Universitas]' },
  ] as TimelineItem[],
};

export const folders: Folder[] = [
  { id: 'tentang', title: 'Tentang', kind: 'about' },
  {
    id: 'riset',
    title: 'Riset',
    kind: 'research',
    items: [
      { title: '[Topik riset 1]', text: '[Penjelasan singkat topik dan proyek terkait.]' },
      { title: '[Topik riset 2]', text: '[Penjelasan singkat topik dan proyek terkait.]' },
      { title: '[Hibah / proyek]', text: '[Nama hibah, pemberi dana, dan tahun.]' },
    ],
  },
  {
    id: 'publikasi',
    title: 'Publikasi',
    kind: 'publications',
    items: [
      { year: 2026, title: '[Judul artikel]', authors: '[Penulis]', venue: '[Nama jurnal, volume, halaman]' },
      { year: 2025, title: '[Judul artikel]', authors: '[Penulis]', venue: '[Nama jurnal, volume, halaman]' },
      { year: 2025, title: '[Judul artikel]', authors: '[Penulis]', venue: '[Prosiding konferensi]' },
    ],
  },
  {
    id: 'pengajaran',
    title: 'Pengajaran',
    kind: 'teaching',
    items: [
      { name: '[Mata kuliah 1]', note: '[S1 / S2]' },
      { name: '[Mata kuliah 2]', note: '[S1 / S2]' },
      { name: '[Mata kuliah 3]', note: '[S1 / S2]' },
    ],
  },
  {
    id: 'software',
    title: 'Software',
    kind: 'software',
    items: [
      { name: '[Nama paket]', type: 'Paket R', text: '[Fungsi paket dalam satu kalimat.]' },
      { name: '[Nama aplikasi]', type: 'Aplikasi Shiny', text: '[Fungsi aplikasi dalam satu kalimat.]' },
    ],
  },
  {
    id: 'pengalaman',
    title: 'Pengalaman',
    kind: 'timeline',
    groups: [
      {
        heading: 'Pekerjaan',
        items: [{ period: '[tahun]–sekarang', title: 'Dosen', place: 'Departemen Statistika, ITS' }],
      },
      {
        heading: 'Penghargaan dan beasiswa',
        items: [{ period: '[tahun]', title: '[Nama penghargaan]', place: '[Pemberi]' }],
      },
    ],
  },
  {
    id: 'kegiatan',
    title: 'Kegiatan',
    kind: 'timeline',
    groups: [
      {
        heading: 'Pengabdian masyarakat',
        items: [{ period: '[tahun]', title: '[Nama kegiatan]', place: '[Mitra / lokasi]' }],
      },
      {
        heading: 'Pembicara dan pelatihan',
        items: [{ period: '[tahun]', title: '[Judul acara]', place: '[Penyelenggara]' }],
      },
    ],
  },
];
