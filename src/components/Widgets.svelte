<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, links, profile, type Publication } from '../data/profile';
  import { loc, t, tr } from '../lib/settings.svelte';
  import { draggable } from '../lib/drag';
  import ConceptWidget from './ConceptWidget.svelte';

  // Widget gaya macOS. Prinsip Apple HIG: satu gagasan per widget, isi nyata,
  // bisa dibaca sekilas. Kecil = persegi 150px, sedang = dua kali lebar.
  let { onopen }: { onopen: (fid: string) => void } = $props();

  let now = $state<Date | null>(null);

  onMount(() => {
    now = new Date();
    const id = setInterval(() => (now = new Date()), 1000);
    return () => clearInterval(id);
  });

  // Jam mengikuti zona waktu perangkat pengunjung (WIB, WITA, WIT, atau lainnya)
  const tm = $derived(now ? { h: now.getHours(), m: now.getMinutes(), s: now.getSeconds() } : { h: 10, m: 10, s: 0 });
  const hourDeg = $derived(((tm.h % 12) + tm.m / 60) * 30);
  const minDeg = $derived(tm.m * 6);
  const secDeg = $derived(tm.s * 6);

  const cal = $derived.by(() => {
    const d = now ?? new Date(2026, 0, 1);
    const first = new Date(d.getFullYear(), d.getMonth(), 1);
    const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    return {
      weekday: d.toLocaleDateString(loc(), { weekday: 'long' }),
      today: d.getDate(),
      cells: [...Array(first.getDay()).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)],
    };
  });

  // Publikasi terbaru, bisa digeser dengan ‹ ›
  const pubFolder = folders.find((f) => f.kind === 'publications');
  const pubs: Publication[] = pubFolder && pubFolder.kind === 'publications' ? [...pubFolder.items].sort((a, b) => b.year - a.year) : [];
  let pi = $state(0);
  const pub = $derived(pubs[pi]);
  const step = (d: number) => (pi = (pi + d + pubs.length) % pubs.length);

  const scholarHref = links.find((l) => l.icon === 'scholar')?.href || '';
  const fmt = (n: number | null) => (n === null ? '—' : n.toLocaleString(loc()));
  const metrics = $derived([
    { label: t('citations'), value: profile.metrics.citations },
    { label: 'h-index', value: profile.metrics.hIndex },
    { label: 'i10-index', value: profile.metrics.i10 },
    { label: t('publications'), value: profile.metrics.publications },
  ]);

  const w = 'relative glass rounded-[22px] xl:cursor-grab xl:touch-none xl:select-none';
  const kicker = 'text-[10px] leading-none font-bold tracking-wide uppercase';
  const navBtn = 'grid size-6 place-items-center rounded-full text-black/55 transition hover:bg-black/[0.06] hover:text-black focus-visible:outline-2 focus-visible:outline-[#007aff] dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white';
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-[repeat(4,150px)]">
  <!-- Jam (kecil): waktu lokal pengunjung -->
  <div use:draggable class="{w} grid aspect-square place-items-center p-2.5 max-sm:aspect-auto" role="img" aria-label="{t('clock')} {String(tm.h).padStart(2, '0')}:{String(tm.m).padStart(2, '0')}">
    <svg viewBox="0 0 100 100" class="size-full max-sm:max-w-[150px]" aria-hidden="true">
      {#each Array(12) as _, i}
        <line x1="50" y1="5" x2="50" y2={i % 3 === 0 ? 12 : 10} stroke="#8e8e93" stroke-width={i % 3 === 0 ? 2.4 : 1.6} stroke-linecap="round" transform="rotate({i * 30} 50 50)" />
      {/each}
      <line x1="50" y1="50" x2="50" y2="29" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" transform="rotate({hourDeg} 50 50)" />
      <line x1="50" y1="50" x2="50" y2="14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" transform="rotate({minDeg} 50 50)" />
      {#if now}
        <line x1="50" y1="58" x2="50" y2="10" stroke="#ff3b30" stroke-width="1" stroke-linecap="round" transform="rotate({secDeg} 50 50)" />
      {/if}
      <circle cx="50" cy="50" r="2.4" fill="currentColor" />
      <circle cx="50" cy="50" r="1.1" fill="#ff3b30" />
    </svg>
  </div>

  <!-- Kalender (kecil) -->
  <div use:draggable class="{w} px-3.5 py-3 sm:aspect-square">
    <p class="{kicker} text-[#ff3b30]">{now ? cal.weekday : ' '}</p>
    <p class="mt-0.5 font-display text-[26px] leading-none font-semibold tabular-nums">{now ? cal.today : ' '}</p>
    <div class="mt-2 grid grid-cols-7 text-center text-[7.5px] leading-[13px] font-semibold text-black/60 tabular-nums dark:text-white/70">
      {#each [...t('days')] as d}<span class="text-black/35 dark:text-white/35">{d}</span>{/each}
      {#if now}
        {#each cal.cells as c}
          <span class="mx-auto grid size-[13px] place-items-center rounded-full {c === cal.today ? 'bg-[#ff3b30] text-white' : ''}">{c || ''}</span>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Publikasi terbaru (sedang) -->
  <div use:draggable class="{w} col-span-2 flex flex-col p-4 sm:h-[150px]">
    {#if pub}
      <div class="flex items-center justify-between">
        <p class="{kicker} text-[#ff9500]">{t('latestPub')}</p>
        <div class="flex items-center gap-0.5">
          <button onclick={() => step(-1)} aria-label={t('prevPub')} class={navBtn}>
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button onclick={() => step(1)} aria-label={t('nextPub')} class={navBtn}>
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <button onclick={() => onopen(pubFolder!.id)} class="mt-1.5 flex-1 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-[#007aff]">
        <span class="line-clamp-2 text-[14px] leading-snug font-semibold">{pub.title}</span>
        <span class="mt-1 block truncate text-[11.5px] text-black/50 dark:text-white/50">{pub.venue}</span>
      </button>
      <div class="flex items-center justify-between">
        <span class="rounded-md bg-[#ff9500]/15 px-1.5 py-0.5 text-[10.5px] font-bold text-[#c96f00] tabular-nums dark:text-[#ffb340]">{pub.year}</span>
        <div class="flex gap-1" aria-hidden="true">
          {#each pubs as _, i}<span class="size-1.5 rounded-full transition {i === pi ? 'bg-black/60 dark:bg-white/75' : 'bg-black/15 dark:bg-white/20'}"></span>{/each}
        </div>
      </div>
    {/if}
  </div>

  <!-- Konsep statistik hari ini (sedang). Simulator CLT tersimpan di CltWidget.svelte -->
  <ConceptWidget cls={w} {kicker} {navBtn} />

  <!-- Profil (sedang): latar biru #0179c2 sama dengan latar foto, angka Google Scholar
       di panel kaca kanan. Desktop: mulai baris baru di kolom kiri -->
  <div use:draggable class="{w} col-span-2 h-[150px] overflow-hidden !border-transparent !bg-[#0179c2] !shadow-[0_8px_28px_-6px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.06)] xl:col-start-1" title="{t('updated')} {tr(profile.metrics.updated)}">
    {#if profile.photo}
      <img src={profile.photo} alt="{t('photo')} {profile.name}" width="300" height="300" loading="lazy" draggable="false"
        class="absolute bottom-0 left-[11px] size-[150px] object-cover" />
    {/if}
    <div class="absolute inset-y-2.5 right-2.5 flex w-[134px] flex-col rounded-[16px] bg-white/85 p-3 shadow-[0_2px_10px_rgb(0_0_0/0.08)] backdrop-blur-xl dark:bg-[#1c1c1e]/75">
      {#if scholarHref}
        <a href={scholarHref} target="_blank" rel="noopener" class="{kicker} self-center text-[#4285f4] hover:underline">Google Scholar ↗</a>
      {:else}
        <p class="{kicker} self-center text-[#4285f4]">Google Scholar</p>
      {/if}
      <!-- 2x2 simetris: tiap sel rata tengah, dipisah garis tipis -->
      <dl class="mt-2.5 grid flex-1 grid-cols-2 grid-rows-2 text-center">
        {#each metrics as m, i}
          <div class="flex flex-col items-center justify-center {i % 2 === 0 ? 'border-r' : ''} {i < 2 ? 'border-b' : ''} border-black/[0.08] dark:border-white/10">
            <dd class="text-[18px] leading-none font-bold tracking-tight tabular-nums">{fmt(m.value)}</dd>
            <dt class="mt-1 text-[9px] leading-none text-black/55 dark:text-white/60">{m.label}</dt>
          </div>
        {/each}
      </dl>
    </div>
  </div>
</div>
