<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, links, profile, type Publication } from '../data/profile';
  import { loc, t, tr } from '../lib/settings.svelte';
  import { draggable } from '../lib/drag';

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
      month: d.toLocaleDateString(loc(), { month: 'long' }),
      full: d.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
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
  const navBtn = 'grid size-6 place-items-center rounded-full text-black/55 transition hover:bg-black/[0.06] hover:text-black focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white';
</script>

<!-- Desktop: dua kolom di kiri supaya tidak menabrak sapaan di layar pendek -->
<div class="grid grid-cols-2 gap-4 sm:grid-cols-[repeat(4,150px)] xl:grid-cols-[repeat(2,150px)]">
  <!-- Profil (sedang): kartu nama. Foto bulat tanpa bingkai, nama dan jabatan,
       angka Google Scholar sebaris di bawah. Paling atas: widget terpenting -->
  <div use:draggable class="{w} col-span-2 flex h-[150px] flex-col justify-between p-3.5" title="{t('updated')} {tr(profile.metrics.updated)}">
    <div class="flex items-center gap-3">
      {#if profile.photo}
        <!-- avatar.webp: potongan wajah; bingkai gradasi rose ke peach -->
        <span class="size-[56px] shrink-0 rounded-full bg-[linear-gradient(135deg,#f783ac,#ffc078)] p-[2.5px]">
          <img src={profile.avatar} alt="{t('photo')} {profile.name}" width="300" height="300" loading="lazy" draggable="false"
            class="size-full rounded-full border-2 border-white object-cover dark:border-[#2a2026]" />
        </span>
      {/if}
      <div class="min-w-0 flex-1">
        <p class="truncate text-[15px] leading-tight font-bold">{profile.name}</p>
        <p class="mt-0.5 truncate text-[11px] text-black/55 dark:text-white/60">{tr(profile.role)}, {profile.affiliationShort}</p>
        {#if scholarHref}
          <a href={scholarHref} target="_blank" rel="noopener" class="mt-1.5 inline-block text-[9px] leading-none font-bold tracking-wide text-[#d6336c] uppercase hover:underline dark:text-[#f06595]">Google Scholar ↗</a>
        {:else}
          <p class="mt-1.5 text-[9px] leading-none font-bold tracking-wide text-[#d6336c] uppercase dark:text-[#f06595]">Google Scholar</p>
        {/if}
      </div>
    </div>
    <dl class="grid grid-cols-4 rounded-[14px] bg-[#d6336c]/[0.07] py-2 text-center dark:bg-[#f06595]/10">
      {#each metrics as m}
        <div class="flex flex-col-reverse">
          <dt class="mt-1 text-[8.5px] leading-none text-black/55 dark:text-white/60">{m.label}</dt>
          <dd class="text-[16px] leading-none font-bold tracking-tight tabular-nums">{fmt(m.value)}</dd>
        </div>
      {/each}
    </dl>
  </div>

  <!-- Publikasi terbaru (sedang) -->
  <div use:draggable class="{w} col-span-2 flex flex-col p-4 sm:h-[150px]">
    {#if pub}
      <div class="flex items-center justify-between">
        <p class="{kicker} text-[#f76f5c]">{t('latestPub')}</p>
        <div class="flex items-center gap-0.5">
          <button onclick={() => step(-1)} aria-label={t('prevPub')} class={navBtn}>
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button onclick={() => step(1)} aria-label={t('nextPub')} class={navBtn}>
            <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <button onclick={() => onopen(pubFolder!.id)} class="mt-1.5 flex-1 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-[#d6336c]">
        <span class="line-clamp-2 text-[14px] leading-snug font-semibold">{pub.title}</span>
        <span class="mt-1 block truncate text-[11.5px] text-black/50 dark:text-white/50">{pub.venue}</span>
      </button>
      <div class="flex items-center justify-between">
        <span class="rounded-md bg-[#f76f5c]/15 px-1.5 py-0.5 text-[10.5px] font-bold text-[#d6452f] tabular-nums dark:text-[#ffa094]">{pub.year}</span>
        <div class="flex gap-1" aria-hidden="true">
          {#each pubs as _, i}<span class="size-1.5 rounded-full transition {i === pi ? 'bg-black/60 dark:bg-white/75' : 'bg-black/15 dark:bg-white/20'}"></span>{/each}
        </div>
      </div>
    {/if}
  </div>

  <!-- Jam (kecil): waktu lokal pengunjung. Tablet: jam + kalender di tengah baris kedua -->
  <div use:draggable class="{w} grid aspect-square place-items-center p-2.5 max-sm:aspect-auto sm:col-start-2 xl:col-start-1" role="img" aria-label="{t('clock')} {String(tm.h).padStart(2, '0')}:{String(tm.m).padStart(2, '0')}">
    <svg viewBox="0 0 100 100" class="size-full max-sm:max-w-[150px]" aria-hidden="true">
      {#each Array(12) as _, i}
        <line x1="50" y1="5" x2="50" y2={i % 3 === 0 ? 12 : 10} stroke="#8e8e93" stroke-width={i % 3 === 0 ? 2.4 : 1.6} stroke-linecap="round" transform="rotate({i * 30} 50 50)" />
      {/each}
      <line x1="50" y1="50" x2="50" y2="29" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" transform="rotate({hourDeg} 50 50)" />
      <line x1="50" y1="50" x2="50" y2="14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" transform="rotate({minDeg} 50 50)" />
      {#if now}
        <line x1="50" y1="58" x2="50" y2="10" stroke="#e64980" stroke-width="1" stroke-linecap="round" transform="rotate({secDeg} 50 50)" />
      {/if}
      <circle cx="50" cy="50" r="2.4" fill="currentColor" />
      <circle cx="50" cy="50" r="1.1" fill="#e64980" />
    </svg>
  </div>

  <!-- Kalender (kecil) ala widget bulan macOS: nama bulan rose, grid tanggal mengisi kotak,
       hari ini ditandai lingkaran rose -->
  <div use:draggable class="{w} flex flex-col px-3 pt-3 pb-2.5 sm:aspect-square" title={now ? cal.full : ''}>
    <p class="{kicker} pl-[3px] text-[#e64980]">{now ? cal.month : ' '}</p>
    <div class="mt-1.5 grid flex-1 grid-cols-7 content-between text-center text-[9px] leading-none font-semibold tabular-nums">
      {#each [...t('days')] as d}<span class="grid h-[14px] place-items-center text-black/40 dark:text-white/40">{d}</span>{/each}
      {#if now}
        {#each cal.cells as c}
          <span class="mx-auto grid size-[15px] place-items-center rounded-full {c === cal.today ? 'bg-[#e64980] font-bold text-white' : ''}">{c || ''}</span>
        {/each}
      {/if}
    </div>
  </div>
</div>
