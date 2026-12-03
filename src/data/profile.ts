// Semua konten situs ada di file ini.
// PERHATIAN: selain nama dan foto, isi di bawah masih DATA DUMMY (contoh).
// Ganti dengan data asli sebelum situs dipublikasikan.

export type Link = { label: string; href: string; icon: string };

export const profile = {
  name: 'Hasri Wiji Aqsari',
  greetingName: 'Hasri',
  degrees: 'S.Si., M.Si.',
  role: 'Dosen Statistika',
  affiliation: 'Institut Teknologi Sepuluh Nopember',
  affiliationShort: 'ITS',
  affiliationUrl: 'https://www.its.ac.id/',
  tagline:
    'Saya meneliti analisis deret waktu dan pemodelan statistik untuk data sosial-ekonomi, lalu mengajarkannya dengan cara yang mudah dipahami.',
  email: 'hasri@example.ac.id',
  office: 'Departemen Statistika, Kampus ITS Sukolilo, Surabaya 60111',
  // Taruh foto di folder public/, lalu isi misalnya '/foto.jpg'
  photo: '/foto.webp' as string | null,
  metrics: {
    citations: 248 as number | null,
    hIndex: 8 as number | null,
    i10: 6 as number | null,
    publications: 24 as number | null,
    source: 'Google Scholar',
    updated: '1 Des 2026',
  },
};

// Panel ikon di pojok kanan bawah (2 baris x 5).
// Kosongkan href ('') bila belum ada: ikon tetap tampil tapi tidak bisa diklik.
export const links: Link[] = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'email' },
  { label: 'Google Scholar', href: '', icon: 'scholar' },
  { label: 'Scopus', href: '', icon: 'scopus' },
  { label: 'SINTA', href: '', icon: 'sinta' },
  { label: 'ORCID', href: '', icon: 'orcid' },
  { label: 'ResearchGate', href: '', icon: 'researchgate' },
  { label: 'LinkedIn', href: '', icon: 'linkedin' },
  { label: 'GitHub', href: '', icon: 'github' },
  { label: 'YouTube', href: '', icon: 'youtube' },
  // Format WhatsApp: https://wa.me/628xxxxxxxxxx
  { label: 'WhatsApp', href: '', icon: 'whatsapp' },
];

export type Folder =
  | { id: string; title: string; kind: 'about' }
  | { id: string; title: string; kind: 'research'; items: { title: string; text: string }[] }
  | { id: string; title: string; kind: 'publications'; items: Publication[] }
  | { id: string; title: string; kind: 'teaching'; items: { name: string; note?: string; href?: string }[] }
  | { id: string; title: string; kind: 'software'; items: { name: string; type: string; text: string; href?: string; icon: 'r' | 'python' }[] }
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
    'Saya dosen di Departemen Statistika, Fakultas Sains dan Analitika Data, Institut Teknologi Sepuluh Nopember sejak 2019. Bidang keahlian saya analisis deret waktu, peramalan, dan statistika komputasi.',
    'Saat ini saya mengembangkan model peramalan untuk data ekonomi regional dan inflasi, serta menyusun bahan ajar interaktif berbasis R agar mahasiswa bisa mencoba setiap metode langsung di browser.',
  ],
  interests: ['Analisis deret waktu', 'Peramalan', 'Ekonometrika', 'Statistika komputasi', 'Pembelajaran mesin'],
  education: [
    { period: '2016–2018', title: 'S2, Statistika', place: 'Institut Teknologi Sepuluh Nopember' },
    { period: '2012–2016', title: 'S1, Statistika', place: 'Institut Teknologi Sepuluh Nopember' },
  ] as TimelineItem[],
};

export const folders: Folder[] = [
  { id: 'tentang', title: 'Tentang', kind: 'about' },
  {
    id: 'riset',
    title: 'Riset',
    kind: 'research',
    items: [
      { title: 'Peramalan inflasi regional', text: 'Model ARIMAX dan VAR untuk meramalkan inflasi kabupaten/kota di Jawa Timur dengan memasukkan efek hari raya.' },
      { title: 'Deret waktu hierarkis', text: 'Rekonsiliasi peramalan dari tingkat provinsi sampai kabupaten agar hasilnya konsisten saat dijumlahkan.' },
      { title: 'Hibah Penelitian Dosen Muda', text: 'Pendanaan internal ITS 2025 untuk pengembangan dasbor peramalan ekonomi daerah.' },
    ],
  },
  {
    id: 'publikasi',
    title: 'Publikasi',
    kind: 'publications',
    items: [
      { year: 2026, title: 'Peramalan inflasi bulanan kota di Jawa Timur dengan model ARIMAX berefek kalender', authors: 'H. W. Aqsari, A. Pratama', venue: 'Jurnal Statistika Terapan, 8(1), 12–25' },
      { year: 2025, title: 'Rekonsiliasi peramalan deret waktu hierarkis untuk produk domestik regional bruto', authors: 'H. W. Aqsari, R. Putri, D. Santoso', venue: 'Jurnal Ekonometrika Indonesia, 6(2), 101–118' },
      { year: 2025, title: 'Perbandingan LSTM dan SARIMA untuk peramalan beban listrik harian', authors: 'M. Fauzi, H. W. Aqsari', venue: 'Prosiding Seminar Nasional Statistika, 2025' },
      { year: 2024, title: 'Bahan ajar interaktif berbasis R untuk mata kuliah analisis deret waktu', authors: 'H. W. Aqsari', venue: 'Jurnal Pendidikan Statistika, 4(1), 45–58' },
    ],
  },
  {
    id: 'pengajaran',
    title: 'Pengajaran',
    kind: 'teaching',
    items: [
      { name: 'Analisis Deret Waktu', note: 'S1' },
      { name: 'Ekonometrika', note: 'S1' },
      { name: 'Statistika Komputasi', note: 'S1' },
      { name: 'Metode Peramalan', note: 'S2' },
    ],
  },
  {
    id: 'software',
    title: 'Software',
    kind: 'software',
    items: [
      { name: 'R', type: 'Bahasa pemrograman statistik', text: 'Pemodelan statistik, analisis deret waktu, dan visualisasi data untuk riset dan bahan ajar.', href: 'https://www.r-project.org/', icon: 'r' },
      { name: 'Python', type: 'Bahasa pemrograman', text: 'Pembelajaran mesin, pengolahan data, dan otomasi analisis.', href: 'https://www.python.org/', icon: 'python' },
    ],
  },
  {
    id: 'pengalaman',
    title: 'Pengalaman',
    kind: 'timeline',
    groups: [
      {
        heading: 'Pekerjaan',
        items: [
          { period: '2019–sekarang', title: 'Dosen', place: 'Departemen Statistika, ITS' },
          { period: '2018–2019', title: 'Analis Data', place: 'Lembaga riset konsultan, Surabaya' },
        ],
      },
      {
        heading: 'Penghargaan dan beasiswa',
        items: [
          { period: '2024', title: 'Dosen Muda Berprestasi', place: 'Fakultas Sains dan Analitika Data, ITS' },
          { period: '2016', title: 'Beasiswa Pascasarjana', place: 'Kementerian Pendidikan' },
        ],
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
        items: [
          { period: '2025', title: 'Pelatihan analisis data untuk UMKM', place: 'Dinas Koperasi, Kota Surabaya' },
          { period: '2024', title: 'Pendampingan statistik desa', place: 'Kabupaten Sidoarjo' },
        ],
      },
      {
        heading: 'Pembicara dan pelatihan',
        items: [
          { period: '2026', title: 'Workshop peramalan dengan R', place: 'Himpunan Mahasiswa Statistika ITS' },
          { period: '2025', title: 'Webinar statistik untuk kebijakan publik', place: 'Forum Statistisi Daerah' },
        ],
      },
    ],
  },
];
