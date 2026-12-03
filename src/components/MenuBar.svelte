<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, profile } from '../data/profile';
  import { loc, setDark, setLang, settings, t, tr } from '../lib/settings.svelte';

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
  const btn = 'grid place-items-center rounded-md transition hover:bg-black/[0.07] dark:hover:bg-white/10 focus-visible:bg-black/10 focus-visible:outline-none';
</script>

{#snippet sun(cls: string)}
  <svg viewBox="0 0 24 24" class={cls} fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
  </svg>
{/snippet}

{#snippet moon(cls: string)}
  <svg viewBox="0 0 24 24" class={cls} fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" /></svg>
{/snippet}

<!-- Tombol segmen: pilihan aktif disorot, seperti kontrol segmen macOS/iOS -->
{#snippet toggles(big: boolean)}
  {@const h = big ? 'h-7' : 'h-[22px]'}
  {@const seg = `${big ? 'h-6 min-w-8 px-2 text-[12px]' : 'h-[18px] min-w-7 px-1.5 text-[11px]'} grid place-items-center rounded-full font-bold transition focus-visible:outline-2 focus-visible:outline-[#007aff]`}
  {@const on = 'bg-white text-[#1c1c1e] shadow-[0_1px_3px_rgb(0_0_0/0.18)] dark:bg-white/90'}
  {@const off = 'opacity-60 hover:opacity-100'}
  {@const icon = big ? 'size-3.5' : 'size-3'}
  <div role="group" aria-label="Bahasa / Language" class="flex {h} items-center gap-0.5 rounded-full bg-black/[0.08] p-0.5 dark:bg-white/[0.14]">
    <button onclick={() => setLang('id')} aria-pressed={settings.lang === 'id'} class="{seg} {settings.lang === 'id' ? on : off}">ID</button>
    <button onclick={() => setLang('en')} aria-pressed={settings.lang === 'en'} class="{seg} {settings.lang === 'en' ? on : off}">EN</button>
  </div>
  <div role="group" aria-label={t('darkOn')} class="flex {h} items-center gap-0.5 rounded-full bg-black/[0.08] p-0.5 dark:bg-white/[0.14]">
    <button onclick={() => setDark(false)} aria-pressed={!settings.dark} aria-label={t('darkOff')} title={t('darkOff')} class="{seg} {!settings.dark ? on : off}">{@render sun(icon)}</button>
    <button onclick={() => setDark(true)} aria-pressed={settings.dark} aria-label={t('darkOn')} title={t('darkOn')} class="{seg} {settings.dark ? on : off}">{@render moon(icon)}</button>
  </div>
{/snippet}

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
    {@render toggles(false)}
    <button onclick={onsearch} class="{btn} size-6" aria-label="{t('search')} (⌘K)" title="{t('search')} (⌘K)">
      {@render searchIcon()}
    </button>
  </div>
  <span class="min-w-[9.5rem] pl-2 text-right font-medium whitespace-pre tabular-nums">{clock}</span>
</header>

<!-- HP dan tablet: status bar ala iOS/iPadOS -->
<div
  class="fixed inset-x-0 top-0 z-[1000] flex h-11 items-center justify-between bg-[#fbfbfa]/80 px-6 text-[15px] font-semibold text-[#1c1c1e] backdrop-blur-xl xl:hidden dark:bg-[#16161a]/80 dark:text-[#f5f5f7]"
>
  <span class="tabular-nums" aria-hidden="true">{short}</span>
  <div class="flex items-center gap-1.5">
    {@render toggles(true)}
    <span class="mr-1 ml-1 h-4 w-px bg-current opacity-20" aria-hidden="true"></span>
    <svg viewBox="0 0 18 12" class="h-3" fill="currentColor" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
    <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0 M5.5 12.5a10 10 0 0 1 13 0 M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" fill="currentColor" /></svg>
    <svg viewBox="0 0 28 14" class="h-3.5" fill="none" stroke="currentColor" aria-hidden="true"><rect x="0.75" y="0.75" width="23" height="12.5" rx="3.5" stroke-opacity="0.5" /><rect x="2.5" y="2.5" width="16" height="9" rx="2" fill="currentColor" stroke="none" /><path d="M26 5v4" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.5" /></svg>
  </div>
</div>
