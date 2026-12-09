<script lang="ts">
  import { onMount } from 'svelte';
  import { folders, links, profile } from '../data/profile';
  import { initSettings, t, tr } from '../lib/settings.svelte';
  import { lockScroll } from '../lib/scrollLock';
  import { draggable } from '../lib/drag';
  import Spotlight from './Spotlight.svelte';
  import Dock from './Dock.svelte';
  import FolderIcon from './FolderIcon.svelte';
  import SocialTile from './SocialTile.svelte';
  import PhoneStatusBar from './PhoneStatusBar.svelte';
  import PhoneHome from './PhoneHome.svelte';
  import MenuBar from './MenuBar.svelte';
  import Widgets from './Widgets.svelte';
  import Window from './Window.svelte';

  // min: jendela dikecilkan ke dock (tombol kuning); tetap ada di daftar agar isinya tidak hilang
  // from: posisi ikon folder yang diklik; jendela baru mengembang dari situ
  type Win = { wid: number; fid: string; offset: number; min?: boolean; from?: DOMRect };

  // Urutan = tumpukan jendela; elemen terakhir paling atas dan aktif
  let wins = $state<Win[]>([]);
  let nextId = 0;
  // Jendela yang tampil (tidak dikecilkan); yang terakhir aktif
  const shown = $derived(wins.filter((w) => !w.min));
  const top = $derived(shown[shown.length - 1]);
  let selected = $state<string | null>(null);
  let searching = $state(false);

  onMount(initSettings);
  // Dock iPhone: maksimal 4 ikon, tautan terpenting
  const dockIds = ['email', 'scholar', 'linkedin', 'whatsapp'];
  const phoneDock = links.filter((l) => dockIds.includes(l.icon));

  // Judul tab ikut bahasa
  $effect(() => {
    document.title = `${profile.name} · ${tr(profile.role)}, ${profile.affiliationShort}`;
  });

  function raise(wid: number) {
    const w = wins.find((x) => x.wid === wid);
    if (!w) return;
    w.min = false;
    if (wins[wins.length - 1] !== w) wins = [...wins.filter((x) => x.wid !== wid), w];
  }

  function minimize(wid: number) {
    const w = wins.find((x) => x.wid === wid);
    if (w) w.min = true;
  }

  function open(fid: string, icon?: HTMLElement) {
    selected = fid;
    marked = [];
    // HP dan tablet: satu jendela saja, seperti aplikasi iOS/iPadOS
    if (window.innerWidth < 1280 && wins.length) {
      wins = [{ ...wins[wins.length - 1], fid, min: false }];
      return;
    }
    const w = wins.find((x) => x.fid === fid);
    if (w) return raise(w.wid);
    wins = [...wins, { wid: nextId, fid, offset: nextId, from: icon?.getBoundingClientRect() }];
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
    if (shown.length > 0 && narrow) return lockScroll();
  });

  // Desktop: kotak seleksi ala macOS saat drag di area kosong. Folder yang
  // tersentuh kotak ikut terpilih; klik area kosong membatalkan pilihan.
  let box = $state<{ x0: number; y0: number; x1: number; y1: number } | null>(null);
  let marked = $state<string[]>([]);
  const rect = $derived(
    box && {
      left: Math.min(box.x0, box.x1),
      top: Math.min(box.y0, box.y1),
      width: Math.abs(box.x1 - box.x0),
      height: Math.abs(box.y1 - box.y0),
    },
  );

  function deskDown(e: PointerEvent) {
    if (narrow || e.button !== 0 || !(e.target as HTMLElement).hasAttribute('data-desk')) return;
    e.preventDefault();
    selected = null;
    marked = [];
    box = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY };
  }

  function deskMove(e: PointerEvent) {
    if (!box) return;
    box.x1 = e.clientX;
    box.y1 = e.clientY;
    const r = rect!;
    marked = [...document.querySelectorAll<HTMLElement>('[data-fid]')]
      .filter((el) => {
        const b = el.getBoundingClientRect();
        return b.left < r.left + r.width && b.right > r.left && b.top < r.top + r.height && b.bottom > r.top;
      })
      .map((el) => el.dataset.fid!);
  }

  const isSel = (fid: string) => selected === fid || marked.includes(fid);

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && !searching && top) close(top.wid);
    // Enter = tombol utama (Kenali saya), hanya bila tidak ada jendela, pencarian, atau elemen lain yang sedang fokus
    if (e.key === 'Enter' && !searching && !shown.length && document.activeElement === document.body) {
      e.preventDefault();
      open('tentang');
    }
  }
</script>

<svelte:window {onkeydown} onpointermove={deskMove} onpointerup={() => (box = null)} onpointercancel={() => (box = null)} />


<MenuBar onopen={open} onsearch={() => (searching = true)} />
<Spotlight bind:open={searching} onpick={open} />

<main data-desk onpointerdown={deskDown} class="relative mx-auto flex min-h-dvh max-xl:h-dvh max-xl:overflow-hidden max-w-[100rem] flex-col xl:max-w-none gap-8 px-4 pt-16 max-md:pt-[max(72px,calc(env(safe-area-inset-top)+28px))] pb-52 md:pb-48 sm:gap-10 sm:px-6 xl:block xl:h-dvh xl:overflow-hidden xl:p-0">
  <!-- Sapaan -->
  <!-- Desktop: satu layar tanpa gulir. Sapaan ditengahkan di ruang antara menu bar dan dock,
       jadi dock tidak pernah menutupi teks walau jendela browser pendek -->
  <section data-desk class="max-xl:hidden order-first pt-4 text-center sm:pt-8 xl:absolute xl:inset-x-0 xl:top-8 xl:bottom-[calc(clamp(16px,7vh,70px)+84px)] xl:flex xl:flex-col xl:items-center xl:justify-center xl:pt-0 xl:px-[22rem]">
    <!-- HP: widget disembunyikan, jadi foto tampil di atas sapaan -->
    {#if profile.photo}
      <span class="mx-auto mb-5 block size-24 rounded-full bg-[linear-gradient(135deg,#f783ac,#ffc078)] p-[3px] shadow-[0_6px_20px_-6px_rgb(214_51_108/0.4)] md:hidden">
        <img
          src={profile.avatar}
          alt="{t('photo')} {profile.name}"
          width="300"
          height="300"
          class="size-full rounded-full border-[3px] border-[#fdf8f6] object-cover dark:border-[#1c1519]"
        />
      </span>
    {/if}
    <h1 class="font-display text-[clamp(2.1rem,6.5vw,3.75rem)] xl:text-[clamp(2.4rem,min(3.9vw,8.5vh),3.75rem)] leading-[1.05] font-bold tracking-[-0.025em] text-black text-balance dark:text-white">
      {t('heroHi')} {profile.greetingName}.<br />
      {t('heroRole')} <a
        href={profile.affiliationUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="underline decoration-black/20 decoration-[3px] underline-offset-[6px] transition-colors hover:decoration-black/60 dark:decoration-white/25 dark:hover:decoration-white/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6336c]"
        >{profile.affiliationShort}</a
      >.
    </h1>
    <p class="mx-auto mt-4 max-w-xl text-pretty leading-[26px] text-black/50 sm:mt-5 dark:text-white/55">{tr(profile.tagline)}</p>
    <!-- Tombol utama: kapsul kaca bertint rose ala macOS Tahoe. Resep kacanya sama dengan dock
         (blur, garis terang tipis di tepi atas, bayangan lembut rose) supaya senada.
         Efek tekan menggelap, tooltip saat hover, dan Enter juga membukanya -->
    <button
      onclick={() => open('tentang')}
      title={t('heroCtaTip')}
      class="mt-5 inline-flex items-center rounded-full border border-white/50 bg-[#d6336c]/80 px-5 py-2.5 text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_10px_30px_-8px_rgb(214_51_108/0.45)] backdrop-blur-2xl backdrop-saturate-150 transition hover:bg-[#d6336c]/90 active:brightness-90 motion-reduce:transition-none sm:mt-7 dark:border-white/10 dark:bg-[#f06595]/75 dark:hover:bg-[#f06595]/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6336c]"
    >
      {t('heroCta')}
    </button>
  </section>

  <!-- HP: widget disembunyikan karena terlalu besar dan mengganggu; tablet dan desktop tetap tampil -->
  <aside class="mx-auto max-xl:hidden xl:absolute xl:top-12 xl:left-6 xl:mx-0" aria-label={t('widgets')}>
    <Widgets onopen={open} />
  </aside>

  <!-- Ikon folder di desktop -->
  <!-- Tinggi kolom dibatasi sampai di atas panel ikon; bila tidak muat, folder
       berlanjut ke kolom baru di sebelah kiri seperti ikon desktop macOS -->
  <nav aria-label={t('folders')} class="hidden xl:absolute xl:top-12 xl:right-6 xl:bottom-[150px] xl:block xl:w-[300px] pointer-events-none">
    <ul class="flex h-full flex-col flex-wrap-reverse content-start gap-x-2 gap-y-1 [&>li]:pointer-events-auto">
      {#each folders as f}
        <li use:draggable={{ button: true }} data-fid={f.id} class="touch-none">
          <button
            onclick={(e) => open(f.id, e.currentTarget)}
            class="group flex w-full flex-col items-center gap-1 p-1 text-center focus-visible:outline-none w-[92px]"
          >
            <span class="rounded-md p-1 {isSel(f.id) ? 'bg-black/[0.08] dark:bg-white/[0.12]' : ''}"><FolderIcon class="h-12 w-[60px] drop-shadow-[0_3px_6px_rgb(0_0_0/0.3)]" /></span>
            <span
              class="rounded-[5px] px-1.5 text-[12px] leading-[17px] font-medium
                {isSel(f.id) ? 'bg-[#d6336c] text-white' : 'text-[#1c1c1e] dark:text-[#f5f5f7] group-focus-visible:bg-[#d6336c] group-focus-visible:text-white'}">{tr(f.title)}</span
            >
          </button>
        </li>
      {/each}
    </ul>
  </nav>

  <PhoneStatusBar />
  <PhoneHome onopen={open} exclude={dockIds} />
</main>

{#if rect && (rect.width > 2 || rect.height > 2)}
  <div
    class="pointer-events-none fixed z-[4] rounded-[3px] border border-[#d6336c]/60 bg-[#d6336c]/10 dark:border-[#f06595]/70 dark:bg-[#f06595]/15"
    style="left:{rect.left}px;top:{rect.top}px;width:{rect.width}px;height:{rect.height}px"
  ></div>
{/if}


<!-- HP dan tablet: bilah cari kaca mengambang di bawah layar, seperti pencarian iOS 26
     (mudah dijangkau jempol). Membuka Spotlight; disembunyikan saat jendela terbuka -->
{#if !top}
  <!-- iOS 26: kapsul kecil "Cari" di atas dock, menggantikan titik halaman -->
  <button onclick={() => (searching = true)} class="fixed bottom-[calc(max(14px,env(safe-area-inset-bottom))+98px)] left-1/2 z-[800] flex h-[26px] -translate-x-1/2 items-center gap-1 home-glass rounded-full px-3 text-[12px] font-medium md:bottom-[calc(max(20px,env(safe-area-inset-bottom))+112px)] xl:hidden">
    <svg viewBox="0 0 24 24" class="size-[14px]" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
    {t('search')}
  </button>
{/if}

<!-- HP dan tablet: dock kaca di bawah layar berisi 4 tautan utama, seperti dock iPhone/iPad -->
{#if !top}
  <!-- iPad: dock kaca mengambang di tengah, selebar isinya, ikon tanpa label -->
  <nav aria-label="Dock" class="fixed inset-x-4 bottom-[max(14px,env(safe-area-inset-bottom))] z-[800] grid grid-cols-4 justify-items-center home-glass rounded-[34px] px-2.5 py-2.5 md:px-3 md:py-3 md:inset-x-auto md:bottom-[max(20px,env(safe-area-inset-bottom))] md:left-1/2 md:flex md:-translate-x-1/2 md:gap-4 md:rounded-[30px] xl:hidden">
    {#each phoneDock as l}
      {#if l.href}
        <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener" aria-label={l.label} class="block w-[min(57px,14.5vw)] rounded-[26%] active:scale-95 transition md:w-[68px]"><SocialTile icon={l.icon} class="w-full rounded-[26%]" /></a>
      {:else}
        <span aria-label={l.label} class="block w-[min(57px,14.5vw)] rounded-[26%] md:w-[68px]"><SocialTile icon={l.icon} class="w-full rounded-[26%]" /></span>
      {/if}
    {/each}
  </nav>
{/if}

<!-- Desktop: dock berisi tautan sosial media. HP dan tablet: dock disembunyikan, tautan tampil sebagai panel -->
<div class="hidden xl:block"><Dock /></div>

<!-- HP dan tablet: latar redup di belakang jendela, ketuk untuk menutup -->
{#if top}
  <button
    aria-label={t('closeWindow')}
    tabindex="-1"
    onclick={() => close(top.wid)}
    class="fixed inset-0 z-[5] bg-black/25 backdrop-blur-[2px] md:bg-transparent md:backdrop-blur-none xl:hidden"
  ></button>
{/if}

{#each wins as w, i (w.wid)}
  <Window
    fid={w.fid}
    z={10 + i}
    offset={w.offset}
    from={w.from}
    active={w === top}
    minimized={!!w.min}
    onclose={() => close(w.wid)}
    onminimize={() => minimize(w.wid)}
    onfocus={() => raise(w.wid)}
    onnavigate={(id) => navigate(w.wid, id)}
  />
{/each}
