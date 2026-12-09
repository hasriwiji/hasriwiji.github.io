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

<ControlCentre bind:open={cc} />
<CalendarPopover bind:open={calOpen} />
