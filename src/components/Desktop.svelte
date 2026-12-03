<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, profile } from '../data/profile';
  import { initSettings, t, tr } from '../lib/settings.svelte';
  import { lockScroll } from '../lib/scrollLock';
  import Spotlight from './Spotlight.svelte';
  import Dock from './Dock.svelte';
  import FolderIcon from './FolderIcon.svelte';
  import Launcher from './Launcher.svelte';
  import MenuBar from './MenuBar.svelte';
  import Widgets from './Widgets.svelte';
  import Window from './Window.svelte';

  type Win = { wid: number; fid: string; offset: number };

  // Urutan = tumpukan jendela; elemen terakhir paling atas dan aktif
  let wins = $state<Win[]>([]);
  let nextId = 0;
  let selected = $state<string | null>(null);
  let searching = $state(false);

  onMount(initSettings);

  // Judul tab ikut bahasa
  $effect(() => {
    document.title = `${profile.name} · ${tr(profile.role)}, ${profile.affiliationShort}`;
  });

  function raise(wid: number) {
    const w = wins.find((x) => x.wid === wid);
    if (w && wins[wins.length - 1] !== w) wins = [...wins.filter((x) => x.wid !== wid), w];
  }

  function open(fid: string) {
    selected = fid;
    // HP dan tablet: satu jendela saja, seperti aplikasi iOS/iPadOS
    if (window.innerWidth < 1280 && wins.length) {
      wins = [{ ...wins[wins.length - 1], fid }];
      return;
    }
    const w = wins.find((x) => x.fid === fid);
    if (w) return raise(w.wid);
    wins = [...wins, { wid: nextId, fid, offset: nextId }];
    nextId++;
  }

  function close(wid: number) {
    wins = wins.filter((x) => x.wid !== wid);
    if (!wins.length) nextId = 0;
  }

  function navigate(wid: number, fid: string) {
    const w = wins.find((x) => x.wid === wid);
    if (w) w.fid = fid;
  }

  // HP dan tablet: halaman di belakang jendela tidak ikut tergulir. Ukuran layar
  // dipantau supaya kunci ikut lepas saat tablet diputar atau jendela browser dilebarkan.
  let narrow = $state(false);
  onMount(() => {
    const mq = window.matchMedia('(max-width: 1279.98px)');
    narrow = mq.matches;
    const onchange = () => (narrow = mq.matches);
    mq.addEventListener('change', onchange);
    return () => mq.removeEventListener('change', onchange);
  });
  $effect(() => {
    if (wins.length > 0 && narrow) return lockScroll();
  });

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && !searching && wins.length) close(wins[wins.length - 1].wid);
  }
</script>

<svelte:window {onkeydown} />


<MenuBar onopen={open} onsearch={() => (searching = true)} />
<Spotlight bind:open={searching} onpick={open} />

<main class="relative mx-auto flex min-h-dvh max-w-[100rem] flex-col xl:max-w-none gap-8 px-4 pt-16 pb-12 sm:gap-10 sm:px-6 xl:block xl:h-dvh xl:min-h-[760px] xl:p-0">
  <!-- Sapaan -->
  <section class="order-first pt-4 text-center sm:pt-8 xl:absolute xl:inset-x-0 xl:top-1/2 xl:-translate-y-1/2 xl:pt-0 xl:px-[22rem]">
    <!-- HP: widget disembunyikan, jadi foto tampil di atas sapaan -->
    {#if profile.photo}
      <img
        src={profile.photo}
        alt="{t('photo')} {profile.name}"
        width="300"
        height="300"
        class="mx-auto mb-5 size-24 rounded-full object-cover shadow-[0_6px_20px_rgb(0_0_0/0.15)] ring-4 ring-white md:hidden dark:ring-white/15"
      />
    {/if}
    <h1 class="font-display text-[clamp(2.1rem,6.5vw,3.75rem)] leading-[1.05] font-extrabold tracking-[-0.025em] text-black text-balance dark:text-white">
      {t('heroHi')} {profile.greetingName}.<br />
      {t('heroRole')} <a
        href={profile.affiliationUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="underline decoration-black/20 decoration-[3px] underline-offset-[6px] transition-colors hover:decoration-black/60 dark:decoration-white/25 dark:hover:decoration-white/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007aff]"
        >{profile.affiliationShort}</a
      >.
    </h1>
    <p class="mx-auto mt-4 max-w-xl text-pretty leading-[26px] text-black/50 sm:mt-5 dark:text-white/55">{tr(profile.tagline)}</p>
    <button
      onclick={() => open('tentang')}
      class="mt-6 rounded-full bg-[#1c1c1e] sm:mt-8 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-black/75 dark:bg-white dark:text-black dark:hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]"
    >
      {t('heroCta')}
    </button>
  </section>

  <!-- HP: widget disembunyikan karena terlalu besar dan mengganggu; tablet dan desktop tetap tampil -->
  <aside class="mx-auto max-md:hidden xl:absolute xl:top-12 xl:left-6 xl:mx-0" aria-label={t('widgets')}>
    <Widgets onopen={open} />
  </aside>

  <!-- Ikon folder di desktop -->
  <!-- Tinggi kolom dibatasi sampai di atas panel ikon; bila tidak muat, folder
       berlanjut ke kolom baru di sebelah kiri seperti ikon desktop macOS -->
  <nav aria-label={t('folders')} class="hidden xl:absolute xl:top-12 xl:right-6 xl:bottom-[150px] xl:block xl:w-[300px] pointer-events-none">
    <ul class="flex h-full flex-col flex-wrap-reverse content-start gap-x-2 gap-y-1 [&>li]:pointer-events-auto">
      {#each folders as f}
        <li>
          <button
            onclick={() => open(f.id)}
            class="group flex w-full flex-col items-center gap-1 p-1 text-center focus-visible:outline-none w-[92px]"
          >
            <span class="rounded-md p-1 {selected === f.id ? 'bg-black/[0.08] dark:bg-white/[0.12]' : ''}"><FolderIcon class="h-12 w-[60px] drop-shadow-[0_3px_6px_rgb(0_0_0/0.3)]" /></span>
            <span
              class="rounded-[5px] px-1.5 text-[12px] leading-[17px] font-medium
                {selected === f.id ? 'bg-[#0a64d8] text-white' : 'text-[#1c1c1e] dark:text-[#f5f5f7] group-focus-visible:bg-[#0a64d8] group-focus-visible:text-white'}">{tr(f.title)}</span
            >
          </button>
        </li>
      {/each}
    </ul>
  </nav>

  <!-- HP dan tablet: grid aplikasi ala iOS menggantikan folder desktop -->
  <nav aria-label={t('apps')} class="-order-1 mx-auto w-full max-w-[648px] xl:hidden">
    <!-- Kolom pencarian ala iOS; membuka Spotlight -->
    <button
      onclick={() => (searching = true)}
      class="mx-auto mb-6 flex h-10 w-full max-w-[420px] items-center gap-2 rounded-xl bg-black/[0.06] px-3 text-left text-[15px] text-black/40 transition active:bg-black/10 focus-visible:outline-2 focus-visible:outline-[#007aff] dark:bg-white/10 dark:text-white/45"
    >
      <svg viewBox="0 0 24 24" class="size-[18px] shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
      <span class="truncate">{t('searchPh')}</span>
    </button>
    <ul class="grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-7">
      {#each folders as f}
        <li>
          <button onclick={() => open(f.id)} class="group flex w-full flex-col items-center gap-1.5 focus-visible:outline-none">
            <span class="grid h-16 place-items-center rounded-xl transition group-active:scale-95 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#007aff]"><FolderIcon class="h-12 w-[60px] drop-shadow-[0_3px_6px_rgb(0_0_0/0.3)]" /></span>
            <span class="text-[12px] font-medium text-[#1c1c1e] dark:text-[#f5f5f7]">{tr(f.title)}</span>
          </button>
        </li>
      {/each}
    </ul>
  </nav>

  <div class="w-full xl:hidden">
    <Launcher />
  </div>
</main>

<!-- Desktop: dock berisi tautan sosial media. HP dan tablet: dock disembunyikan, tautan tampil sebagai panel -->
<div class="hidden xl:block"><Dock /></div>

<!-- HP dan tablet: latar redup di belakang jendela, ketuk untuk menutup -->
{#if wins.length}
  <button
    aria-label={t('closeWindow')}
    tabindex="-1"
    onclick={() => close(wins[wins.length - 1].wid)}
    class="fixed inset-0 z-[5] bg-black/25 backdrop-blur-[2px] xl:hidden"
  ></button>
{/if}

{#each wins as w, i (w.wid)}
  <Window
    fid={w.fid}
    z={10 + i}
    offset={w.offset}
    active={i === wins.length - 1}
    onclose={() => close(w.wid)}
    onfocus={() => raise(w.wid)}
    onnavigate={(id) => navigate(w.wid, id)}
  />
{/each}
