// Teks dwibahasa: string biasa (sama di kedua bahasa) atau { id, en }
export type Lang = 'id' | 'en';
export type L = string | { id: string; en: string };

export const pick = (v: L, lang: Lang) => (typeof v === 'string' ? v : v[lang]);
export const locale = (lang: Lang) => (lang === 'en' ? 'en-US' : 'id-ID');
