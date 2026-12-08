<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, profile } from '../data/profile';
  import { loc, settings, t, tr } from '../lib/settings.svelte';
  import ControlCentre from './ControlCentre.svelte';
  import CalendarPopover from './CalendarPopover.svelte';

  let { onopen, onsearch }: { onopen: (id: string) => void; onsearch: () => void } = $props();

  let now = $state<Date | null>(null);

  onMount(() => {
    now = new Date();
    const t = setInterval(() => (now = new Date()), 10000);
    return () => clearInterval(t);
  });

  const short = $derived(now ? now.toLocaleTimeString(loc(), { hour: '2-digit', minute: '2-digit' }) : '');
  const clock = $derived(now ? `${now.toLocaleDateString(loc(), { weekday: 'short', day: 'numeric', month: 'short' })}  ${short}` : '');

  const menu = folders.filter((f) => ['tentang', 'riset', 'publikasi', 'pengajaran'].includes(f.id));
  let cc = $state(false);

  let calOpen = $state(false);

  function toggleCc() {
    cc = !cc;
    calOpen = false;
  }
  const btn = 'grid place-items-center rounded-md transition hover:bg-black/[0.07] dark:hover:bg-white/10 focus-visible:bg-black/10 focus-visible:outline-none';
</script>

{#snippet modeIcon(cls: string)}
  {#if settings.dark}
    <svg viewBox="0 0 24 24" class={cls} fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" /></svg>
  {:else}
    <svg viewBox="0 0 24 24" class={cls} fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
  {/if}
{/snippet}

{#snippet chevron()}
  <svg viewBox="0 0 12 12" class="size-2.5 opacity-60" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" /></svg>
{/snippet}

{#snippet searchIcon()}
  <svg viewBox="0 0 24 24" class="size-[15px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 20.5 20.5" />
  </svg>
{/snippet}

<header
  class="fixed inset-x-0 top-0 z-[1000] hidden h-8 xl:flex items-center gap-1 px-3 text-[13px] text-[#1c1c1e] bg-white/60 backdrop-blur-xl border-b border-black/[0.06] dark:bg-[#1c1c20]/60 dark:text-[#f5f5f7] dark:border-white/[0.08]"
>
  <span class="mr-2 ml-1 text-[15px] font-bold" aria-hidden="true">∑</span>
  <span class="mr-2 font-bold">{profile.greetingName.replace(/[[\]]/g, '') || 'Portofolio'}</span>
  <nav aria-label="Menu" class="hidden sm:flex">
    {#each menu as m}
      <button
        onclick={() => onopen(m.id)}
        class="rounded-md px-2.5 py-0.5 font-medium transition hover:bg-black/[0.07] focus-visible:bg-black/10 focus-visible:outline-none dark:hover:bg-white/10"
      >
        {tr(m.title)}
      </button>
    {/each}
  </nav>

  <!-- Urutan ala macOS: baterai, Wi-Fi, Spotlight, Pusat Kontrol, jam.
       Setiap ikon menempati kotak setinggi 24px dengan jarak sama rata -->
  <div class="ml-auto flex items-center gap-0.5">
    <!-- Baterai dan Wi-Fi: hiasan -->
    <span class="hidden h-6 w-8 place-items-center sm:grid" aria-hidden="true">
      <svg viewBox="0 0 28 14" class="h-3.5" fill="none" stroke="currentColor">
        <rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.6" />
        <rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" />
        <path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.6" />
      </svg>
    </span>
    <span class="hidden h-6 w-7 place-items-center sm:grid" aria-hidden="true">
      <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
        <path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" />
      </svg>
    </span>
    <button onclick={onsearch} class="{btn} h-6 w-7" aria-label="{t('search')} (⌘K)" title="{t('search')} (⌘K)">
      {@render searchIcon()}
    </button>
    <!-- Pusat Kontrol: ikon polos dua sakelar ala macOS; membuka panel tema dan bahasa -->
    <button
      onclick={toggleCc}
      aria-expanded={cc}
      aria-label={t('controlCentre')}
      title={t('controlCentre')}
      class="grid h-6 w-7 place-items-center rounded-md transition focus-visible:outline-2 focus-visible:outline-[#d6336c] {cc ? 'bg-black/[0.1] dark:bg-white/15' : 'hover:bg-black/[0.07] dark:hover:bg-white/10'}"
    >
      <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="7" rx="3.5" /><circle cx="17.9" cy="7.5" r="2" fill="currentColor" stroke="none" />
        <rect x="2.5" y="13" width="19" height="7" rx="3.5" /><circle cx="6.1" cy="16.5" r="2" fill="currentColor" stroke="none" />
      </svg>
    </button>
  </div>
  <!-- Tanggal: klik untuk membuka kalender bulanan -->
  <button
    onclick={() => ((calOpen = !calOpen), (cc = false))}
    aria-expanded={calOpen}
    aria-label={t('calendar')}
    class="ml-1.5 rounded-md px-2 py-0.5 text-right font-medium whitespace-pre tabular-nums transition focus-visible:outline-2 focus-visible:outline-[#d6336c] {calOpen ? 'bg-black/[0.1] dark:bg-white/15' : 'hover:bg-black/[0.07] dark:hover:bg-white/10'}"
  >{clock}</button>
</header>

<!-- HP dan tablet: status bar ala iOS/iPadOS -->
<div
  class="fixed inset-x-0 top-0 z-[1000] flex h-11 items-center justify-between bg-[#fdf8f6]/95 px-6 text-[15px] font-semibold text-[#1c1c1e] backdrop-blur-xl xl:hidden dark:bg-[#1c1519]/95 dark:text-[#f5f5f7]"
>
  <span class="tabular-nums" aria-hidden="true">{short}</span>
  <div class="relative -mr-2">
  <button
    onclick={toggleCc}
    aria-expanded={cc}
    aria-label={t('controlCentre')}
    class="flex items-center gap-1.5 rounded-full py-1 pr-2 pl-1 transition {cc ? 'bg-black/[0.08] dark:bg-white/15' : ''} focus-visible:outline-2 focus-visible:outline-[#d6336c]"
  >
    <span class="flex h-6 items-center gap-1 rounded-full bg-black/[0.07] px-2 text-[12px] font-bold ring-1 ring-black/[0.08] dark:bg-white/12 dark:ring-white/10">
      {@render modeIcon('size-3.5')}{settings.lang.toUpperCase()}{@render chevron()}
    </span>
    <svg viewBox="0 0 18 12" class="h-3" fill="currentColor" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></svg>
    <svg viewBox="0 0 28 14" class="h-3.5" fill="none" stroke="currentColor" aria-hidden="true"><rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.5" /><rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" /><path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.5" /></svg>
  </button>
  </div>
</div>

<ControlCentre bind:open={cc} />
<CalendarPopover bind:open={calOpen} />
