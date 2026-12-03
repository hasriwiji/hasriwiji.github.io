<script lang="ts">
  import { folders, links } from '../data/profile';
  import AppIcon from './AppIcon.svelte';
  import { folderStyle } from './ui';

  let { running, onopen }: { running: Set<string>; onopen: (id: string) => void } = $props();

  const BASE = 52;
  const MAX = 1.55;
  const RANGE = 140;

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

  const linkStyle: Record<string, [string, string]> = {
    Email: ['#5fd0ff', '#1475e1'],
    'Google Scholar': ['#6aa8ff', '#2557d6'],
    Scopus: ['#ff9a4d', '#e2470f'],
    SINTA: ['#4f7cff', '#1c3fb8'],
    ORCID: ['#b4e05a', '#5c9a12'],
    GitHub: ['#4a4a52', '#121216'],
    LinkedIn: ['#3aa0e6', '#0a5a9c'],
  };
</script>

<nav aria-label="Dock" class="pointer-events-none fixed inset-x-0 bottom-2 z-[900] flex justify-center px-2">
  <ul
    onmouseenter={enter}
    onmousemove={(e) => (mouseX = e.clientX)}
    onmouseleave={() => (mouseX = null)}
    class="glass pointer-events-auto flex max-w-full items-end gap-1.5 overflow-x-auto rounded-[28px] px-2 pt-2 pb-2 max-md:[&_li]:!w-11 md:overflow-visible"
  >
    {#each folders as f, i}
      {@const s = folderStyle[f.id]}
      <li bind:this={items[i]} class="group relative shrink-0 transition-[width] duration-150 ease-out" style="width:{size(i)}px">
        <button onclick={() => onopen(f.id)} aria-label="Buka {f.title}" class="block w-full rounded-[23%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]">
          <AppIcon glyph={s.glyph} from={s.from} to={s.to} class="w-full" />
        </button>
        <span class="tip">{f.title}</span>
        <span class="absolute -bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-black/70 transition-opacity {running.has(f.id) ? 'opacity-100' : 'opacity-0'}"></span>
      </li>
    {/each}

    <li class="mx-1 h-11 w-px shrink-0 self-center bg-black/15" aria-hidden="true"></li>

    {#each links as l, j}
      {@const c = linkStyle[l.label] ?? ['#888', '#444']}
      {@const i = folders.length + j}
      <li bind:this={items[i]} class="group relative shrink-0 transition-[width] duration-150 ease-out" style="width:{size(i)}px">
        <a
          href={l.href}
          target={l.href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener"
          aria-label={l.label}
          class="block w-full rounded-[23%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]"
        >
          {#if l.label === 'Email'}
            <AppIcon glyph="mail" from={c[0]} to={c[1]} class="w-full" />
          {:else}
            <AppIcon text={l.short} from={c[0]} to={c[1]} class="w-full text-[clamp(0.8rem,1.6vw,1.05rem)]" />
          {/if}
        </a>
        <span class="tip">{l.label}</span>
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
  li:hover > .tip,
  li:focus-within > .tip {
    opacity: 1;
    translate: -50% 0;
  }
</style>
