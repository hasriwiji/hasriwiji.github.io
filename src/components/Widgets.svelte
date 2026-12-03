<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, profile, type Publication } from '../data/profile';
  import { loc, t, tr } from '../lib/settings.svelte';
  import { draggable } from '../lib/drag';

  // Ukuran mengikuti widget macOS: kecil = persegi, sedang = lebar dua kali kecil
  let now = $state<Date | null>(null);

  onMount(() => {
    now = new Date();
    const t = setInterval(() => (now = new Date()), 1000);
    return () => clearInterval(t);
  });

  const hourDeg = $derived(now ? ((now.getHours() % 12) + now.getMinutes() / 60) * 30 : 300);
  const minDeg = $derived(now ? now.getMinutes() * 6 : 60);
  const secDeg = $derived(now ? now.getSeconds() * 6 : 0);

  const cal = $derived.by(() => {
    const d = now ?? new Date(2026, 0, 1);
    const first = new Date(d.getFullYear(), d.getMonth(), 1);
    const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const lead = first.getDay(); // macOS: minggu dimulai Minggu
    return {
      weekday: d.toLocaleDateString(loc(), { weekday: 'long' }),
      today: d.getDate(),
      cells: [...Array(lead).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)],
    };
  });

  // Ilustrasi distribusi normal (bukan data asli)
  const bins = 14;
  const pdf = (z: number) => Math.exp(-(z * z) / 2);
  const bars = Array.from({ length: bins }, (_, i) => pdf(-3 + (6 * (i + 0.5)) / bins));
  const curve = Array.from({ length: 61 }, (_, i) => `${(i / 60) * 280},${62 - pdf(-3 + i / 10) * 54}`).join(' ');

  // Publikasi terbaru (gaya widget Now Playing): diambil dari folder Publikasi
  const pubFolder = folders.find((f) => f.kind === 'publications');
  const pubs: Publication[] = pubFolder && pubFolder.kind === 'publications'
    ? [...pubFolder.items].sort((a, b) => b.year - a.year)
    : [];
  let pi = $state(0);
  const pub = $derived(pubs[pi]);
  const step = (d: number) => (pi = (pi + d + pubs.length) % pubs.length);
  const initials = (v: string) =>
    v.replace(/[[\]]/g, '').split(/[\s,]+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'J';
  const covers = ['linear-gradient(140deg,#ff8a5b,#e8432e)', 'linear-gradient(140deg,#5ac8fa,#0a6fe6)', 'linear-gradient(140deg,#b18cff,#6d3ff0)', 'linear-gradient(140deg,#5fe39b,#0c9a5c)'];

  const fmt = (n: number | null) => (n === null ? '—' : n.toLocaleString(loc()));
  const metrics = $derived([
    { label: t('citations'), value: profile.metrics.citations },
    { label: 'h-index', value: profile.metrics.hIndex },
    { label: 'i10-index', value: profile.metrics.i10 },
    { label: t('publications'), value: profile.metrics.publications },
  ]);

</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-[repeat(4,150px)]">
  <!-- Jam (kecil) -->
<div use:draggable class="relative xl:cursor-grab xl:touch-none xl:select-none glass grid aspect-square place-items-center rounded-[22px] p-2.5 max-sm:aspect-auto" aria-hidden="true">
    <svg viewBox="0 0 100 100" class="size-full max-sm:max-w-[150px]">
      {#each Array(60) as _, i}
        {#if i % 5 === 0}
          <line x1="50" y1="5" x2="50" y2="11" stroke="#8e8e93" stroke-width="2" stroke-linecap="round" transform="rotate({i * 6} 50 50)" />
        {/if}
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
<div use:draggable class="relative xl:cursor-grab xl:touch-none xl:select-none glass rounded-[22px] px-3.5 py-3 sm:aspect-square">
    <p class="text-[10px] leading-none font-bold tracking-wide text-[#ff3b30] uppercase">{now ? cal.weekday : ' '}</p>
    <p class="mt-0.5 font-display text-[26px] leading-none font-semibold tabular-nums">{now ? cal.today : ' '}</p>
    <div class="mt-2 grid grid-cols-7 text-center text-[7.5px] leading-[13px] font-semibold text-black/60 tabular-nums dark:text-white/70">
      {#each [...t('days')] as d}<span class="text-black/35 dark:text-white/35">{d}</span>{/each}
      {#if now}
        {#each cal.cells as c}
          <span class="mx-auto grid size-[13px] place-items-center rounded-full {c === cal.today ? 'bg-[#1c1c1e] text-white dark:bg-white dark:text-black' : ''}">{c || ''}</span>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Publikasi terbaru (sedang), gaya widget Now Playing -->
<div use:draggable class="relative xl:cursor-grab xl:touch-none xl:select-none glass col-span-2 flex flex-col justify-between rounded-[22px] p-4 sm:h-[150px]">
    {#if pub}
      <div class="flex gap-3.5">
        <div
          class="grid size-[72px] shrink-0 place-items-center rounded-xl text-[22px] font-extrabold text-white shadow-[0_4px_12px_-2px_rgb(0_0_0/0.25)]"
          style="background:{covers[pi % covers.length]}"
          aria-hidden="true"
        >
          {initials(pub.venue)}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-bold tracking-wide text-[#ff3b30] uppercase">{t('latestPub')}</p>
          <p class="mt-0.5 line-clamp-2 text-[13px] leading-snug font-semibold">{pub.title}</p>
          <p class="truncate text-[11px] text-black/50 dark:text-white/50">{pub.venue} · {pub.year}</p>
        </div>
      </div>
      <div>
        <div class="h-[3px] w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
          <div class="h-full rounded-full bg-black/45 transition-[width] dark:bg-white/60 duration-300" style="width:{((pi + 1) / pubs.length) * 100}%"></div>
        </div>
        <div class="mt-1.5 flex items-center justify-between text-[10px] text-black/40 tabular-nums dark:text-white/40">
          <span>{pi + 1}</span>
          <div class="flex items-center gap-4 text-black/80 dark:text-white/85">
            <button onclick={() => step(-1)} aria-label={t('prevPub')} class="rounded p-0.5 hover:text-black dark:hover:text-white focus-visible:outline-2 focus-visible:outline-[#007aff]">
              <svg viewBox="0 0 24 24" class="size-4" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
            </button>
            {#if pub.href}
              <a href={pub.href} target="_blank" rel="noopener" aria-label={t('readPub')} class="rounded p-0.5 hover:text-black dark:hover:text-white focus-visible:outline-2 focus-visible:outline-[#007aff]">
                <svg viewBox="0 0 24 24" class="size-5" fill="currentColor"><path d="M7 4.5v15L19.5 12z" /></svg>
              </a>
            {:else}
              <span class="p-0.5 opacity-35" title={t('noLink')}><svg viewBox="0 0 24 24" class="size-5" fill="currentColor"><path d="M7 4.5v15L19.5 12z" /></svg></span>
            {/if}
            <button onclick={() => step(1)} aria-label={t('nextPub')} class="rounded p-0.5 hover:text-black dark:hover:text-white focus-visible:outline-2 focus-visible:outline-[#007aff]">
              <svg viewBox="0 0 24 24" class="size-4" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
            </button>
          </div>
          <span>{pubs.length}</span>
        </div>
      </div>
    {/if}
  </div>

  <!-- Grafik (sedang), gaya widget Screen Time -->
<figure use:draggable class="relative xl:cursor-grab xl:touch-none xl:select-none glass col-span-2 rounded-[22px] p-4 sm:h-[150px]">
    <figcaption class="flex items-baseline justify-between">
      <span class="text-[10px] font-bold tracking-wide text-[#007aff] uppercase dark:text-[#0a84ff]">{t('normalDist')}</span>
      <span class="font-mono text-[10px] text-black/45 dark:text-white/45">μ = 0, σ = 1</span>
    </figcaption>
    <svg viewBox="0 0 280 70" class="mt-2 w-full" aria-hidden="true">
      {#each [16, 34, 52] as gy}
        <line x1="0" x2="280" y1={gy} y2={gy} stroke="currentColor" stroke-opacity="0.08" stroke-dasharray="2 3" />
      {/each}
      {#each bars as h, i}
        <rect x={(i * 280) / bins + 3} y={62 - h * 54} width={280 / bins - 6} height={h * 54} rx="2.5" fill="#5ac8fa" />
      {/each}
      <polyline points={curve} fill="none" stroke="#007aff" stroke-width="2" stroke-linecap="round" />
      <line x1="0" x2="280" y1="62.5" y2="62.5" stroke="currentColor" stroke-opacity="0.18" />
    </svg>
    <div class="mt-0.5 flex justify-between font-mono text-[9px] text-black/40 dark:text-white/40"><span>−3σ</span><span>0</span><span>+3σ</span></div>
  </figure>

  <!-- Foto (kecil), gaya widget Photos -->
<div use:draggable class="relative xl:cursor-grab xl:touch-none xl:select-none glass aspect-square overflow-hidden rounded-[22px] xl:col-start-1">
    {#if profile.photo}
      <img src={profile.photo} alt="{t('photo')} {profile.name}" class="size-full object-cover" width="300" height="300" loading="lazy" draggable="false" />
    {/if}
  </div>

  <!-- Metrik (kecil), gaya widget Stocks -->
<div use:draggable class="relative xl:cursor-grab xl:touch-none xl:select-none glass flex aspect-square flex-col rounded-[22px] px-3.5 py-3">
    <p class="text-[10px] font-bold tracking-wide text-[#34c759] uppercase">Scholar</p>
    <dl class="mt-1 flex-1 space-y-[3px] text-[11px]">
      {#each metrics as m}
        <div class="flex items-baseline justify-between gap-2">
          <dt class="text-black/55 dark:text-white/55">{m.label}</dt>
          <dd class="font-semibold tabular-nums">{fmt(m.value)}</dd>
        </div>
      {/each}
    </dl>
    <p class="truncate text-[8.5px] text-black/35 dark:text-white/35">{tr(profile.metrics.updated)}</p>
  </div>
</div>
