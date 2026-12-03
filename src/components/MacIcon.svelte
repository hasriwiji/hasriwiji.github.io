<script lang="ts">
  import { onMount } from 'svelte';
  import { loc } from '../lib/settings.svelte';

  // Ikon gaya macOS (Big Sur s.d. Tahoe): squircle, latar gradasi terang di atas,
  // objek depan berlapis dengan bayangan lembut, dan tepi kaca (specular) di atas.
  let { name, class: cls = '' }: { name: string; class?: string } = $props();

  const uid = $props.id();
  const id = (s: string) => `${uid}-${s}`;
  const url = (s: string) => `url(#${uid}-${s})`;

  const squircle = 'M100.00,50.00 L99.96,66.80 L99.83,72.14 L99.61,76.01 L99.31,79.12 L98.92,81.75 L98.44,84.05 L97.87,86.08 L97.20,87.89 L96.44,89.52 L95.58,91.00 L94.61,92.33 L93.53,93.53 L92.33,94.61 L91.00,95.58 L89.52,96.44 L87.89,97.20 L86.08,97.87 L84.05,98.44 L81.75,98.92 L79.12,99.31 L76.01,99.61 L72.14,99.83 L66.80,99.96 L50.00,100.00 L33.20,99.96 L27.86,99.83 L23.99,99.61 L20.88,99.31 L18.25,98.92 L15.95,98.44 L13.92,97.87 L12.11,97.20 L10.48,96.44 L9.00,95.58 L7.67,94.61 L6.47,93.53 L5.39,92.33 L4.42,91.00 L3.56,89.52 L2.80,87.89 L2.13,86.08 L1.56,84.05 L1.08,81.75 L0.69,79.12 L0.39,76.01 L0.17,72.14 L0.04,66.80 L0.00,50.00 L0.04,33.20 L0.17,27.86 L0.39,23.99 L0.69,20.88 L1.08,18.25 L1.56,15.95 L2.13,13.92 L2.80,12.11 L3.56,10.48 L4.42,9.00 L5.39,7.67 L6.47,6.47 L7.67,5.39 L9.00,4.42 L10.48,3.56 L12.11,2.80 L13.92,2.13 L15.95,1.56 L18.25,1.08 L20.88,0.69 L23.99,0.39 L27.86,0.17 L33.20,0.04 L50.00,0.00 L66.80,0.04 L72.14,0.17 L76.01,0.39 L79.12,0.69 L81.75,1.08 L84.05,1.56 L86.08,2.13 L87.89,2.80 L89.52,3.56 L91.00,4.42 L92.33,5.39 L93.53,6.47 L94.61,7.67 L95.58,9.00 L96.44,10.48 L97.20,12.11 L97.87,13.92 L98.44,15.95 L98.92,18.25 L99.31,20.88 L99.61,23.99 L99.83,27.86 L99.96,33.20Z';

  const bgs: Record<string, [string, string]> = {
    tentang: ['#74c6ff', '#1670e8'],
    riset: ['#5fe39b', '#0c9a5c'],
    publikasi: ['#ffb54a', '#ff6a00'],
    pengajaran: ['#c98bff', '#7537e6'],
    software: ['#4b4b52', '#161618'],
    pengalaman: ['#fdf0d5', '#ecc98a'],
    kegiatan: ['#ffffff', '#e9e9ee'],
    spotlight: ['#8e9bff', '#4a3fd9'],
  };
  const bg = $derived(bgs[name] ?? ['#ddd', '#999']);

  // Ikon kalender menampilkan tanggal hari ini, seperti Calendar di macOS
  let now = $state<Date | null>(null);
  onMount(() => (now = new Date()));
  const day = $derived(now ? String(now.getDate()) : '');
  const weekday = $derived(now ? now.toLocaleDateString(loc(), { weekday: 'short' }).replace('.', '').toUpperCase() : '');
</script>

<svg viewBox="0 0 100 100" class="block aspect-square overflow-visible {cls}" aria-hidden="true">
  <defs>
    <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color={bg[0]} /><stop offset="1" stop-color={bg[1]} />
    </linearGradient>
    <linearGradient id={id('rim')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".75" />
      <stop offset=".35" stop-color="#fff" stop-opacity=".08" />
      <stop offset=".85" stop-color="#fff" stop-opacity=".04" />
      <stop offset="1" stop-color="#fff" stop-opacity=".3" />
    </linearGradient>
    <radialGradient id={id('sheen')} cx=".28" cy=".05" r=".75">
      <stop offset="0" stop-color="#fff" stop-opacity=".32" />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
    <linearGradient id={id('paper')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" /><stop offset="1" stop-color="#e9eef5" />
    </linearGradient>
    <linearGradient id={id('glass')} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".7" /><stop offset="1" stop-color="#fff" stop-opacity=".28" />
    </linearGradient>
    <linearGradient id={id('liquid')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff27a" /><stop offset="1" stop-color="#ffb21e" />
    </linearGradient>
    <linearGradient id={id('dark')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b3b4a" /><stop offset="1" stop-color="#15151d" />
    </linearGradient>
    <linearGradient id={id('gold')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe082" /><stop offset="1" stop-color="#e0a12a" />
    </linearGradient>
    <linearGradient id={id('leather')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b97a45" /><stop offset="1" stop-color="#7b4521" />
    </linearGradient>
    <linearGradient id={id('screen')} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1d1d22" /><stop offset="1" stop-color="#050506" />
    </linearGradient>
    <filter id={id('drop')} x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-color="#000" flood-opacity=".28" />
    </filter>
    <clipPath id={id('clip')}><path d={squircle} /></clipPath>
  </defs>

  <g clip-path={url('clip')}>
    <rect width="100" height="100" fill={url('bg')} />

    {#if name === 'tentang'}
      <!-- kartu identitas -->
      <g filter={url('drop')}>
        <rect x="17" y="27" width="66" height="47" rx="7" fill={url('paper')} />
        <rect x="43" y="30.5" width="14" height="2.6" rx="1.3" fill="#cfd8e5" />
        <circle cx="35" cy="51" r="10.5" fill="#dce7f5" />
        <clipPath id={id('av')}><circle cx="35" cy="51" r="10.5" /></clipPath>
        <g clip-path={url('av')} fill="#7d93b0">
          <circle cx="35" cy="47.5" r="4.4" />
          <ellipse cx="35" cy="60.5" rx="8" ry="6.5" />
        </g>
        <rect x="51" y="43" width="23" height="3.8" rx="1.9" fill="#1670e8" />
        <rect x="51" y="50" width="19" height="3" rx="1.5" fill="#c5d0de" />
        <rect x="51" y="56" width="14" height="3" rx="1.5" fill="#c5d0de" />
      </g>
    {:else if name === 'riset'}
      <!-- labu Erlenmeyer kaca berisi cairan -->
      <clipPath id={id('flask')}>
        <path d="M43 22h14v16.5l14.2 26.8A6 6 0 0 1 65.9 74H34.1a6 6 0 0 1-5.3-8.7L43 38.5z" />
      </clipPath>
      <g filter={url('drop')}>
        <path d="M43 22h14v16.5l14.2 26.8A6 6 0 0 1 65.9 74H34.1a6 6 0 0 1-5.3-8.7L43 38.5z" fill={url('glass')} />
        <g clip-path={url('flask')}>
          <rect x="20" y="54" width="60" height="25" fill={url('liquid')} />
          <ellipse cx="50" cy="54" rx="16" ry="2" fill="#fffbd1" opacity=".9" />
          <circle cx="45" cy="64" r="2.1" fill="#fff" opacity=".75" />
          <circle cx="53" cy="68" r="1.4" fill="#fff" opacity=".7" />
          <circle cx="56" cy="60" r="1.1" fill="#fff" opacity=".6" />
        </g>
        <path d="M43 22h14v16.5l14.2 26.8A6 6 0 0 1 65.9 74H34.1a6 6 0 0 1-5.3-8.7L43 38.5z" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" />
        <rect x="40.5" y="19" width="19" height="5" rx="2.5" fill="#fff" />
        <path d="M45.5 27v12l-9 17" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7" />
      </g>
    {:else if name === 'publikasi'}
      <!-- buku terbuka -->
      <g filter={url('drop')}>
        <path d="M15 31v44c12-2.4 25-1.6 35 4 10-5.6 23-6.4 35-4V31z" fill="#b8400a" />
        <path d="M50 33c-8.5-5.4-20.5-6.4-31-4.6V71c10.5-1.6 22.2-.6 31 4.6z" fill={url('paper')} />
        <path d="M50 33c8.5-5.4 20.5-6.4 31-4.6V71c-10.5-1.6-22.2-.6-31 4.6z" fill={url('paper')} />
        <g stroke="#d6dde8" stroke-width="1.5" stroke-linecap="round">
          <path d="M25 38c6-.8 12-.3 18 1.6M25 45c6-.8 12-.3 18 1.6M25 52c6-.8 12-.3 18 1.6M25 59c6-.8 12-.3 14 1" />
          <path d="M57 39.6c6-1.9 12-2.4 18-1.6M57 46.6c6-1.9 12-2.4 18-1.6M57 53.6c6-1.9 12-2.4 18-1.6M61 60c4-1.3 9-1.6 14-1" />
        </g>
        <path d="M50 33v42.6" stroke="#c9d1dd" stroke-width="1.2" />
        <path d="M66 29.5v15l3-2.6 3 2.6V28.6z" fill="#e5383b" />
      </g>
    {:else if name === 'pengajaran'}
      <!-- topi wisuda -->
      <g filter={url('drop')}>
        <path d="M31 47v12.5c0 6 8.5 10.5 19 10.5s19-4.5 19-10.5V47L50 55z" fill={url('dark')} />
        <path d="M50 25l35 14.5L50 54 15 39.5z" fill={url('dark')} />
        <path d="M50 25l35 14.5L50 54 15 39.5z" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1" />
        <path d="M50 39.5l23 3.5v16" fill="none" stroke={url('gold')} stroke-width="1.8" stroke-linecap="round" />
        <path d="M70.5 58h5l1.4 9.5h-7.8z" fill={url('gold')} />
        <circle cx="50" cy="39.5" r="2.6" fill={url('gold')} />
      </g>
    {:else if name === 'software'}
      <!-- terminal -->
      <rect x="13" y="16" width="74" height="68" rx="9" fill={url('screen')} stroke="#fff" stroke-opacity=".12" />
      <circle cx="21" cy="23.5" r="2" fill="#ff5f57" />
      <circle cx="27.5" cy="23.5" r="2" fill="#febc2e" />
      <circle cx="34" cy="23.5" r="2" fill="#28c840" />
      <path d="M25 44l10 7-10 7" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      <rect x="40" y="56" width="16" height="3.6" rx="1.8" fill="#fff" />
      <rect x="25" y="67" width="34" height="2.4" rx="1.2" fill="#fff" opacity=".22" />
      <rect x="25" y="72.5" width="22" height="2.4" rx="1.2" fill="#fff" opacity=".14" />
    {:else if name === 'pengalaman'}
      <!-- tas kerja kulit -->
      <g filter={url('drop')}>
        <path d="M39 34v-5a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v5h-4.5v-4.6a1.4 1.4 0 0 0-1.4-1.4H44.9a1.4 1.4 0 0 0-1.4 1.4V34z" fill="#5b3317" />
        <rect x="16" y="33" width="68" height="44" rx="8" fill={url('leather')} />
        <rect x="16" y="33" width="68" height="18" rx="8" fill="#fff" opacity=".12" />
        <path d="M16 51.5h68" stroke="#4f2a10" stroke-opacity=".55" stroke-width="1.3" />
        <rect x="44" y="46.5" width="12" height="10" rx="2.4" fill={url('gold')} />
        <rect x="48" y="50.2" width="4" height="2.6" rx="1" fill="#9a6a12" />
      </g>
    {:else if name === 'spotlight'}
      <!-- kaca pembesar (Spotlight) -->
      <g filter={url('drop')}>
        <path d="M58.5 58.5 74 74" stroke="#2a2470" stroke-width="11" stroke-linecap="round" />
        <path d="M58.5 58.5 74 74" stroke={url('paper')} stroke-width="7.5" stroke-linecap="round" />
        <circle cx="44" cy="44" r="20" fill={url('glass')} stroke={url('paper')} stroke-width="7" />
        <path d="M33 38a13 13 0 0 1 8-8" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-opacity=".9" />
      </g
    >
    {:else if name === 'kegiatan'}
      <!-- kalender dengan tanggal hari ini -->
      <text x="50" y="35" text-anchor="middle" font-size="14" font-weight="700" fill="#ff3b30" font-family="inherit" letter-spacing=".5">{weekday}</text>
      <text x="50" y="79" text-anchor="middle" font-size="46" font-weight="300" fill="#1c1c1e" font-family="inherit">{day}</text>
    {/if}

    <rect width="100" height="100" fill={url('sheen')} />
  </g>
  <path d={squircle} fill="none" stroke={url('rim')} stroke-width="1.4" />
  <path d={squircle} fill="none" stroke="#000" stroke-opacity=".08" stroke-width=".5" />
</svg>
