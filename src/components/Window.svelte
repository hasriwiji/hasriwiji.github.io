<script lang="ts">
  import { onMount } from 'svelte';
  import { scale } from 'svelte/transition';
  import { folders } from '../data/profile';
  import { t, tr } from '../lib/settings.svelte';
  import FolderIcon from './FolderIcon.svelte';
  import WindowContent from './WindowContent.svelte';

  let {
    fid,
    z,
    offset = 0,
    active,
    onclose,
    onfocus,
    onnavigate,
  }: {
    fid: string;
    z: number;
    offset?: number;
    active: boolean;
    onclose: () => void;
    onfocus: () => void;
    onnavigate: (id: string) => void;
  } = $props();

  const folder = $derived(folders.find((f) => f.id === fid)!);

  let x = $state(0);
  let y = $state(0);
  let el: HTMLElement;
  let body: HTMLElement;
  let drag: { px: number; py: number; x: number; y: number } | null = null;

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  onMount(() => {
    const w = el.offsetWidth;
    const step = (offset % 5) * 30;
    x = Math.max(16, (window.innerWidth - w) / 2 - 60 + step);
    y = Math.max(48, window.innerHeight * 0.1 + step);
  });

  let chips: HTMLElement;

  // Riwayat folder untuk tombol ‹ › seperti Finder
  let hist = $state<string[]>([]);
  let pos = $state(0);
  $effect(() => {
    if (hist[pos] === fid) return;
    hist = [...hist.slice(0, pos + 1), fid];
    pos = hist.length - 1;
  });
  function go(d: number) {
    const p = pos + d;
    if (p < 0 || p >= hist.length) return;
    pos = p;
    onnavigate(hist[p]);
  }

  // Kembali ke atas saat pindah folder; di HP chip aktif digeser ke tengah
  $effect(() => {
    fid;
    body?.scrollTo({ top: 0 });
    const c = chips?.querySelector<HTMLElement>('[aria-current="page"]');
    if (c && chips) chips.scrollTo({ left: c.offsetLeft - (chips.clientWidth - c.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
  });

  function down(e: PointerEvent) {
    if (e.button !== 0 || window.innerWidth < 1280) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    drag = { px: e.clientX, py: e.clientY, x, y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function move(e: PointerEvent) {
    if (!drag) return;
    x = Math.min(window.innerWidth - 140, Math.max(-el.offsetWidth + 140, drag.x + e.clientX - drag.px));
    y = Math.min(window.innerHeight - 80, Math.max(34, drag.y + e.clientY - drag.py));
  }

  function up() {
    drag = null;
  }
</script>

{#snippet lights()}
  <div class="group/l flex gap-2">
    <button
      onclick={onclose}
      aria-label="{t('close')} {tr(folder.title)}"
      class="grid size-3 place-items-center rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#ff5f57]' : 'bg-black/15 dark:bg-white/20'} group-hover/l:bg-[#ff5f57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
    >
      <svg viewBox="0 0 12 12" class="size-2 opacity-0 group-hover/l:opacity-100" stroke="#4d0000" stroke-width="1.4" stroke-linecap="round"><path d="M3.5 3.5l5 5m0-5l-5 5" /></svg>
    </button>
    <span aria-hidden="true" class="size-3 rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#febc2e]' : 'bg-black/15 dark:bg-white/20'} group-hover/l:bg-[#febc2e]"></span>
    <span aria-hidden="true" class="size-3 rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#28c840]' : 'bg-black/15 dark:bg-white/20'} group-hover/l:bg-[#28c840]"></span>
  </div>
{/snippet}

<section
  bind:this={el}
  role="dialog"
  aria-label={tr(folder.title)}
  tabindex="-1"
  onpointerdowncapture={onfocus}
  transition:scale={{ start: 0.94, duration: reduced ? 0 : 180, opacity: 0 }}
  style="--x:{x}px;--y:{y}px;z-index:{z}"
  class="fixed flex overflow-hidden bg-[#fcf6f8]/90 text-[#1d1d1f] ring-1 ring-black/10 dark:bg-[#2a2026]/90 dark:text-[#f5f5f7] dark:ring-white/10 backdrop-blur-3xl backdrop-saturate-150 transition-shadow
    {active ? 'shadow-[0_30px_80px_-10px_rgb(0_0_0/0.5),0_0_0_0.5px_rgb(0_0_0/0.2)]' : 'shadow-[0_12px_40px_-8px_rgb(0_0_0/0.35)]'}
    max-md:inset-x-0 max-md:top-12 max-md:bottom-0 max-md:flex-col max-md:rounded-t-[20px] max-md:bg-[#f9f1f4] max-md:backdrop-blur-none max-md:dark:bg-[#150f13]
    md:rounded-[26px] md:max-xl:top-[calc(50%+22px)] md:max-xl:left-1/2 md:max-xl:h-[min(640px,calc(100dvh-76px))] md:max-xl:w-[min(820px,92vw)] md:max-xl:-translate-x-1/2 md:max-xl:-translate-y-1/2
    xl:top-(--y) xl:left-(--x) xl:h-[min(560px,calc(100dvh-140px))] xl:w-[min(820px,94vw)]"
>
  <!-- Sidebar mengambang -->
  <aside
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    class="m-2 hidden w-48 shrink-0 flex-col rounded-[18px] bg-white/55 p-3 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.08),0_1px_6px_rgb(0_0_0/0.06)] dark:bg-white/[0.06] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.08)] select-none md:flex"
  >
    <div class="mb-5 px-1 pt-1">{@render lights()}</div>
    <p class="mb-1 px-2 text-[11px] font-semibold text-black/40 dark:text-white/40">{t('favorites')}</p>
    <ul class="space-y-0.5">
      {#each folders as f}
        <li>
          <button
            onclick={() => onnavigate(f.id)}
            aria-current={f.id === fid ? 'page' : undefined}
            class="flex w-full items-center gap-2 rounded-lg px-2 py-[5px] text-left text-[13px] transition {f.id === fid ? 'bg-black/[0.08] font-semibold dark:bg-white/[0.12]' : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'} focus-visible:outline-2 focus-visible:outline-pink-600"
          >
            <FolderIcon class="h-[15px] w-[18px] shrink-0" />
            {tr(f.title)}
          </button>
        </li>
      {/each}
    </ul>
  </aside>

  <!-- HP: sheet ala iOS dengan tombol Tutup dan pindah folder lewat chip -->
  <div class="shrink-0 md:hidden">
    <div class="mx-auto mt-2 h-1.5 w-10 rounded-full bg-black/15 dark:bg-white/25" aria-hidden="true"></div>
    <div class="flex justify-end px-4 pt-1">
      <button onclick={onclose} class="py-1 text-[17px] font-semibold text-[#d6336c] focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:text-[#f06595]">{t('close')}</button>
    </div>
    <h2 class="px-4 pb-3 text-[30px] leading-tight font-bold tracking-tight">{tr(folder.title)}</h2>
    <!-- Chip folder bisa digeser; ujung kanan memudar sebagai petunjuk -->
    <ul bind:this={chips} class="flex gap-2 overflow-x-auto px-4 pb-3 [mask-image:linear-gradient(to_right,black_85%,transparent)] [scrollbar-width:none]">
      {#each folders as f}
        <li class="shrink-0">
          <button
            onclick={() => onnavigate(f.id)}
            aria-current={f.id === fid ? 'page' : undefined}
            class="rounded-full px-3.5 py-1.5 text-[14px] font-medium {f.id === fid ? 'bg-[#d6336c] text-white dark:bg-[#f06595]' : 'bg-white text-black/75 shadow-[0_0_0_0.5px_rgb(0_0_0/0.08)] dark:bg-[#2a2026] dark:text-white/80'}"
          >{tr(f.title)}</button>
        </li>
      {/each}
    </ul>
  </div>

  <!-- min-h-0 wajib: tanpa ini kolom flex ikut setinggi isi dan isi tidak bisa digulir di HP -->
  <div class="flex min-h-0 min-w-0 flex-1 flex-col">
    <!-- Toolbar -->
    <header
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={up}
      class="hidden h-14 shrink-0 items-center gap-3 pr-5 pl-3 select-none md:flex"
    >
      <div class="flex items-center">
        {#each [{ d: -1, path: 'M15 5l-7 7 7 7', label: t('back') }, { d: 1, path: 'M9 5l7 7-7 7', label: t('forward') }] as b}
          {@const ok = b.d < 0 ? pos > 0 : pos < hist.length - 1}
          <button onclick={() => go(b.d)} disabled={!ok} aria-label={b.label} title={b.label}
            class="grid size-7 place-items-center rounded-md transition {ok ? 'text-black/60 hover:bg-black/[0.06] dark:text-white/65 dark:hover:bg-white/10' : 'text-black/20 dark:text-white/20'} focus-visible:outline-2 focus-visible:outline-pink-600">
            <svg viewBox="0 0 24 24" class="size-[18px]" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={b.path} /></svg>
          </button>
        {/each}
      </div>
      <h2 class="truncate text-[15px] font-bold">{tr(folder.title)}</h2>
    </header>
    <div bind:this={body} class="flex-1 overflow-y-auto overscroll-contain px-4 pt-1 pb-10 md:px-8 md:pt-0 md:pb-8">
      <WindowContent {folder} />
    </div>
  </div>
</section>
