<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { loc, t } from '../lib/settings.svelte';

  // Kalender bulanan ala macOS, terbuka saat tanggal di menu bar diklik.
  // Hari ini ditandai rose; bulan bisa digeser dengan ‹ ›.
  let { open = $bindable(false) }: { open?: boolean } = $props();

  const today = new Date();
  let view = $state(new Date(today.getFullYear(), today.getMonth(), 1));

  // Setiap kali dibuka, kembali ke bulan ini
  $effect(() => {
    if (open) view = new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const isThisMonth = $derived(view.getFullYear() === today.getFullYear() && view.getMonth() === today.getMonth());
  const title = $derived(view.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }));
  const cells = $derived.by(() => {
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [...Array(view.getDay()).fill(0), ...Array.from({ length: days }, (_, i) => i + 1)];
  });

  const step = (d: number) => (view = new Date(view.getFullYear(), view.getMonth() + d, 1));

  function onkeydown(e: KeyboardEvent) {
    if (open && e.key === 'Escape') {
      e.stopPropagation();
      open = false;
    }
  }

  const navBtn = 'grid size-7 place-items-center rounded-full text-black/55 transition hover:bg-black/[0.07] hover:text-black focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white';
</script>

<svelte:window onkeydowncapture={onkeydown} />

{#if open}
  <button aria-label={t('close')} tabindex="-1" onclick={() => (open = false)} class="fixed inset-0 z-[1100] cursor-default" transition:fade={{ duration: 100 }}></button>
  <div
    role="dialog"
    aria-label={t('calendar')}
    transition:scale={{ start: 0.96, duration: 140 }}
    class="glass-menu fixed top-9 right-2 z-[1101] w-[260px] origin-top-right rounded-[22px] p-3.5 text-[13px]"
  >
    <div class="mb-2 flex items-center justify-between pl-1">
      <p class="font-bold capitalize">{title}</p>
      <div class="flex items-center">
        <button onclick={() => step(-1)} aria-label={t('prev')} class={navBtn}>
          <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
        </button>
        <button
          onclick={() => step(0 - (view.getFullYear() - today.getFullYear()) * 12 - (view.getMonth() - today.getMonth()))}
          disabled={isThisMonth}
          class="rounded-full px-2 py-1 text-[11px] font-semibold text-[#d6336c] transition hover:bg-black/[0.07] disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:text-[#f06595] dark:hover:bg-white/10"
        >{t('today')}</button>
        <button onclick={() => step(1)} aria-label={t('next')} class={navBtn}>
          <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </button>
      </div>
    </div>
    <div class="grid grid-cols-7 gap-y-1 text-center tabular-nums">
      {#each [...t('days')] as d}<span class="pb-1 text-[11px] font-semibold text-black/40 dark:text-white/40">{d}</span>{/each}
      {#each cells as c}
        <span
          class="mx-auto grid size-8 place-items-center rounded-full text-[13px]
            {isThisMonth && c === today.getDate() ? 'bg-[#d6336c] font-bold text-white dark:bg-[#f06595]' : 'font-medium'}"
        >{c || ''}</span>
      {/each}
    </div>
  </div>
{/if}
