<script lang="ts">
  // Beranda HP meniru Home Screen iPhone iOS 26.
  // Widget profil ukuran sedang, ikon aplikasi berbentuk squircle berwarna
  // dengan label di bawahnya, dan folder iOS kaca berisi tautan sosial media.
  import { fade, scale } from 'svelte/transition';
  import { folders, links, profile } from '../data/profile';
  import { t, tr } from '../lib/settings.svelte';
  import AppIcon from './AppIcon.svelte';
  import PhoneSettings from './PhoneSettings.svelte';
  import SocialTile from './SocialTile.svelte';

  let { onopen, exclude = [] }: { onopen: (fid: string, el?: HTMLElement) => void; exclude?: string[] } = $props();

  const scholar = links.find((l) => l.icon === 'scholar');
  // Widget publikasi terbaru (hanya iPad, ruangnya cukup)
  const pubs = folders.find((f) => f.kind === 'publications');
  const latest = pubs?.kind === 'publications' ? [...pubs.items].sort((a, b) => b.year - a.year)[0] : undefined;

  // Label ikon putih berbayang tipis di atas wallpaper (lihat .home-label di global.css)
  const label = 'home-label max-w-full truncate text-[12px] leading-4 font-medium md:text-[13px]';
  const extra = $derived(links.filter((l) => !exclude.includes(l.icon)));
  let folderOpen = $state(false);
  let settingsOpen = $state(false);
  const short = (label: string) => label.replace(/^Google /, '');
</script>

<!-- Ukuran diukur dari gambar Home Screen iOS 26 di Apple Newsroom (iPhone 393pt):
     tepi 26pt, widget 158pt dengan jarak 22pt, ikon 63pt, jarak kolom ikon ~90pt dan baris ~98pt,
     label 12pt tepat di bawah ikon -->
<!-- iPad: diukur dari gambar Home Screen iPadOS 26 di Apple Newsroom (iPad 11" 1180pt): isi selebar
     ~940pt di tengah, 6 kolom ikon berjarak ~157pt, ikon ~66-74pt. Mengikuti Home Screen iPad "pink
     aesthetic" di Pinterest, widget dan ikon disusun dalam satu grid yang memenuhi lebar layar -->
<div class="flex flex-col gap-6 px-2.5 md:mx-auto md:grid md:w-full md:max-w-[1000px] md:grid-flow-dense md:grid-cols-6 md:gap-x-4 md:gap-y-9 md:px-12 md:pt-4 xl:hidden">
  <!-- Ukuran widget mengikuti HIG (layar 390pt): kecil 158x158, sedang 338x158, margin isi 16pt -->
    <!-- Referensi: Dribbble (widget iOS Piqo Studio) dan Pinterest (Home Screen iOS 26 pink):
         tipografi besar, aksen satu warna, label kecil huruf kapital, kaca bening -->
    <div class="grid grid-cols-2 gap-x-[22px] md:contents">
      <div class="flex flex-col items-center gap-1.5 md:col-span-2 md:row-span-2">
      <button onclick={(e) => onopen('tentang', e.currentTarget)} class="relative aspect-square w-full md:aspect-auto md:flex-1 overflow-hidden rounded-[22px] text-left shadow-[0_8px_24px_-12px_rgb(0_0_0/0.35)] transition active:scale-[0.97]">
        <img src={profile.photo ?? profile.avatar} alt="{t('photo')} {profile.name}" width="600" height="600" class="absolute inset-0 size-full object-cover" />
        <span class="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(0_0_0/0.55))] px-4 pt-8 pb-3.5 text-white">
          <span class="block text-[15px] leading-tight font-semibold">{profile.greetingName}</span>
          <span class="block text-[12px] leading-tight text-white/80">{tr(profile.role)}</span>
        </span>
      </button>
      <span class={label}>{t('contact')}</span>
      </div>
      <div class="flex flex-col items-center gap-1.5 md:col-span-2">
        <!-- Sitasi ala widget Saham Dribbble: judul kapital, aksen kecil, angka besar di bawah -->
        <a href={scholar?.href || undefined} target="_blank" rel="noopener" class="home-glass relative flex aspect-square w-full flex-col overflow-hidden rounded-[22px] p-4 text-white md:aspect-auto md:h-[160px] md:p-5">
          <svg viewBox="0 0 24 24" class="absolute -right-3 -bottom-2 size-24 text-white/15" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.9V17h2V9z" /><path d="M5 13.2v3.6c0 1.8 3.1 3.7 7 3.7s7-1.9 7-3.7v-3.6l-7 3.8z" /></svg>
          <span class="text-[13px] font-bold tracking-wide uppercase">{t('citations')}</span>
          <span class="text-[12px] font-semibold text-[#ffe3ee]">h-index {profile.metrics.hIndex} · i10 {profile.metrics.i10}</span>
          <span class="mt-auto text-[42px] leading-none font-bold tracking-tight tabular-nums">{profile.metrics.citations}</span>
        </a>
        <span class={label}>Scholar</span>
      </div>
      <!-- iPad: widget publikasi terbaru, membuka aplikasi Publications -->
      {#if latest}
        <div class="hidden flex-col items-center gap-1.5 md:col-span-2 md:flex">
          <button onclick={(e) => onopen('publikasi', e.currentTarget)} class="home-glass flex h-[160px] w-full flex-col overflow-hidden rounded-[22px] p-5 text-left text-white transition active:scale-[0.97]">
            <span class="text-[13px] font-bold tracking-wide uppercase">{t('latestPub')}</span>
            <span class="mt-1.5 line-clamp-3 text-[15px] leading-snug font-semibold">{latest.title}</span>
            <span class="mt-auto truncate text-[12px] font-semibold text-[#ffe3ee]">{latest.venue}</span>
          </button>
          <span class={label}>{tr(pubs!.title)}</span>
        </div>
      {/if}
    </div>

  <!-- Grid ikon 4 kolom -->
  <ul class="grid grid-cols-4 gap-y-[13px] md:contents">
    {#each folders as f}
      <li>
        <button onclick={(e) => onopen(f.id, e.currentTarget.firstElementChild as HTMLElement)} class="group flex w-full flex-col items-center gap-[5px] focus-visible:outline-none">
          <span class="block transition group-active:scale-90 group-focus-visible:rounded-[26%] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[#d6336c]"><AppIcon id={f.id} class="size-[min(63px,16vw)] md:size-[74px]" /></span>
          <span class="{label}">{tr(f.title)}</span>
        </button>
      </li>
    {/each}
    <li>
      <button onclick={() => (settingsOpen = true)} class="group flex w-full flex-col items-center gap-[5px] focus-visible:outline-none">
        <span class="block transition group-active:scale-90"><AppIcon id="pengaturan" class="size-[min(63px,16vw)] md:size-[74px]" /></span>
        <span class={label}>{t('settings')}</span>
      </button>
    </li>
    {#if extra.length}
      <!-- Folder iOS: kotak kaca berisi ikon-ikon mini -->
      <li>
        <button onclick={() => (folderOpen = true)} class="group flex w-full flex-col items-center gap-[5px] focus-visible:outline-none">
          <span class="grid size-[min(63px,16vw)] md:size-[74px] grid-cols-3 content-center gap-[3px] home-glass rounded-[26%] p-[9px] transition group-active:scale-90">
            {#each extra.slice(0, 9) as l}<span class="rounded-[23%]"><SocialTile icon={l.icon} class="w-full rounded-[23%]" /></span>{/each}
          </span>
          <span class="{label}">{t('profiles')}</span>
        </button>
      </li>
    {/if}
  </ul>
</div>

{#if folderOpen}
  <!-- Folder terbuka: latar buram, judul besar, panel kaca berisi ikon -->
  <div class="fixed inset-0 z-[1200] flex flex-col items-center justify-center gap-5 px-8 xl:hidden" transition:fade={{ duration: 180 }}>
    <button aria-label={t('close')} tabindex="-1" onclick={() => (folderOpen = false)} class="absolute inset-0 bg-black/20 backdrop-blur-2xl dark:bg-black/40"></button>
    <h2 class="relative text-[30px] font-bold tracking-tight home-label">{t('profiles')}</h2>
    <ul class="relative grid w-full max-w-[320px] grid-cols-3 gap-x-4 gap-y-5 home-glass rounded-[38px] p-6" transition:scale={{ start: 0.6, duration: 260 }}>
      {#each extra as l}
        <li>
          <a href={l.href ?? undefined} target={l.href?.startsWith('mailto:') ? undefined : '_blank'} rel="noopener" class="flex flex-col items-center gap-1.5 {l.href ? '' : 'cursor-pointer'}">
            <span class="rounded-[26%]"><SocialTile icon={l.icon} class="w-[62px] rounded-[26%]" /></span>
            <span class="{label}">{short(l.label)}</span>
          </a>
        </li>
      {/each}
    </ul>
  </div>
{/if}

<PhoneSettings bind:open={settingsOpen} />
