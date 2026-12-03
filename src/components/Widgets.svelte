<script lang="ts">
  import { onMount } from 'svelte';
  import { profile } from '../data/profile';

  let now = $state<Date | null>(null);

  onMount(() => {
    now = new Date();
    const t = setInterval(() => (now = new Date()), 1000);
    return () => clearInterval(t);
  });

  // Jam analog
  const hourDeg = $derived(now ? ((now.getHours() % 12) + now.getMinutes() / 60) * 30 : 300);
  const minDeg = $derived(now ? now.getMinutes() * 6 : 60);
  const secDeg = $derived(now ? now.getSeconds() * 6 : 0);

  // Kalender bulan ini, minggu dimulai Senin
  const cal = $derived.by(() => {
    const d = now ?? new Date(2026, 0, 1);
    const first = new Date(d.getFullYear(), d.getMonth(), 1);
    const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7;
    return {
      month: d.toLocaleDateString('id-ID', { month: 'long' }),
      weekday: d.toLocaleDateString('id-ID', { weekday: 'long' }),
      today: d.getDate(),
      cells: [...Array(lead).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)],
    };
  });

  // Histogram berbentuk normal dengan sedikit variasi tetap (bukan data asli)
  const bins = 15;
  const noise = [0.9, 1.1, 0.95, 1.05, 1.0, 0.92, 1.08, 1.0, 0.97, 1.06, 0.94, 1.03, 0.98, 1.1, 0.9];
  const pdf = (z: number) => Math.exp(-(z * z) / 2);
  const bars = Array.from({ length: bins }, (_, i) => {
    const z = -3 + (6 * (i + 0.5)) / bins;
    return pdf(z) * noise[i];
  });
  const curve = Array.from({ length: 61 }, (_, i) => {
    const z = -3 + i / 10;
    return `${(i / 60) * 200},${76 - pdf(z) * 64}`;
  }).join(' ');

  const fmt = (n: number | null) => (n === null ? '—' : n.toLocaleString('id-ID'));
  const metrics = [
    { label: 'Sitasi', value: profile.metrics.citations },
    { label: 'h-index', value: profile.metrics.hIndex },
    { label: 'i10-index', value: profile.metrics.i10 },
    { label: 'Publikasi', value: profile.metrics.publications },
  ];

  const initials = profile.greetingName.replace(/[\[\]]/g, '').slice(0, 1) || 'S';
</script>

<div class="grid grid-cols-2 gap-3 md:w-[19rem]">
  <!-- Jam -->
  <div class="widget grid aspect-square place-items-center p-3" aria-hidden="true">
    <svg viewBox="0 0 100 100" class="size-full">
      {#each Array(12) as _, i}
        <line x1="50" y1="8" x2="50" y2={i % 3 === 0 ? 15 : 12} stroke="#a3a3a3" stroke-width={i % 3 === 0 ? 2 : 1} transform="rotate({i * 30} 50 50)" />
      {/each}
      <line x1="50" y1="50" x2="50" y2="28" stroke="#171717" stroke-width="3.5" stroke-linecap="round" transform="rotate({hourDeg} 50 50)" />
      <line x1="50" y1="50" x2="50" y2="17" stroke="#171717" stroke-width="2.5" stroke-linecap="round" transform="rotate({minDeg} 50 50)" />
      {#if now}
        <line x1="50" y1="56" x2="50" y2="14" stroke="#ea580c" stroke-width="1" transform="rotate({secDeg} 50 50)" />
      {/if}
      <circle cx="50" cy="50" r="2.5" fill="#ea580c" />
    </svg>
  </div>

  <!-- Kalender -->
  <div class="widget p-3">
    <p class="text-[0.65rem] font-bold tracking-wide text-red-600 uppercase">{now ? cal.weekday : ' '}</p>
    <p class="text-sm font-semibold capitalize">{now ? cal.month : ' '}</p>
    <div class="mt-1 grid grid-cols-7 gap-y-0.5 text-center text-[0.55rem] leading-4 text-neutral-500 tabular-nums">
      {#if now}
        {#each cal.cells as c}
          <span class={c === cal.today ? 'rounded-full bg-red-600 font-bold text-white' : ''}>{c || ''}</span>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Grafik distribusi -->
  <figure class="widget col-span-2 p-4">
    <figcaption class="flex items-baseline justify-between text-xs">
      <span class="font-semibold">Distribusi normal</span>
      <span class="font-mono text-neutral-500">N(0, 1)</span>
    </figcaption>
    <svg viewBox="0 0 200 80" class="mt-2 w-full" aria-hidden="true">
      {#each bars as h, i}
        <rect x={(i * 200) / bins + 1.5} y={76 - h * 64} width={200 / bins - 3} height={h * 64} rx="1.5" fill="#bae6fd" />
      {/each}
      <polyline points={curve} fill="none" stroke="#0369a1" stroke-width="1.75" />
      <line x1="0" y1="76.5" x2="200" y2="76.5" stroke="#d4d4d4" />
    </svg>
  </figure>

  <!-- Metrik -->
  <div class="widget col-span-2 p-4">
    <dl class="grid grid-cols-4 gap-2 text-center">
      {#each metrics as m}
        <div>
          <dt class="text-[0.6rem] text-neutral-500">{m.label}</dt>
          <dd class="text-lg font-bold tabular-nums">{fmt(m.value)}</dd>
        </div>
      {/each}
    </dl>
    <p class="mt-2 text-center text-[0.6rem] text-neutral-400">Sumber: {profile.metrics.source}, {profile.metrics.updated}</p>
  </div>

  <!-- Foto -->
  <div class="widget col-span-2 overflow-hidden md:col-span-1 md:aspect-square">
    {#if profile.photo}
      <img src={profile.photo} alt="Foto {profile.name}" class="size-full object-cover" width="300" height="300" loading="lazy" />
    {:else}
      <div class="grid size-full min-h-24 place-items-center bg-gradient-to-br from-sky-100 to-sky-200 text-3xl font-bold text-sky-800">{initials}</div>
    {/if}
  </div>
</div>
