<script lang="ts">
  import { onMount } from 'svelte';
  import { profile, schedule } from '../data/profile';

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
      weekday: d.toLocaleDateString('id-ID', { weekday: 'long' }),
      today: d.getDate(),
      cells: [...Array(lead).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)],
    };
  });

  // Ilustrasi distribusi normal (bukan data asli)
  const bins = 14;
  const pdf = (z: number) => Math.exp(-(z * z) / 2);
  const bars = Array.from({ length: bins }, (_, i) => pdf(-3 + (6 * (i + 0.5)) / bins));
  const curve = Array.from({ length: 61 }, (_, i) => `${(i / 60) * 280},${62 - pdf(-3 + i / 10) * 54}`).join(' ');

  const fmt = (n: number | null) => (n === null ? '—' : n.toLocaleString('id-ID'));
  const metrics = [
    { label: 'Sitasi', value: profile.metrics.citations },
    { label: 'h-index', value: profile.metrics.hIndex },
    { label: 'i10-index', value: profile.metrics.i10 },
    { label: 'Publikasi', value: profile.metrics.publications },
  ];

  const initial = profile.greetingName.replace(/[[\]]/g, '').slice(0, 1) || 'S';
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-[repeat(4,150px)]">
  <!-- Jam (kecil) -->
  <div class="glass grid aspect-square place-items-center rounded-[22px] p-2.5 max-sm:aspect-auto" aria-hidden="true">
    <svg viewBox="0 0 100 100" class="size-full max-sm:max-w-[150px]">
      {#each Array(60) as _, i}
        {#if i % 5 === 0}
          <line x1="50" y1="5" x2="50" y2="11" stroke="#8e8e93" stroke-width="2" stroke-linecap="round" transform="rotate({i * 6} 50 50)" />
        {/if}
      {/each}
      <text x="50" y="33" text-anchor="middle" font-size="7.5" font-weight="700" letter-spacing="0.6" fill="#8e8e93">SBY</text>
      <line x1="50" y1="50" x2="50" y2="29" stroke="#1c1c1e" stroke-width="3.6" stroke-linecap="round" transform="rotate({hourDeg} 50 50)" />
      <line x1="50" y1="50" x2="50" y2="14" stroke="#1c1c1e" stroke-width="2.4" stroke-linecap="round" transform="rotate({minDeg} 50 50)" />
      {#if now}
        <line x1="50" y1="58" x2="50" y2="10" stroke="#ff3b30" stroke-width="1" stroke-linecap="round" transform="rotate({secDeg} 50 50)" />
      {/if}
      <circle cx="50" cy="50" r="2.4" fill="#1c1c1e" />
      <circle cx="50" cy="50" r="1.1" fill="#ff3b30" />
    </svg>
  </div>

  <!-- Kalender (kecil) -->
  <div class="glass rounded-[22px] px-3.5 py-3 sm:aspect-square">
    <p class="text-[10px] leading-none font-bold tracking-wide text-[#ff3b30] uppercase">{now ? cal.weekday : ' '}</p>
    <p class="mt-0.5 font-display text-[26px] leading-none font-semibold tabular-nums">{now ? cal.today : ' '}</p>
    <div class="mt-2 grid grid-cols-7 text-center text-[7.5px] leading-[13px] font-semibold text-black/60 tabular-nums">
      {#each ['M', 'S', 'S', 'R', 'K', 'J', 'S'] as d}<span class="text-black/35">{d}</span>{/each}
      {#if now}
        {#each cal.cells as c}
          <span class="mx-auto grid size-[13px] place-items-center rounded-full {c === cal.today ? 'bg-[#1c1c1e] text-white' : ''}">{c || ''}</span>
        {/each}
      {/if}
    </div>
  </div>

  <!-- Jadwal (sedang), gaya widget Kalender "Up Next" -->
  <div class="glass col-span-2 rounded-[22px] p-4 sm:h-[150px]">
    <p class="text-[10px] font-bold tracking-wide text-[#ff3b30] uppercase">Jadwal minggu ini</p>
    <ul class="mt-2 space-y-1.5">
      {#each schedule as s}
        <li class="flex gap-2">
          <span class="w-[3px] shrink-0 rounded-full" style="background:{s.color}"></span>
          <div class="min-w-0 text-[11.5px] leading-tight">
            <p class="truncate font-semibold">{s.title}</p>
            <p class="truncate text-black/50">{s.time} · {s.place}</p>
          </div>
        </li>
      {/each}
    </ul>
  </div>

  <!-- Grafik (sedang), gaya widget Screen Time -->
  <figure class="glass col-span-2 rounded-[22px] p-4 sm:h-[150px]">
    <figcaption class="flex items-baseline justify-between">
      <span class="text-[10px] font-bold tracking-wide text-[#007aff] uppercase">Distribusi normal</span>
      <span class="font-mono text-[10px] text-black/45">μ = 0, σ = 1</span>
    </figcaption>
    <svg viewBox="0 0 280 70" class="mt-2 w-full" aria-hidden="true">
      {#each [16, 34, 52] as gy}
        <line x1="0" x2="280" y1={gy} y2={gy} stroke="rgb(0 0 0 / 0.07)" stroke-dasharray="2 3" />
      {/each}
      {#each bars as h, i}
        <rect x={(i * 280) / bins + 3} y={62 - h * 54} width={280 / bins - 6} height={h * 54} rx="2.5" fill="#5ac8fa" />
      {/each}
      <polyline points={curve} fill="none" stroke="#007aff" stroke-width="2" stroke-linecap="round" />
      <line x1="0" x2="280" y1="62.5" y2="62.5" stroke="rgb(0 0 0 / 0.15)" />
    </svg>
    <div class="mt-0.5 flex justify-between font-mono text-[9px] text-black/40"><span>−3σ</span><span>0</span><span>+3σ</span></div>
  </figure>

  <!-- Foto (kecil) -->
  <div class="glass aspect-square overflow-hidden rounded-[22px]">
    {#if profile.photo}
      <img src={profile.photo} alt="Foto {profile.name}" class="size-full object-cover" width="300" height="300" loading="lazy" />
    {:else}
      <div class="grid size-full place-items-center bg-gradient-to-br from-[#e8eefc] to-[#d6def5] font-display text-5xl font-bold text-[#3b5bdb]">{initial}</div>
    {/if}
  </div>

  <!-- Metrik (kecil), gaya widget Stocks -->
  <div class="glass flex aspect-square flex-col rounded-[22px] px-3.5 py-3">
    <p class="text-[10px] font-bold tracking-wide text-[#34c759] uppercase">Scholar</p>
    <dl class="mt-1 flex-1 space-y-[3px] text-[11px]">
      {#each metrics as m}
        <div class="flex items-baseline justify-between gap-2">
          <dt class="text-black/55">{m.label}</dt>
          <dd class="font-semibold tabular-nums">{fmt(m.value)}</dd>
        </div>
      {/each}
    </dl>
    <p class="truncate text-[8.5px] text-black/35">{profile.metrics.updated}</p>
  </div>
</div>
