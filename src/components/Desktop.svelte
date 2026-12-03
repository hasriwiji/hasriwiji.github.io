<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, links, profile } from '../data/profile';
  import Widgets from './Widgets.svelte';
  import Window from './Window.svelte';
  import WindowContent from './WindowContent.svelte';

  // Urutan = tumpukan jendela; elemen terakhir paling atas
  let stack = $state<string[]>([]);
  let opened = 0;
  const offsets = new Map<string, number>();
  let clock = $state('');

  onMount(() => {
    const tick = () =>
      (clock = new Date().toLocaleString('id-ID', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }));
    tick();
    const t = setInterval(tick, 15000);
    return () => clearInterval(t);
  });

  function open(id: string) {
    if (!stack.includes(id)) offsets.set(id, opened++);
    stack = [...stack.filter((s) => s !== id), id];
  }

  function close(id: string) {
    stack = stack.filter((s) => s !== id);
    if (stack.length === 0) opened = 0;
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && stack.length) close(stack[stack.length - 1]);
  }
</script>

<svelte:window {onkeydown} />

{#snippet folderIcon()}
  <svg viewBox="0 0 64 52" class="h-11 w-14 drop-shadow-sm transition group-hover:-translate-y-0.5" aria-hidden="true">
    <path d="M4 8a4 4 0 0 1 4-4h15l5 5h28a4 4 0 0 1 4 4v3H4z" fill="#38a3e8" />
    <rect x="4" y="13" width="56" height="35" rx="4" fill="#6cc1f5" />
    <rect x="4" y="13" width="56" height="3" fill="#93d2f8" />
  </svg>
{/snippet}

<!-- Bilah menu -->
<header class="fixed inset-x-0 top-0 z-[1000] flex h-8 items-center gap-4 border-b border-black/5 bg-white/70 px-4 text-[0.8rem] backdrop-blur-md">
  <span class="font-bold" aria-hidden="true">∑</span>
  <span class="font-semibold">{profile.name}</span>
  <span class="hidden text-neutral-500 sm:inline">Statistika {profile.affiliationShort}</span>
  <span class="ml-auto text-neutral-600 tabular-nums">{clock}</span>
</header>

<main class="mx-auto grid min-h-dvh max-w-[96rem] gap-8 px-4 pt-14 pb-32 md:grid-cols-[auto_1fr_auto] md:items-start md:px-6">
  <!-- Sapaan -->
  <section class="order-first text-center md:order-none md:col-start-2 md:self-center">
    <h1 class="text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.05] font-extrabold tracking-tight text-balance">
      Saya {profile.greetingName}.<br />
      Dosen Statistika di {profile.affiliationShort}.
    </h1>
    <p class="mx-auto mt-5 max-w-lg text-pretty text-neutral-500 md:text-lg">{profile.tagline}</p>
    <button
      onclick={() => open('tentang')}
      class="mt-7 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
    >
      Kenali saya lebih dekat
    </button>
  </section>

  <!-- Widget -->
  <aside class="md:col-start-1 md:row-start-1" aria-label="Widget">
    <Widgets />
  </aside>

  <!-- Folder -->
  <nav aria-label="Folder" class="md:col-start-3 md:row-start-1">
    <ul class="grid grid-cols-4 gap-x-2 gap-y-5 md:grid-cols-1 md:gap-y-4">
      {#each folders as f}
        <li>
          <button
            onclick={() => open(f.id)}
            class="group flex w-full flex-col items-center gap-1 rounded-lg p-1.5 text-center focus-visible:bg-sky-500/15 focus-visible:outline-none md:w-24"
          >
            {@render folderIcon()}
            <span class="rounded px-1 text-xs font-medium text-neutral-800 group-hover:bg-sky-600 group-hover:text-white">{f.title}</span>
          </button>
        </li>
      {/each}
    </ul>
  </nav>
</main>

<!-- Dock -->
<nav aria-label="Tautan profil" class="fixed inset-x-0 bottom-4 z-[999] flex justify-center px-4">
  <ul class="flex gap-2 overflow-x-auto rounded-2xl border border-black/10 bg-white/70 p-2 shadow-lg shadow-black/10 backdrop-blur-md">
    {#each links as l}
      <li>
        <a
          href={l.href}
          target={l.href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noopener"
          title={l.label}
          aria-label={l.label}
          class="grid size-11 place-items-center rounded-xl text-sm font-bold text-white shadow-sm transition hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          style="background:{l.color}"
        >
          {l.short}
        </a>
      </li>
    {/each}
  </ul>
</nav>

<!-- Jendela -->
{#each folders as f (f.id)}
  {#if stack.includes(f.id)}
    <Window
      title={f.title}
      z={10 + stack.indexOf(f.id)}
      offset={offsets.get(f.id) ?? 0}
      onclose={() => close(f.id)}
      onfocus={() => open(f.id)}
    >
      <WindowContent folder={f} />
    </Window>
  {/if}
{/each}
