import { ui, type UiKey } from './i18n';
import { locale, pick, type L, type Lang } from './lang';

// Bahasa dan tema, dibagikan ke semua komponen
// Default: English dan tema terang; pilihan pengunjung disimpan di localStorage.
// auto: tema mengikuti mode terang/gelap perangkat (seperti sakelar Automatic di iPhone)
export const settings = $state({ lang: 'en' as Lang, dark: false, auto: false });

const systemDark = () => matchMedia('(prefers-color-scheme: dark)');
const apply = (on: boolean) => {
  settings.dark = on;
  document.documentElement.classList.toggle('dark', on);
};

export const tr = (v: L) => pick(v, settings.lang);
export const t = (k: UiKey) => ui[k][settings.lang];
export const loc = () => locale(settings.lang);

const save = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};

// Dipanggil sekali di browser setelah halaman tampil
export function initSettings() {
  try {
    const l = localStorage.getItem('lang');
    if (l === 'id' || l === 'en') settings.lang = l;
  } catch {}
  settings.dark = document.documentElement.classList.contains('dark');
  try {
    settings.auto = localStorage.getItem('theme') === 'auto';
  } catch {}
  // Mode perangkat berubah saat Otomatis aktif: ikut berubah
  systemDark().addEventListener('change', (e) => settings.auto && apply(e.matches));
}

export function setLang(l: Lang) {
  settings.lang = l;
  document.documentElement.lang = l;
  save('lang', l);
}

// Memilih Terang/Gelap secara manual mematikan Otomatis
export function setDark(on: boolean) {
  settings.auto = false;
  apply(on);
  save('theme', on ? 'dark' : 'light');
}

export function setAuto(on: boolean) {
  settings.auto = on;
  if (on) {
    apply(systemDark().matches);
    save('theme', 'auto');
  } else save('theme', settings.dark ? 'dark' : 'light');
}
