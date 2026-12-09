<script lang="ts">
  import { links } from '../data/profile';
  import SocialTile from './SocialTile.svelte';
  import { t } from '../lib/settings.svelte';

  // Dock desktop berisi tautan sosial media; isi portofolio dibuka lewat folder di desktop.
  // Kaca bersemburat blush supaya menyatu dengan latar pink
  const apps = links;

  // Pembesaran ala macOS: ikon di bawah kursor membesar, tetangga mengecil bertahap
  // sampai sekitar tiga ikon ke tiap sisi. Rak dock tetap setinggi semula; ikon menyembul ke atas
  const BASE = 40;
  const MAX = 1.6;
  const RANGE = 150;

  let mouseX = $state<number | null>(null);
  // Transisi hanya saat kursor masuk dan keluar; selama kursor bergerak ikon langsung mengikuti
  let easing = $state(true);
  let easeTimer: ReturnType<typeof setTimeout>;
  // Ikon memantul saat diklik, seperti aplikasi yang sedang dibuka di macOS
  let bouncing = $state<number | null>(null);
  let items: HTMLElement[] = $state([]);
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Titik tengah ikon diukur sekali saat kursor masuk, ketika semua ikon masih ukuran dasar
  let centers: number[] = [];

  function enter() {
    easing = true;
    clearTimeout(easeTimer);
    easeTimer = setTimeout(() => (easing = false), 160);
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

<nav aria-label="Dock" class="pointer-events-none fixed inset-x-0 bottom-6 z-[900] xl:bottom-[clamp(16px,7vh,70px)] flex justify-center px-2">
  <ul
    onmouseenter={enter}
    onmousemove={(e) => (mouseX = e.clientX)}
    onmouseleave={() => ((easing = true), (mouseX = null))}
    class="pointer-events-auto flex max-w-full items-end gap-2.5 overflow-x-auto rounded-2xl border border-white/80 bg-[#fff0f5]/70 px-3 py-2 shadow-[inset_0_1px_0_#fff,0_10px_30px_-8px_rgb(214_51_108/0.28)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-[#2a2026]/60 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_10px_30px_-8px_rgb(0_0_0/0.5)] max-md:[&_li]:!w-11 md:overflow-visible"
  >
    {#each apps as l, i}
      <li
        bind:this={items[i]}
        class="group relative flex shrink-0 flex-col justify-end {easing ? 'transition-[width] duration-150 ease-out' : ''}"
        style="width:{size(i)}px;height:{BASE}px"
      >
        {#if l.href}
          <a
            href={l.href}
            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener"
            aria-label={l.label}
            onclick={() => {
              if (reduced) return;
              bouncing = null;
              requestAnimationFrame(() => (bouncing = i));
            }}
            onanimationend={() => (bouncing = null)}
            class="block shrink-0 rounded-[23%] {bouncing === i ? 'bounce' : ''} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6336c]"
          >
            <SocialTile icon={l.icon} class="w-full rounded-[23%]" />
          </a>
        {:else}
          <span class="block shrink-0 cursor-pointer" aria-label="{l.label} ({t('noLink')})"><SocialTile icon={l.icon} class="w-full rounded-[23%]" /></span>
        {/if}
        <span class="tip" style="bottom:{size(i) + 10}px">{l.label}</span>
      </li>
    {/each}

  </ul>
</nav>

<style>
  .tip {
    position: absolute;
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
  /* Pantulan ala macOS: dua lompatan yang makin rendah */
  .bounce {
    animation: bounce 0.9s cubic-bezier(0.3, 0, 0.3, 1);
  }
  @keyframes bounce {
    0%, 50%, 100% { translate: 0 0; }
    25% { translate: 0 -45%; }
    75% { translate: 0 -20%; }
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
