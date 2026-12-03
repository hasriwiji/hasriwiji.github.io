<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, profile } from '../data/profile';

  let { onopen }: { onopen: (id: string) => void } = $props();

  let clock = $state('');
  let short = $state('');

  onMount(() => {
    const tick = () => {
      const d = new Date();
      const day = d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
      const time = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      clock = `${day}  ${time}`;
      short = time;
    };
    tick();
    const t = setInterval(tick, 10000);
    return () => clearInterval(t);
  });

  const menu = folders.filter((f) => ['tentang', 'riset', 'publikasi', 'pengajaran'].includes(f.id));
</script>

<header
  class="fixed inset-x-0 top-0 z-[1000] hidden h-8 xl:flex items-center gap-1 px-3 text-[13px] text-[#1c1c1e] bg-white/60 backdrop-blur-xl border-b border-black/[0.06]"
>
  <span class="mr-2 ml-1 text-[15px] font-bold" aria-hidden="true">∑</span>
  <span class="mr-2 font-bold">{profile.greetingName.replace(/[[\]]/g, '') || 'Portofolio'}</span>
  <nav aria-label="Menu" class="hidden sm:flex">
    {#each menu as m}
      <button
        onclick={() => onopen(m.id)}
        class="rounded-md px-2.5 py-0.5 font-medium transition hover:bg-black/[0.07] focus-visible:bg-black/10 focus-visible:outline-none"
      >
        {m.title}
      </button>
    {/each}
  </nav>

  <div class="ml-auto flex items-center gap-3.5 pr-1" aria-hidden="true">
    <!-- Wi-Fi -->
    <svg viewBox="0 0 24 24" class="hidden size-4 sm:block" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
      <path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" />
    </svg>
    <!-- Baterai -->
    <svg viewBox="0 0 28 14" class="hidden h-3.5 sm:block" fill="none" stroke="currentColor">
      <rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.6" />
      <rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" />
      <path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.6" />
    </svg>
    <!-- Cari -->
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" />
    </svg>
    <!-- Pusat Kontrol -->
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="5" width="18" height="5.5" rx="2.75" /><rect x="3" y="13.5" width="18" height="5.5" rx="2.75" />
      <circle cx="15.5" cy="7.75" r="1.6" fill="currentColor" /><circle cx="8.5" cy="16.25" r="1.6" fill="currentColor" />
    </svg>
  </div>
  <span class="min-w-[9.5rem] pl-2 text-right font-medium whitespace-pre tabular-nums">{clock}</span>
</header>

<!-- HP dan tablet: status bar ala iOS/iPadOS -->
<div
  class="fixed inset-x-0 top-0 z-[1000] flex h-11 items-center justify-between bg-[#fbfbfa]/80 px-6 text-[15px] font-semibold text-[#1c1c1e] backdrop-blur-xl xl:hidden"
  aria-hidden="true"
>
  <span class="tabular-nums">{short}</span>
  <div class="flex items-center gap-1.5">
    <svg viewBox="0 0 18 12" class="h-3" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></svg>
    <svg viewBox="0 0 28 14" class="h-3.5" fill="none" stroke="currentColor"><rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.5" /><rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" /><path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.5" /></svg>
  </div>
</div>
