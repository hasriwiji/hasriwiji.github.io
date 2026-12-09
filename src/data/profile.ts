// Semua konten situs ada di file ini.
// PERHATIAN: selain nama dan foto, isi di bawah masih DATA DUMMY (contoh).
// Ganti dengan data asli sebelum situs dipublikasikan.
//
// Teks dwibahasa ditulis { id: '...', en: '...' }. Teks yang sama di kedua
// bahasa (nama, judul jurnal, dll.) cukup ditulis sebagai string biasa.

import type { L } from '../lib/lang';

export type Link = { label: string; href: string; icon: string };

export const profile = {
  name: 'Hasri Wiji Aqsari',
  greetingName: 'Hasri',
  degrees: 'S.Si., M.Si.',
  role: { id: 'Dosen Statistika', en: 'Statistics Lecturer' } as L,
  affiliation: 'Institut Teknologi Sepuluh Nopember',
  affiliationShort: 'ITS',
  affiliationUrl: 'https://www.its.ac.id/',
  tagline: {
    id: 'Saya meneliti analisis deret waktu dan pemodelan statistik untuk data sosial-ekonomi, lalu mengajarkannya dengan cara yang mudah dipahami.',
    en: 'I research time series analysis and statistical modelling for socio-economic data, and teach it in a way that is easy to follow.',
  } as L,
  email: 'hasriwiji@its.ac.id',
  office: {
    id: 'Departemen Statistika, Kampus ITS Sukolilo, Surabaya 60111',
    en: 'Department of Statistics, ITS Sukolilo Campus, Surabaya 60111, Indonesia',
  } as L,
  // Taruh foto di folder public/, lalu isi misalnya '/foto.jpg'
  photo: '/foto.webp' as string | null,
  // Potongan wajah untuk foto bulat kecil (widget, header jendela, hero di HP)
  avatar: '/avatar.webp',
  metrics: {
    citations: 248 as number | null,
    hIndex: 8 as number | null,
    i10: 6 as number | null,
    publications: 24 as number | null,
    source: 'Google Scholar',
    updated: { id: '1 Des 2026', en: 'Dec 1, 2026' } as L,
  },
};

// Panel ikon di pojok kanan bawah (2 baris x 5).
// Kosongkan href ('') bila belum ada: ikon tetap tampil tapi tidak bisa diklik.
export const links: Link[] = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'email' },
  // Scopus (oranye) di antara Email dan Google Scholar supaya dua ikon biru tidak berdampingan
  { label: 'Scopus', href: '', icon: 'scopus' },
  { label: 'Google Scholar', href: '', icon: 'scholar' },
  { label: 'SINTA', href: '', icon: 'sinta' },
  { label: 'ORCID', href: '', icon: 'orcid' },
  { label: 'ResearchGate', href: '', icon: 'researchgate' },
  { label: 'LinkedIn', href: '', icon: 'linkedin' },
  { label: 'GitHub', href: '', icon: 'github' },
  { label: 'YouTube', href: '', icon: 'youtube' },
  // Format WhatsApp: https://wa.me/628xxxxxxxxxx
  { label: 'WhatsApp', href: '', icon: 'whatsapp' },
];

export type Course = { name: L; note?: string; href?: string };

export type Folder =
  | { id: string; title: L; kind: 'about' }
  | { id: string; title: L; kind: 'research'; items: { title: L; text: L }[] }
  | { id: string; title: L; kind: 'publications'; items: Publication[] }
  | { id: string; title: L; kind: 'teaching'; items: Course[] }
  | { id: string; title: L; kind: 'software'; items: { name: string; type: L; text: L; href?: string; icon: 'r' | 'python' }[] }
  | { id: string; title: L; kind: 'timeline'; groups: { heading: L; items: TimelineItem[] }[] };

export type Publication = {
  year: number;
  title: string;
  authors: string;
  venue: string;
  href?: string;
};

export type TimelineItem = { period: L; title: L; place: L };

export const about = {
  bio: [
    {
      id: 'Saya dosen di Departemen Statistika, Fakultas Sains dan Analitika Data, Institut Teknologi Sepuluh Nopember sejak 2019. Bidang keahlian saya analisis deret waktu, peramalan, dan statistika komputasi.',
      en: 'I have been a lecturer at the Department of Statistics, Faculty of Science and Data Analytics, Institut Teknologi Sepuluh Nopember since 2019. My expertise is time series analysis, forecasting, and computational statistics.',
    },
    {
      id: 'Saat ini saya mengembangkan model peramalan untuk data ekonomi regional dan inflasi, serta menyusun bahan ajar interaktif berbasis R agar mahasiswa bisa mencoba setiap metode langsung di browser.',
      en: 'I currently build forecasting models for regional economic and inflation data, and write interactive R-based teaching materials so students can try every method right in the browser.',
    },
  ] as L[],
  interests: [
    { id: 'Analisis deret waktu', en: 'Time series analysis' },
    { id: 'Peramalan', en: 'Forecasting' },
    { id: 'Ekonometrika', en: 'Econometrics' },
    { id: 'Statistika komputasi', en: 'Computational statistics' },
    { id: 'Pembelajaran mesin', en: 'Machine learning' },
  ] as L[],
  education: [
    { period: '2016–2018', title: { id: 'S2, Statistika', en: 'MSc, Statistics' }, place: 'Institut Teknologi Sepuluh Nopember' },
    { period: '2012–2016', title: { id: 'S1, Statistika', en: 'BSc, Statistics' }, place: 'Institut Teknologi Sepuluh Nopember' },
  ] as TimelineItem[],
};

export const folders: Folder[] = [
  { id: 'tentang', title: { id: 'Profil', en: 'About' }, kind: 'about' },
  {
    id: 'riset',
    title: { id: 'Penelitian', en: 'Research' },
    kind: 'research',
    items: [
      {
        title: { id: 'Peramalan inflasi regional', en: 'Regional inflation forecasting' },
        text: {
          id: 'Model ARIMAX dan VAR untuk meramalkan inflasi kabupaten/kota di Jawa Timur dengan memasukkan efek hari raya.',
          en: 'ARIMAX and VAR models to forecast city and regency inflation in East Java, including holiday effects.',
        },
      },
      {
        title: { id: 'Deret waktu hierarkis', en: 'Hierarchical time series' },
        text: {
          id: 'Rekonsiliasi peramalan dari tingkat provinsi sampai kabupaten agar hasilnya konsisten saat dijumlahkan.',
          en: 'Reconciling forecasts from province down to regency level so that they add up consistently.',
        },
      },
      {
        title: { id: 'Hibah Penelitian Dosen Muda', en: 'Young Lecturer Research Grant' },
        text: {
          id: 'Pendanaan internal ITS 2025 untuk pengembangan dasbor peramalan ekonomi daerah.',
          en: 'ITS internal funding (2025) to build a regional economic forecasting dashboard.',
        },
      },
    ],
  },
  {
    id: 'publikasi',
    title: { id: 'Publikasi', en: 'Publications' },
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
    title: { id: 'Mengajar', en: 'Teaching' },
    kind: 'teaching',
    items: [
      { name: { id: 'Analisis Deret Waktu', en: 'Time Series Analysis' }, note: 'S1' },
      { name: { id: 'Ekonometrika', en: 'Econometrics' }, note: 'S1' },
      { name: { id: 'Statistika Komputasi', en: 'Computational Statistics' }, note: 'S1' },
      { name: { id: 'Metode Peramalan', en: 'Forecasting Methods' }, note: 'S2' },
    ],
  },
  {
    id: 'software',
    title: { id: 'Perangkat Lunak', en: 'Software' },
    kind: 'software',
    items: [
      {
        name: 'R',
        type: { id: 'Bahasa pemrograman statistik', en: 'Statistical programming language' },
        text: {
          id: 'Pemodelan statistik, analisis deret waktu, dan visualisasi data untuk riset dan bahan ajar.',
          en: 'Statistical modelling, time series analysis, and data visualisation for research and teaching.',
        },
        href: 'https://www.r-project.org/',
        icon: 'r',
      },
      {
        name: 'Python',
        type: { id: 'Bahasa pemrograman', en: 'Programming language' },
        text: {
          id: 'Pembelajaran mesin, pengolahan data, dan otomasi analisis.',
          en: 'Machine learning, data wrangling, and analysis automation.',
        },
        href: 'https://www.python.org/',
        icon: 'python',
      },
    ],
  },
  {
    id: 'pengalaman',
    title: { id: 'Karier', en: 'Career' },
    kind: 'timeline',
    groups: [
      {
        heading: { id: 'Pekerjaan', en: 'Employment' },
        items: [
          { period: { id: '2019–sekarang', en: '2019–present' }, title: { id: 'Dosen', en: 'Lecturer' }, place: { id: 'Departemen Statistika, ITS', en: 'Department of Statistics, ITS' } },
          { period: '2018–2019', title: { id: 'Analis Data', en: 'Data Analyst' }, place: { id: 'Lembaga riset konsultan, Surabaya', en: 'Research consultancy, Surabaya' } },
        ],
      },
      {
        heading: { id: 'Penghargaan dan beasiswa', en: 'Awards and scholarships' },
        items: [
          { period: '2024', title: { id: 'Dosen Muda Berprestasi', en: 'Outstanding Young Lecturer' }, place: { id: 'Fakultas Sains dan Analitika Data, ITS', en: 'Faculty of Science and Data Analytics, ITS' } },
          { period: '2016', title: { id: 'Beasiswa Pascasarjana', en: 'Graduate Scholarship' }, place: { id: 'Kementerian Pendidikan', en: 'Ministry of Education' } },
        ],
      },
    ],
  },
  {
    id: 'kegiatan',
    title: { id: 'Pengabdian', en: 'Outreach' },
    kind: 'timeline',
    groups: [
      {
        heading: { id: 'Pengabdian masyarakat', en: 'Community service' },
        items: [
          { period: '2025', title: { id: 'Pelatihan analisis data untuk UMKM', en: 'Data analysis training for small businesses' }, place: { id: 'Dinas Koperasi, Kota Surabaya', en: 'Cooperatives Office, Surabaya City' } },
          { period: '2024', title: { id: 'Pendampingan statistik desa', en: 'Village statistics mentoring' }, place: { id: 'Kabupaten Sidoarjo', en: 'Sidoarjo Regency' } },
        ],
      },
      {
        heading: { id: 'Pembicara dan pelatihan', en: 'Talks and workshops' },
        items: [
          { period: '2026', title: { id: 'Workshop peramalan dengan R', en: 'Forecasting with R workshop' }, place: { id: 'Himpunan Mahasiswa Statistika ITS', en: 'ITS Statistics Student Association' } },
          { period: '2025', title: { id: 'Webinar statistik untuk kebijakan publik', en: 'Webinar: statistics for public policy' }, place: { id: 'Forum Statistisi Daerah', en: 'Regional Statisticians Forum' } },
        ],
      },
    ],
  },
];
