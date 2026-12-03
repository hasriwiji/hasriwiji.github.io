import { ui, type UiKey } from './i18n';
import { locale, pick, type L, type Lang } from './lang';

// Bahasa dan tema, dibagikan ke semua komponen
export const settings = $state({ lang: 'id' as Lang, dark: false });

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
  // Tanpa pilihan manual, tema mengikuti sistem
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let chosen = null;
    try {
      chosen = localStorage.getItem('theme');
    } catch {}
    if (!chosen) setDark(e.matches, false);
  });
}

export function setLang(l: Lang) {
  settings.lang = l;
  document.documentElement.lang = l;
  save('lang', l);
}

export function setDark(on: boolean, persist = true) {
  settings.dark = on;
  document.documentElement.classList.toggle('dark', on);
  if (persist) save('theme', on ? 'dark' : 'light');
}
