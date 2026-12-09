<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { setDark, setLang, settings, t } from '../lib/settings.svelte';

  // Pusat Kontrol ala macOS Tahoe: modul kapsul kaca dengan ikon bulat. Ikon berwarna aksen
  // saat aktif; tidak ada sakelar ala iOS. Kapsul Bahasa dibuka seperti modul Wi-Fi:
  // panel berganti menjadi daftar pilihan bertanda centang.
  // Pencarian ada di menu bar (⌘K); unduh CV ada di jendela Profil.
  let { open = $bindable(false) }: { open?: boolean } = $props();

  let view = $state<'main' | 'lang'>('main');
  $effect(() => {
    if (!open) view = 'main';
  });

  const langs = [
    ['id', 'Indonesia'],
    ['en', 'English'],
  ] as const;
  const langName = $derived(langs.find(([c]) => c === settings.lang)?.[1] ?? '');

  const pill = 'flex h-[52px] min-w-0 items-center gap-2.5 rounded-full bg-white/65 pr-3 pl-1.5 text-left shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.05)] transition hover:bg-white/85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:bg-white/[0.1] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.08)] dark:hover:bg-white/[0.15]';
  const circle = 'grid size-10 shrink-0 place-items-center rounded-full transition';
  const on = 'bg-[#d6336c] text-white dark:bg-[#f06595]';
  const off = 'bg-black/[0.07] text-black/70 dark:bg-white/15 dark:text-white/85';

  function onkeydown(e: KeyboardEvent) {
    if (!open || e.key !== 'Escape') return;
    e.stopPropagation();
    // Escape di daftar Bahasa kembali ke panel utama dulu, seperti macOS
    if (view === 'lang') view = 'main';
    else open = false;
  }
</script>

<svelte:window onkeydowncapture={onkeydown} />

{#snippet moon()}
  <svg viewBox="0 0 24 24" class="size-[18px]" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" /></svg>
{/snippet}
{#snippet globe()}
  <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3Z" /></svg>
{/snippet}

{#if open}
  <button aria-label={t('close')} tabindex="-1" onclick={() => (open = false)} class="fixed inset-0 z-[1100] cursor-default" transition:fade={{ duration: 100 }}></button>
  <div
    role="dialog"
    aria-label={t('controlCentre')}
    transition:scale={{ start: 0.96, duration: 140 }}
    class="glass-menu fixed top-12 right-2 z-[1101] w-[min(330px,calc(100vw-16px))] origin-top-right rounded-[24px] p-2.5 text-[13px] xl:top-9"
  >
    {#if view === 'main'}
      <div class="grid grid-cols-2 gap-2.5">
        <!-- Mode gelap: ketuk kapsul untuk menyalakan/mematikan -->
        <button onclick={() => setDark(!settings.dark)} aria-pressed={settings.dark} class={pill}>
          <span class="{circle} {settings.dark ? on : off}">{@render moon()}</span>
          <span class="min-w-0 leading-tight">
            <span class="block truncate font-semibold">{t('darkOn')}</span>
            <span class="block truncate text-[11px] opacity-55">{settings.dark ? t('on') : t('off')}</span>
          </span>
        </button>
        <!-- Bahasa: membuka daftar pilihan -->
        <button onclick={() => (view = 'lang')} aria-haspopup="true" class={pill}>
          <span class="{circle} {on}">{@render globe()}</span>
          <span class="min-w-0 leading-tight">
            <span class="block truncate font-semibold">{t('langLabel')}</span>
            <span class="block truncate text-[11px] opacity-55">{langName}</span>
          </span>
        </button>
      </div>
    {:else}
      <!-- Daftar Bahasa ala modul Wi-Fi yang dibuka: judul, garis, pilihan dengan centang -->
      <div in:fade={{ duration: 120 }}>
        <button onclick={() => (view = 'main')} class="flex w-full items-center gap-2.5 rounded-[14px] p-1.5 text-left transition hover:bg-black/[0.05] focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:hover:bg-white/[0.08]" aria-label="{t('back')}: {t('controlCentre')}">
          <span class="{circle} {on}">{@render globe()}</span>
          <span class="flex-1 text-[15px] font-semibold">{t('langLabel')}</span>
          <svg viewBox="0 0 24 24" class="mr-1 size-4 opacity-45" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
        </button>
        <div class="mx-1.5 my-1.5 h-px bg-black/[0.08] dark:bg-white/10"></div>
        <ul role="group" aria-label={t('langLabel')}>
          {#each langs as [code, name]}
            <li>
              <button
                onclick={() => setLang(code)}
                aria-pressed={settings.lang === code}
                class="flex h-8 w-full items-center justify-between rounded-[8px] px-2.5 text-left transition hover:bg-black/[0.05] focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:hover:bg-white/[0.08]"
              >
                {name}
                {#if settings.lang === code}
                  <svg viewBox="0 0 24 24" class="size-4 text-[#d6336c] dark:text-[#f06595]" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {/if}
              </button>
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </div>
{/if}
