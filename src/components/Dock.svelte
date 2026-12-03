<script lang="ts">
  import { folders } from '../data/profile';
  import MacIcon from './MacIcon.svelte';
  import { t, tr } from '../lib/settings.svelte';

  let { running, onopen, onsearch }: { running: Set<string>; onopen: (id: string) => void; onsearch: () => void } = $props();

  // Item pertama dock: Spotlight (⌘K), lalu folder-folder
  const apps = $derived([{ id: 'spotlight', label: `${t('search')} (⌘K)` }, ...folders.map((f) => ({ id: f.id, label: tr(f.title) }))]);

  const BASE = 40;
  const MAX = 1.4;
  const RANGE = 110;

  let mouseX = $state<number | null>(null);
  let items: HTMLElement[] = $state([]);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Titik tengah ikon diukur sekali saat kursor masuk, ketika semua ikon masih ukuran dasar
  let centers: number[] = [];

  function enter() {
    centers = items.map((el) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    });
  }

  function size(i: number) {
    if (mouseX === null || reduced || centers[i] === undefined) return BASE;
    const d = Math.abs(mouseX - centers[i]);
    return BASE * (1 + (MAX - 1) * Math.max(0, Math.cos(Math.min(d / RANGE, 1) * (Math.PI / 2))));
  }

</script>

<nav aria-label="Dock" class="pointer-events-none fixed inset-x-0 bottom-6 z-[900] xl:bottom-[70px] flex justify-center px-2">
  <ul
    onmouseenter={enter}
    onmousemove={(e) => (mouseX = e.clientX)}
    onmouseleave={() => (mouseX = null)}
    class="glass pointer-events-auto flex max-w-full items-end gap-2.5 overflow-x-auto rounded-2xl px-3 py-2 max-md:[&_li]:!w-11 md:overflow-visible"
  >
    {#each apps as f, i}
      <li bind:this={items[i]} class="group relative shrink-0 transition-[width] duration-150 ease-out" style="width:{size(i)}px">
        <button onclick={() => (f.id === 'spotlight' ? onsearch() : onopen(f.id))} aria-label={f.id === 'spotlight' ? f.label : `${t('openApp')} ${f.label}`} class="block w-full rounded-[23%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]">
          <MacIcon name={f.id} class="w-full drop-shadow-[0_2px_3px_rgb(0_0_0/0.2)]" />
        </button>
        <span class="tip">{f.label}</span>
        <span class="absolute -bottom-[5px] left-1/2 size-[3px] -translate-x-1/2 rounded-full bg-black/70 transition-opacity dark:bg-white/80 {running.has(f.id) ? 'opacity-100' : 'opacity-0'}"></span>
      </li>
    {/each}

  </ul>
</nav>

<style>
  .tip {
    position: absolute;
    bottom: calc(100% + 10px);
    left: 50%;
    translate: -50% 4px;
    white-space: nowrap;
    padding: 3px 10px;
    border-radius: 8px;
    font-size: 12.5px;
    font-weight: 500;
    color: rgb(30 30 30);
    background: rgb(240 240 244 / 0.85);
    backdrop-filter: blur(20px);
    box-shadow: 0 2px 10px rgb(0 0 0 / 0.2);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.12s, translate 0.12s;
  }
  :global(.dark) .tip {
    color: rgb(245 245 247);
    background: rgb(50 50 56 / 0.85);
  }
  li:hover > .tip,
  li:focus-within > .tip {
    opacity: 1;
    translate: -50% 0;
  }
</style>
