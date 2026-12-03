<script lang="ts">
  import { onMount } from 'svelte';
  import { scale } from 'svelte/transition';
  import { folders } from '../data/profile';
  import AppIcon from './AppIcon.svelte';
  import WindowContent from './WindowContent.svelte';
  import { folderStyle } from './ui';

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

  // Kembali ke atas saat pindah folder lewat sidebar
  $effect(() => {
    fid;
    body?.scrollTo({ top: 0 });
  });

  function down(e: PointerEvent) {
    if (e.button !== 0 || window.innerWidth < 768) return;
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
      aria-label="Tutup {folder.title}"
      class="grid size-3 place-items-center rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#ff5f57]' : 'bg-black/15'} group-hover/l:bg-[#ff5f57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
    >
      <svg viewBox="0 0 12 12" class="size-2 opacity-0 group-hover/l:opacity-100" stroke="#4d0000" stroke-width="1.4" stroke-linecap="round"><path d="M3.5 3.5l5 5m0-5l-5 5" /></svg>
    </button>
    <span aria-hidden="true" class="size-3 rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#febc2e]' : 'bg-black/15'} group-hover/l:bg-[#febc2e]"></span>
    <span aria-hidden="true" class="size-3 rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#28c840]' : 'bg-black/15'} group-hover/l:bg-[#28c840]"></span>
  </div>
{/snippet}

<section
  bind:this={el}
  role="dialog"
  aria-label={folder.title}
  tabindex="-1"
  onpointerdowncapture={onfocus}
  transition:scale={{ start: 0.94, duration: reduced ? 0 : 180, opacity: 0 }}
  style="--x:{x}px;--y:{y}px;z-index:{z}"
  class="fixed flex overflow-hidden bg-[#f7f7f9]/90 text-[#1d1d1f] ring-1 ring-black/10 backdrop-blur-3xl backdrop-saturate-150 transition-shadow
    {active ? 'shadow-[0_30px_80px_-10px_rgb(0_0_0/0.5),0_0_0_0.5px_rgb(0_0_0/0.2)]' : 'shadow-[0_12px_40px_-8px_rgb(0_0_0/0.35)]'}
    max-md:inset-x-0 max-md:top-9 max-md:bottom-0 max-md:rounded-t-[26px]
    md:top-(--y) md:left-(--x) md:h-[min(560px,calc(100dvh-140px))] md:w-[min(820px,94vw)] md:rounded-[26px]"
>
  <!-- Sidebar mengambang -->
  <aside
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    class="m-2 hidden w-48 shrink-0 flex-col rounded-[18px] bg-white/55 p-3 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.08),0_1px_6px_rgb(0_0_0/0.06)] select-none md:flex"
  >
    <div class="mb-5 px-1 pt-1">{@render lights()}</div>
    <p class="mb-1 px-2 text-[11px] font-semibold text-black/40">Favorit</p>
    <ul class="space-y-0.5">
      {#each folders as f}
        {@const s = folderStyle[f.id]}
        <li>
          <button
            onclick={() => onnavigate(f.id)}
            aria-current={f.id === fid ? 'page' : undefined}
            class="flex w-full items-center gap-2 rounded-lg px-2 py-[5px] text-left text-[13px] transition {f.id === fid ? 'bg-black/[0.08] font-semibold' : 'hover:bg-black/[0.04]'} focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <AppIcon glyph={s.glyph} from={s.from} to={s.to} class="w-[18px] shrink-0 shadow-none" />
            {f.title}
          </button>
        </li>
      {/each}
    </ul>
  </aside>

  <div class="flex min-w-0 flex-1 flex-col">
    <!-- Toolbar -->
    <header
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={up}
      class="flex h-14 shrink-0 items-center gap-3 px-5 select-none md:cursor-default md:pl-3"
    >
      <div class="md:hidden">{@render lights()}</div>
      <div class="hidden items-center gap-1 text-black/35 md:flex" aria-hidden="true">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 5l-7 7 7 7" /></svg>
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5l7 7-7 7" /></svg>
      </div>
      <h2 class="truncate text-[15px] font-bold">{folder.title}</h2>
    </header>
    <div bind:this={body} class="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 md:px-8">
      <WindowContent {folder} />
    </div>
  </div>
</section>
