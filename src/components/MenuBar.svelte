<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, profile } from '../data/profile';
  import { loc, t, tr } from '../lib/settings.svelte';
  import ControlCentre from './ControlCentre.svelte';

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
  const btn = 'grid place-items-center rounded-md transition hover:bg-black/[0.07] dark:hover:bg-white/10 focus-visible:bg-black/10 focus-visible:outline-none';
</script>

{#snippet searchIcon()}
  <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" />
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

  <div class="ml-auto flex items-center gap-2 pr-1">
    <!-- Wi-Fi dan baterai: hiasan -->
    <svg viewBox="0 0 24 24" class="mx-1 hidden size-4 sm:block" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
      <path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" />
    </svg>
    <svg viewBox="0 0 28 14" class="mx-1 hidden h-3.5 sm:block" fill="none" stroke="currentColor" aria-hidden="true">
      <rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.6" />
      <rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" />
      <path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.6" />
    </svg>
    <button onclick={onsearch} class="{btn} size-6" aria-label="{t('search')} (⌘K)" title="{t('search')} (⌘K)">
      {@render searchIcon()}
    </button>
    <!-- Pusat Kontrol: tema, bahasa, unduh CV -->
    <button
      onclick={() => (cc = !cc)}
      aria-expanded={cc}
      aria-label={t('controlCentre')}
      title={t('controlCentre')}
      class="{btn} h-6 w-7 {cc ? 'bg-black/[0.1] dark:bg-white/15' : ''}"
    >
      <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <rect x="3" y="5" width="18" height="5.5" rx="2.75" /><rect x="3" y="13.5" width="18" height="5.5" rx="2.75" />
        <circle cx="15.5" cy="7.75" r="1.6" fill="currentColor" /><circle cx="8.5" cy="16.25" r="1.6" fill="currentColor" />
      </svg>
    </button>
  </div>
  <span class="min-w-[9.5rem] pl-2 text-right font-medium whitespace-pre tabular-nums">{clock}</span>
</header>

<!-- HP dan tablet: status bar ala iOS/iPadOS -->
<div
  class="fixed inset-x-0 top-0 z-[1000] flex h-11 items-center justify-between bg-[#fbfbfa]/80 px-6 text-[15px] font-semibold text-[#1c1c1e] backdrop-blur-xl xl:hidden dark:bg-[#16161a]/80 dark:text-[#f5f5f7]"
>
  <span class="tabular-nums" aria-hidden="true">{short}</span>
  <button
    onclick={() => (cc = !cc)}
    aria-expanded={cc}
    aria-label={t('controlCentre')}
    class="-mr-2 flex items-center gap-1.5 rounded-full px-2 py-1 transition {cc ? 'bg-black/[0.08] dark:bg-white/15' : ''} focus-visible:outline-2 focus-visible:outline-[#007aff]"
  >
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="5.5" rx="2.75" /><rect x="3" y="13.5" width="18" height="5.5" rx="2.75" /><circle cx="15.5" cy="7.75" r="1.6" fill="currentColor" /><circle cx="8.5" cy="16.25" r="1.6" fill="currentColor" /></svg>
    <svg viewBox="0 0 18 12" class="h-3" fill="currentColor" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></svg>
    <svg viewBox="0 0 28 14" class="h-3.5" fill="none" stroke="currentColor" aria-hidden="true"><rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.5" /><rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" /><path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.5" /></svg>
  </button>
</div>

<ControlCentre bind:open={cc} {onsearch} />
