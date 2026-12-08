<script lang="ts">
  import { onMount } from 'svelte';
  import { fade } from 'svelte/transition';
  import { concepts } from '../data/concepts';
  import { t, tr } from '../lib/settings.svelte';
  import { draggable } from '../lib/drag';

  // Konsep statistik hari ini: berganti tiap hari (tanggal lokal pengunjung), bisa digeser manual
  let { cls, kicker, navBtn }: { cls: string; kicker: string; navBtn: string } = $props();

  let i = $state(0);
  let today = $state(0);

  onMount(() => {
    const d = new Date();
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    today = i = day % concepts.length;
  });

  const c = $derived(concepts[i]);
  const step = (d: number) => (i = (i + d + concepts.length) % concepts.length);
</script>

<div use:draggable class="{cls} col-span-2 flex flex-col p-4 sm:h-[150px]">
  <div class="flex items-center justify-between gap-2">
    <p class="{kicker} text-[#e67700] dark:text-[#ffc078]">{i === today ? t('conceptToday') : t('concept')}</p>
    <div class="-my-1 -mr-1.5 flex">
      <button onclick={() => step(-1)} aria-label={t('prev')} class={navBtn}><svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
      <button onclick={() => step(1)} aria-label={t('next')} class={navBtn}><svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
    </div>
  </div>
  {#key i}
    <div in:fade={{ duration: 160 }} class="mt-1.5 flex min-h-0 flex-1 flex-col" aria-live="polite">
      <p class="truncate text-[16px] leading-tight font-bold tracking-tight">{tr(c.name)}</p>
      <p class="mt-1 line-clamp-3 text-[12px] leading-[1.4] text-black/60 dark:text-white/65">{tr(c.text)}</p>
      {#if c.formula}
        <p class="mt-auto self-start rounded-md bg-[#f59f00]/[0.13] px-1.5 py-0.5 font-serif text-[11.5px] text-[#b35900] italic dark:bg-[#f59f00]/15 dark:text-[#ffd8a8]">{tr(c.formula)}</p>
      {/if}
    </div>
  {/key}
</div>
