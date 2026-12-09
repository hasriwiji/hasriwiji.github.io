<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { cubicOut } from 'svelte/easing';
  import { folders } from '../data/profile';
  import { t, tr } from '../lib/settings.svelte';
  import SidebarIcon from './SidebarIcon.svelte';
  import WindowContent from './WindowContent.svelte';


  let {
    fid,
    z,
    offset = 0,
    active,
    minimized = false,
    from,
    onclose,
    onminimize,
    onfocus,
    onnavigate,
  }: {
    fid: string;
    z: number;
    offset?: number;
    active: boolean;
    minimized?: boolean;
    from?: DOMRect;
    onclose: () => void;
    onminimize: () => void;
    onfocus: () => void;
    onnavigate: (id: string) => void;
  } = $props();

  const folder = $derived(folders.find((f) => f.id === fid)!);
  let scrolled = $state(false);

  let x = $state(0);
  let y = $state(0);
  let el: HTMLElement;
  let body: HTMLElement;
  let drag: { px: number; py: number; x: number; y: number } | null = null;

  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  onMount(async () => {
    const w = el.offsetWidth;
    const step = (offset % 5) * 30;
    x = Math.max(16, (window.innerWidth - w) / 2 - 60 + step);
    y = Math.max(48, window.innerHeight * 0.1 + step);
    if (reduced) return;
    // Buka: dari ikon folder yang diklik, jendela mengembang ke posisinya (ala Finder macOS
    // dan buka aplikasi di iPadOS/iOS). Tanpa ikon asal (menu, pencarian): muncul membesar sedikit
    await tick();
    const r = el.getBoundingClientRect();
    const start = from && from.width
      ? `translate(${from.left + from.width / 2 - (r.left + r.width / 2)}px, ${from.top + from.height / 2 - (r.top + r.height / 2)}px) scale(${Math.max(0.05, from.width / r.width)}, ${Math.max(0.05, from.height / r.height)})`
      : 'scale(0.95)';
    run(
      [
        { transform: start, opacity: from ? 0.3 : 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: from ? 460 : 240, easing: EASE },
    );
  });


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

  // Kembali ke atas saat pindah folder
  $effect(() => {
    fid;
    body?.scrollTo({ top: 0 });
  });

  // Animasi jendela dijalankan di GPU (transform/opacity). Selama berjalan, blur kaca dimatikan
  // lewat kelas .win-anim karena blur yang dihitung ulang tiap frame membuat animasi patah-patah
  const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
  function run(frames: Keyframe[], opts: KeyframeAnimationOptions) {
    el.classList.add('win-anim');
    const a = el.animate(frames, opts);
    const done = () => {
      if (!el.getAnimations().some((x) => x !== a && x.playState === 'running')) el.classList.remove('win-anim');
    };
    a.addEventListener('finish', done);
    a.addEventListener('cancel', done);
    return a;
  }

  // Tombol hijau: layar penuh ala macOS, menutupi menu bar dan dock; klik lagi untuk kembali.
  // Transisi ukuran hanya menyala sesaat ketika tombol ditekan, supaya geser jendela tetap langsung
  // Teknik FLIP: ukur posisi lama, pindah ke ukuran baru, lalu animasikan transform dari
  // posisi lama ke baru. Isi tidak ditata ulang tiap frame, jadi tetap mulus
  let zoomed = $state(false);
  async function toggleZoom() {
    const first = el.getBoundingClientRect();
    zoomed = !zoomed;
    if (reduced) return;
    await tick();
    const last = el.getBoundingClientRect();
    run(
      [
        { transformOrigin: '0 0', transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) scale(${first.width / last.width}, ${first.height / last.height})` },
        { transformOrigin: '0 0', transform: 'none' },
      ],
      { duration: 480, easing: EASE },
    );
  }

  // Tombol kuning: efek "genie" ala macOS. Bagian bawah jendela menyempit seperti corong
  // ke arah dock, lalu jendela tersedot mengecil ke ujung kanan dock. Dibuka lagi = kebalikannya.
  let genie: Animation | null = null;
  let wasMin = false;
  $effect(() => {
    const min = minimized;
    if (min === wasMin || !el) return;
    wasMin = min;
    if (reduced) return;
    if (!min) {
      // Kembalikan: putar mundur lalu lepas supaya tidak tersisa transform
      if (!genie) return;
      const g = genie;
      genie = null;
      g.playbackRate = -1.25;
      g.play();
      el.classList.add('win-anim');
      g.onfinish = () => g.cancel();
      return;
    }
    const r = el.getBoundingClientRect();
    const dock = document.querySelector('nav[aria-label="Dock"] ul')?.getBoundingClientRect();
    // Sasaran: ujung kanan dock; bila dock tersembunyi (tablet), tengah bawah layar
    const tx = dock && dock.width ? dock.right - 28 : window.innerWidth / 2;
    const ty = dock && dock.width ? dock.top + 24 : window.innerHeight;
    const dx = tx - (r.left + r.width / 2);
    const dy = ty - r.bottom;
    // Corong dibuat dengan perspektif 3D: tepi atas dimiringkan ke arah layar sehingga bagian
    // bawah tampak menyempit. Hanya transform dan opacity, jadi dikerjakan GPU dan mulus
    const P = 'perspective(1400px)';
    genie = run(
      [
        { transformOrigin: '50% 100%', transform: `${P} translate(0px, 0px) rotateX(0deg) scale(1, 1)`, opacity: 1 },
        { transformOrigin: '50% 100%', transform: `${P} translate(${dx * 0.12}px, ${dy * 0.22}px) rotateX(-24deg) scale(0.78, 0.66)`, opacity: 1, offset: 0.4 },
        { transformOrigin: '50% 100%', transform: `${P} translate(${dx}px, ${dy}px) rotateX(-38deg) scale(0.06, 0.04)`, opacity: 0 },
      ],
      { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.6, 1)', fill: 'forwards' },
    );
  });

  // Tutup ala macOS: pudar cepat sambil sedikit mengecil, tanpa blur selama animasi
  function closeOut(node: HTMLElement) {
    node.classList.add('win-anim');
    return { duration: reduced ? 0 : 200, easing: cubicOut, css: (t: number) => `opacity:${t};transform:scale(${0.94 + 0.06 * t})` };
  }

  function down(e: PointerEvent) {
    // Jendela yang sedang diperbesar tidak bisa digeser, seperti mode zoom macOS
    if (e.button !== 0 || window.innerWidth < 1280 || zoomed) return;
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
    <!-- Kuning: kecilkan ke dock; buka lagi lewat folder atau menu -->
    <button
      onclick={onminimize}
      aria-label="{t('minimize')} {tr(folder.title)}"
      class="grid size-3 place-items-center rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#febc2e]' : 'bg-black/15 dark:bg-white/20'} group-hover/l:bg-[#febc2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
    >
      <svg viewBox="0 0 12 12" class="size-2 opacity-0 group-hover/l:opacity-100" stroke="#985700" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2.5 6h7" /></svg>
    </button>
    <!-- Hijau: perbesar memenuhi layar / kembali ke ukuran semula -->
    <button
      onclick={toggleZoom}
      aria-label={zoomed ? t('unzoom') : t('zoom')}
      aria-pressed={zoomed}
      class="grid size-3 place-items-center rounded-full ring-[0.5px] ring-black/15 {active ? 'bg-[#28c840]' : 'bg-black/15 dark:bg-white/20'} group-hover/l:bg-[#28c840] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
    >
      <svg viewBox="0 0 12 12" class="size-2 opacity-0 group-hover/l:opacity-100" fill="#006500" aria-hidden="true">
        {#if zoomed}<path d="M6.6 5.4V1.8l3.6 3.6ZM5.4 6.6v3.6L1.8 6.6Z" />{:else}<path d="M3 3h4.4L3 7.4ZM9 9H4.6L9 4.6Z" />{/if}
      </svg>
    </button>
  </div>
{/snippet}

<section
  bind:this={el}
  role="dialog"
  aria-label={tr(folder.title)}
  tabindex="-1"
  class:phone-app={!minimized}
  inert={minimized}
  onpointerdowncapture={onfocus}
  out:closeOut
  style="--x:{zoomed ? 0 : x}px;--y:{zoomed ? 0 : y}px;z-index:{zoomed ? 1050 : z}"
  class="fixed flex origin-bottom overflow-hidden text-[#1d1d1f] dark:text-[#f5f5f7]
    transition-shadow
    {minimized ? 'pointer-events-none' : ''} {minimized && reduced ? 'invisible' : ''}
    {active
      ? 'shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.7),0_0_0_0.5px_rgb(0_0_0/0.1),0_30px_80px_-10px_rgb(0_0_0/0.35)] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.14),0_0_0_0.5px_rgb(0_0_0/0.6),0_30px_80px_-10px_rgb(0_0_0/0.6)]'
      : 'shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.7),0_0_0_0.5px_rgb(0_0_0/0.08),0_12px_40px_-8px_rgb(0_0_0/0.25)] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.1),0_0_0_0.5px_rgb(0_0_0/0.5),0_12px_40px_-8px_rgb(0_0_0/0.5)]'}
    max-md:inset-0 max-xl:flex-col max-xl:bg-[#f2f2f7] max-xl:dark:bg-black
    {zoomed ? 'md:rounded-none md:max-xl:top-1/2' : 'md:max-xl:rounded-[26px] xl:rounded-[14px] md:max-xl:top-1/2'} md:max-xl:left-1/2 md:max-xl:-translate-x-1/2 md:max-xl:-translate-y-1/2
    xl:top-(--y) xl:left-(--x)
    {zoomed
      ? 'md:max-xl:h-dvh md:max-xl:w-screen xl:h-dvh xl:w-screen'
      : 'md:max-xl:h-[min(640px,calc(100dvh-76px))] md:max-xl:w-[min(820px,92vw)] xl:h-[min(560px,calc(100dvh-140px))] xl:w-[min(820px,94vw)]'}"
>
  <!-- Sidebar ala Finder macOS Sequoia: menempel penuh setinggi jendela, tanpa kartu,
       tembus pandang dan memburamkan desktop di belakang jendela (vibrancy) -->
  <aside
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    class="hidden w-48 shrink-0 flex-col bg-[#fbeff3]/55 p-2.5 backdrop-blur-2xl backdrop-saturate-[1.8] dark:bg-[#2a2026]/55 select-none xl:flex"
  >
    <div class="mb-5 px-1.5 pt-1.5">{@render lights()}</div>
    <!-- Sidebar ala Finder macOS: judul bagian 11px abu, baris 28px, ikon garis berwarna aksen,
         baris terpilih ditandai kapsul abu tanpa menebalkan teks -->
    <p class="mb-0.5 px-2.5 text-[11px] font-semibold text-black/45 dark:text-white/45">{t('favorites')}</p>
    <ul>
      {#each folders as f}
        <li>
          <button
            onclick={() => onnavigate(f.id)}
            aria-current={f.id === fid ? 'page' : undefined}
            class="flex h-7 w-full items-center gap-2 rounded-[6px] px-2.5 text-left text-[13px] {f.id === fid ? 'bg-black/[0.08] dark:bg-white/[0.12]' : ''} focus-visible:outline-2 focus-visible:outline-pink-600"
          >
            <SidebarIcon id={f.id} class="size-4 shrink-0" />
            {tr(f.title)}
          </button>
        </li>
      {/each}
    </ul>
  </aside>

  <!-- iPhone: folder dibuka seperti aplikasi layar penuh; pindah aplikasi lewat Home.
       Bilah navigasi iOS 26 mengambang di atas isi: tombol kaca "kembali" di kiri, judul kecil
       di tengah yang muncul setelah judul besar tergulir, dan efek tepi gulir (isi memudar
       dan buram di bawah bilah) -->
  <!-- iPad (iPadOS 26, gambar windowing di Apple Newsroom): isi aplikasi sama dengan iPhone, tetapi
       di jendela mengambang bersudut bulat; tombol jendela (tiga titik) di kapsul kaca kiri atas -->
  <div class="pointer-events-none absolute inset-x-0 top-0 z-10 xl:hidden">
    <div class="absolute inset-0 h-[calc(100%+16px)] bg-[linear-gradient(#f2f2f7_40%,rgb(242_242_247/0))] backdrop-blur-md [mask-image:linear-gradient(black_55%,transparent)] transition-opacity duration-200 dark:bg-[linear-gradient(black_40%,rgb(0_0_0/0))] {scrolled ? 'opacity-100' : 'opacity-0'}"></div>
    <div class="relative grid grid-cols-[44px_1fr_44px] items-center gap-2 px-4 pt-[max(10px,env(safe-area-inset-top),var(--sb,0px))] pb-2 md:grid-cols-[auto_44px_1fr_44px_auto] md:pt-3">
      <div class="glass pointer-events-auto hidden h-11 items-center rounded-full px-3.5 md:flex">{@render lights()}</div>
      <button onclick={onclose} aria-label={t('back')} class="glass pointer-events-auto grid size-11 place-items-center rounded-full text-black/80 focus-visible:outline-2 focus-visible:outline-[#d6336c] dark:text-white/85">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <p aria-hidden="true" class="truncate text-center text-[17px] font-semibold transition-opacity duration-200 {scrolled ? 'opacity-100' : 'opacity-0'}">{tr(folder.title)}</p>
      <!-- iPad: penyeimbang kapsul tombol jendela supaya judul tetap di tengah -->
      <span class="hidden w-[84px] md:block" aria-hidden="true"></span>
    </div>
  </div>

  <!-- min-h-0 wajib: tanpa ini kolom flex ikut setinggi isi dan isi tidak bisa digulir di HP -->
  <!-- Isi jendela: latar terang polos, dipisah dari sidebar oleh garis tipis -->
  <div class="flex min-h-0 min-w-0 flex-1 flex-col xl:border-l xl:border-black/[0.08] xl:bg-[#fffbfc] xl:dark:border-black/50 xl:dark:bg-[#1f181c]">
    <!-- Toolbar -->
    <!-- Klik ganda toolbar = tombol hijau, seperti macOS -->
    <header
      ondblclick={(e) => !(e.target as HTMLElement).closest('button') && toggleZoom()}
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={up}
      class="hidden h-14 shrink-0 items-center gap-3 pr-5 pl-3 select-none xl:flex"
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
    <div bind:this={body} onscroll={() => (scrolled = body.scrollTop > 40)} class="mac-scroll flex-1 overflow-y-auto overscroll-contain px-4 pt-[calc(max(10px,env(safe-area-inset-top),var(--sb,0px))+52px)] pb-10 md:px-8 md:pt-[72px] xl:pt-0 xl:pb-8">
      <!-- iPhone: judul besar ikut tergulir bersama isi -->
      <h2 class="pb-3 text-[34px] leading-tight font-bold tracking-tight xl:hidden">{tr(folder.title)}</h2>
      <!-- Lebar isi dibatasi supaya baris tetap enak dibaca saat layar penuh -->
      <div class="mx-auto max-w-3xl"><WindowContent {folder} /></div>
    </div>
  </div>
</section>
