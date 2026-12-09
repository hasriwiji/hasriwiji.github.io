<script lang="ts">
  // Ikon garis sidebar ala Finder macOS (gaya SF Symbols), berwarna aksen rose.
  // HIG Sidebars: ikon sidebar memakai warna aksen aplikasi
  let { id, class: cls = 'size-4' }: { id: string; class?: string } = $props();

  const paths: Record<string, string> = {
    // person.crop.circle
    tentang: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 12.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M6.3 18.3c1.2-2 3.3-3.1 5.7-3.1s4.5 1.1 5.7 3.1',
    // flask
    riset: 'M9.5 3.5h5 M10 3.5v5.2L4.9 17.6A2 2 0 0 0 6.6 20.5h10.8a2 2 0 0 0 1.7-2.9L14 8.7V3.5 M7.2 14.5h9.6',
    // doc.text
    publikasi: 'M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8Z M14 3.5V8h4.5 M8.8 12.5h6.4 M8.8 16h6.4',
    // graduationcap
    pengajaran: 'M2.5 9 12 4.5 21.5 9 12 13.5Z M6.5 11v4.6c0 1.4 2.5 2.9 5.5 2.9s5.5-1.5 5.5-2.9V11 M21.5 9v5',
    // chevron.left.forwardslash.chevron.right
    software: 'm8 7-5 5 5 5 M16 7l5 5-5 5 M13.5 4.5l-3 15',
    // briefcase
    pengalaman: 'M4.5 7.5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5Z M8.5 7.5V5.8a1.3 1.3 0 0 1 1.3-1.3h4.4a1.3 1.3 0 0 1 1.3 1.3v1.7 M3 12.5h18',
    // megaphone
    kegiatan: 'M4 10v4a1 1 0 0 0 1 1h2.5l7 4V5l-7 4H5a1 1 0 0 0-1 1Z M7.5 15l1.2 4.5 M18 9.5a3.5 3.5 0 0 1 0 5',
  };
  // Cadangan: map folder
  const folder = 'M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4.2l2 2H19a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5Z';
</script>

<svg viewBox="0 0 24 24" class="{cls} text-[#d6336c] dark:text-[#f06595]" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={paths[id] ?? folder} />
</svg>
