<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import { scale } from 'svelte/transition';

  let {
    title,
    z,
    offset = 0,
    onclose,
    onfocus,
    children,
  }: {
    title: string;
    z: number;
    offset?: number;
    onclose: () => void;
    onfocus: () => void;
    children: Snippet;
  } = $props();

  let x = $state(0);
  let y = $state(0);
  let el: HTMLElement;
  let drag: { px: number; py: number; x: number; y: number } | null = null;

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  onMount(() => {
    const w = el.offsetWidth;
    x = Math.max(16, (window.innerWidth - w) / 2 + (offset % 5) * 28 - 56);
    y = Math.max(56, window.innerHeight * 0.12 + (offset % 5) * 28);
  });

  function down(e: PointerEvent) {
    if (e.button !== 0 || window.innerWidth < 768) return;
    if ((e.target as HTMLElement).closest('button')) return;
    drag = { px: e.clientX, py: e.clientY, x, y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function move(e: PointerEvent) {
    if (!drag) return;
    const maxX = window.innerWidth - 120;
    const maxY = window.innerHeight - 60;
    x = Math.min(maxX, Math.max(-el.offsetWidth + 120, drag.x + e.clientX - drag.px));
    y = Math.min(maxY, Math.max(36, drag.y + e.clientY - drag.py));
  }

  function up() {
    drag = null;
  }
</script>

<section
  bind:this={el}
  role="dialog"
  aria-label={title}
  tabindex="-1"
  onpointerdown={onfocus}
  transition:scale={{ start: 0.96, duration: reduced ? 0 : 160 }}
  style="--x:{x}px;--y:{y}px;z-index:{z}"
  class="fixed flex flex-col overflow-hidden border border-black/10 bg-white/95 shadow-2xl shadow-black/15 backdrop-blur-xl
    max-md:inset-x-0 max-md:top-10 max-md:bottom-0 max-md:rounded-t-2xl
    md:top-(--y) md:left-(--x) md:max-h-[72vh] md:w-[min(640px,92vw)] md:rounded-xl"
>
  <header
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    class="flex shrink-0 items-center gap-3 border-b border-black/5 bg-neutral-100/80 px-4 py-2.5 select-none md:cursor-grab md:active:cursor-grabbing"
  >
    <div class="flex gap-2">
      <button
        onclick={onclose}
        aria-label="Tutup {title}"
        class="size-3.5 rounded-full bg-[#ff5f57] ring-1 ring-black/10 transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      ></button>
      <span class="size-3.5 rounded-full bg-[#febc2e] ring-1 ring-black/10" aria-hidden="true"></span>
      <span class="size-3.5 rounded-full bg-[#28c840] ring-1 ring-black/10" aria-hidden="true"></span>
    </div>
    <h2 class="flex-1 truncate pr-14 text-center text-sm font-semibold text-neutral-600">{title}</h2>
  </header>
  <div class="overflow-y-auto overscroll-contain px-6 py-5 md:px-8 md:py-6">
    {@render children()}
  </div>
</section>
