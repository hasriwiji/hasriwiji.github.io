<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { setDark, setLang, settings, t } from '../lib/settings.svelte';

  // Panel Pusat Kontrol ala macOS: tema, bahasa, pencarian, dan unduh CV.
  let { open = $bindable(false), onsearch }: { open?: boolean; onsearch: () => void } = $props();

  const cvHref = $derived(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}cv/?lang=${settings.lang}&print=1`);

  const tile = 'rounded-[16px] bg-white/80 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.06)] dark:bg-white/[0.09] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.06)]';
  const circle = 'grid size-8 shrink-0 place-items-center rounded-full transition';
  const circleOff = 'bg-black/[0.08] text-[#1c1c1e] dark:bg-white/15 dark:text-white';
  const circleOn = 'bg-[#007aff] text-white';

  function onkeydown(e: KeyboardEvent) {
    if (open && e.key === 'Escape') {
      e.stopPropagation();
      open = false;
    }
  }
</script>

<svelte:window onkeydowncapture={onkeydown} />

{#if open}
  <button aria-label={t('close')} tabindex="-1" onclick={() => (open = false)} class="fixed inset-0 z-[1100] cursor-default" transition:fade={{ duration: 100 }}></button>
  <div
    role="dialog"
    aria-label={t('controlCentre')}
    transition:scale={{ start: 0.96, duration: 140 }}
    class="glass-menu fixed top-12 right-2 z-[1101] grid w-[min(320px,calc(100vw-16px))] origin-top-right grid-cols-2 gap-2.5 rounded-[22px] p-2.5 text-[13px] xl:top-9"
  >
    <!-- Mode gelap -->
    <button onclick={() => setDark(!settings.dark)} aria-pressed={settings.dark} class="{tile} col-span-2 flex items-center gap-3 p-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#007aff]">
      <span class="{circle} {settings.dark ? circleOn : circleOff}">
        <svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" /></svg>
      </span>
      <span class="flex-1">
        <span class="block font-semibold">{t('darkOn')}</span>
        <span class="block text-[11px] opacity-55">{settings.dark ? t('on') : t('off')}</span>
      </span>
      <!-- sakelar ala iOS -->
      <span class="relative h-[22px] w-[38px] shrink-0 rounded-full transition {settings.dark ? 'bg-[#34c759]' : 'bg-black/15 dark:bg-white/20'}" aria-hidden="true">
        <span class="absolute top-[2px] left-[2px] size-[18px] rounded-full bg-white shadow transition-transform {settings.dark ? 'translate-x-4' : ''}"></span>
      </span>
    </button>

    <!-- Bahasa -->
    <div class="{tile} col-span-2 p-2.5">
      <div class="mb-2 flex items-center gap-3">
        <span class="{circle} {circleOn}">
          <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3Z" /></svg>
        </span>
        <span class="font-semibold">{t('langLabel')}</span>
      </div>
      <div role="group" aria-label={t('langLabel')} class="grid grid-cols-2 gap-1 rounded-[11px] bg-black/[0.06] p-[3px] dark:bg-white/10">
        {#each [['id', 'Indonesia'], ['en', 'English']] as [code, name]}
          <button
            onclick={() => setLang(code as 'id' | 'en')}
            aria-pressed={settings.lang === code}
            class="rounded-[8px] py-1.5 font-semibold transition focus-visible:outline-2 focus-visible:outline-[#007aff] {settings.lang === code ? 'bg-white text-[#1c1c1e] shadow-[0_1px_3px_rgb(0_0_0/0.15)]' : 'opacity-60 hover:opacity-100'}"
          >{name}</button>
        {/each}
      </div>
    </div>

    <!-- Cari -->
    <button
      onclick={() => {
        open = false;
        onsearch();
      }}
      class="{tile} flex flex-col items-start gap-2 p-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#007aff]"
    >
      <span class="{circle} {circleOff}">
        <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
      </span>
      <span class="font-semibold">{t('search')} <span class="font-normal opacity-50">⌘K</span></span>
    </button>

    <!-- Unduh CV -->
    <a href={cvHref} target="_blank" rel="noopener" onclick={() => (open = false)} class="{tile} flex flex-col items-start gap-2 p-2.5 focus-visible:outline-2 focus-visible:outline-[#007aff]">
      <span class="{circle} {circleOff}">
        <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
      </span>
      <span class="font-semibold">{t('cvShort')} <span class="font-normal opacity-50">PDF</span></span>
    </a>
  </div>
{/if}
