<script lang="ts">
  // Status bar iPhone (HIG Status bars): jam di kiri, Dynamic Island di tengah,
  // sinyal, Wi-Fi, dan baterai di kanan. iPad (tablet): jam dan tanggal di kiri, Wi-Fi dan
  // persen baterai di kanan, tanpa Dynamic Island (gambar iPadOS 26 di Apple Newsroom).
  // Di perangkat sentuh asli status bar sistem sudah ada, jadi yang tiruan ini disembunyikan.
  import { onMount } from 'svelte';
  import { settings } from '../lib/settings.svelte';

  let now = $state(new Date());
  onMount(() => {
    const id = setInterval(() => (now = new Date()), 15000);
    return () => clearInterval(id);
  });
  const date = $derived(now.toLocaleDateString(settings.lang === 'id' ? 'id-ID' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', ''));
  const time = $derived(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }).replace(/^0/, ''));
</script>

<div class="phone-status pointer-events-none fixed inset-x-0 top-0 z-[2000] grid h-[54px] grid-cols-[1fr_126px_1fr] items-center px-2 text-white transition-colors md:flex md:h-8 md:justify-between md:px-6 xl:hidden" aria-hidden="true">
  <span class="text-center text-[17px] font-semibold tracking-tight tabular-nums md:text-[14px]">{time}<span class="hidden md:inline">&nbsp; {date}</span></span>
  <span class="status-island h-[37px] w-[126px] rounded-full bg-black md:hidden"></span>
  <span class="flex items-center justify-center gap-[6px]">
    <!-- Sinyal seluler: 4 batang -->
    <svg viewBox="0 0 18 12" class="h-[12px] w-[18px] md:hidden" fill="currentColor"><rect x="0" y="8" width="3.2" height="4" rx="1" /><rect x="4.8" y="5.5" width="3.2" height="6.5" rx="1" /><rect x="9.6" y="3" width="3.2" height="9" rx="1" /><rect x="14.4" y="0" width="3.2" height="12" rx="1" /></svg>
    <!-- Wi-Fi -->
    <svg viewBox="0 0 16 12" class="h-[12px] w-[16px]" fill="currentColor"><path d="M8 2.3c2.4 0 4.6.9 6.2 2.5l1.2-1.3A10.4 10.4 0 0 0 8 .5 10.4 10.4 0 0 0 .6 3.5l1.2 1.3A8.6 8.6 0 0 1 8 2.3z" /><path d="M8 5.8c1.5 0 2.8.6 3.8 1.5l1.2-1.3A7.2 7.2 0 0 0 8 4c-1.9 0-3.7.7-5 2l1.2 1.3c1-1 2.3-1.5 3.8-1.5z" /><path d="M8 9.2c.6 0 1.1.2 1.5.6L8 11.5 6.5 9.8c.4-.4.9-.6 1.5-.6z" /></svg>
    <!-- Baterai (iPad: persen di depannya) -->
    <span class="hidden text-[13px] font-semibold md:inline">100%</span>
    <span class="flex items-center gap-[1px]"><span class="relative h-[13px] w-[25px] rounded-[4px] border border-current/40 p-[1.5px]"><span class="block h-full w-[80%] rounded-[2px] bg-current"></span></span><span class="h-[4px] w-[1.5px] rounded-r-sm bg-current/40"></span></span>
  </span>
</div>
