<script lang="ts">
  import { siPython, siR } from 'simple-icons';

  // Ikon squircle gaya macOS berisi logo resmi (Simple Icons, CC0).
  // Python memakai dua warna khasnya: biru di kiri atas, kuning di kanan bawah.
  let { kind, class: cls = '' }: { kind: 'r' | 'python'; class?: string } = $props();

  const uid = $props.id();
  const id = (s: string) => `${uid}-${s}`;
  const url = (s: string) => `url(#${uid}-${s})`;
</script>

<svg viewBox="0 0 100 100" class="block rounded-[23%] shadow-[0_2px_6px_rgb(0_0_0/0.18),inset_0_0_0_0.5px_rgb(0_0_0/0.08)] {cls}" aria-hidden="true">
  <defs>
    <linearGradient id={id('bg')} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" /><stop offset="1" stop-color="#eceef2" />
    </linearGradient>
    <linearGradient id={id('py')} x1="0" y1="0" x2="1" y2="1">
      <stop offset=".5" stop-color="#3776ab" /><stop offset=".5" stop-color="#ffd43b" />
    </linearGradient>
    <radialGradient id={id('sheen')} cx=".3" cy="0" r=".8">
      <stop offset="0" stop-color="#fff" stop-opacity=".6" /><stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
    <filter id={id('s')} x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dy="1.2" stdDeviation="1.2" flood-opacity=".18" />
    </filter>
  </defs>
  <rect width="100" height="100" fill={url('bg')} />
  <g transform="translate(20 20) scale(2.5)" filter={url('s')}>
    {#if kind === 'r'}
      <path d={siR.path} fill="#276dc3" />
    {:else}
      <path d={siPython.path} fill={url('py')} />
    {/if}
  </g>
  <rect width="100" height="100" fill={url('sheen')} />
</svg>
