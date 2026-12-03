// Tampilan ikon aplikasi (warna dan glyph) untuk tiap folder dan tautan.

export const glyphs: Record<string, string> = {
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 20c0-3.5 3.6-5.5 8-5.5s8 2 8 5.5',
  beaker: 'M9 3h6 M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3 M7.5 15h9',
  book: 'M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2z M4 20a2 2 0 0 0 2 2h14v-4 M8 7h8',
  cap: 'M2 9l10-5 10 5-10 5z M6 11v5c3 2.2 9 2.2 12 0v-5 M22 9v6',
  terminal: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M7 9l3 3-3 3 M13 15h4',
  briefcase: 'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M3 13h18',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3 2.7-5 6-5s6 2 6 5 M17 11a2.5 2.5 0 1 0 0-5 M16 14.5c3 0 5 1.6 5 4.5',
  mail: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3 7l9 6 9-6',
};

export const folderStyle: Record<string, { glyph: string; from: string; to: string }> = {
  tentang: { glyph: 'person', from: '#6cb4ff', to: '#1f6fe5' },
  riset: { glyph: 'beaker', from: '#4ee0a6', to: '#0c9a68' },
  publikasi: { glyph: 'book', from: '#ffae5c', to: '#ec5d13' },
  pengajaran: { glyph: 'cap', from: '#b49bff', to: '#6d3ff0' },
  software: { glyph: 'terminal', from: '#5b5b66', to: '#1c1c22' },
  pengalaman: { glyph: 'briefcase', from: '#ffd15c', to: '#e08a00' },
  kegiatan: { glyph: 'people', from: '#ff8ac4', to: '#d92b7f' },
};

