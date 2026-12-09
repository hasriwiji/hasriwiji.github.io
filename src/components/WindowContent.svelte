<script lang="ts">
  import { about, links, profile, type Folder, type Publication, type TimelineItem } from '../data/profile';
  import { settings, t, tr } from '../lib/settings.svelte';
  import SoftwareIcon from './SoftwareIcon.svelte';

  let { folder }: { folder: Folder } = $props();

  // Halaman CV siap cetak; browser menyimpannya sebagai PDF lewat dialog cetak
  const cvHref = $derived(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}cv/?lang=${settings.lang}&print=1`);

  function byYear(items: Publication[]) {
    const groups = new Map<number, Publication[]>();
    for (const p of [...items].sort((a, b) => b.year - a.year)) {
      groups.set(p.year, [...(groups.get(p.year) ?? []), p]);
    }
    return [...groups];
  }

  // Judul grup: HP ala iOS (kapital kecil abu); desktop ala System Settings macOS (13px tebal, tanpa kapital)
  const label = 'mb-2 px-1 text-[12px] font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400 xl:mb-1.5 xl:text-[13px] xl:tracking-normal xl:normal-case xl:text-black/80 xl:dark:text-white/85';
  const muted = 'text-neutral-600 dark:text-neutral-400';
  const link = 'text-pink-800 underline-offset-4 hover:underline dark:text-pink-400';
  // HP dan iPad: kartu putih ala daftar berkelompok iOS. Desktop: grup ala System Settings macOS,
  // satu wadah abu tipis tanpa bingkai dan bayangan; baris dipisah garis tipis (HIG Lists and tables)
  // HP: sudut kartu lebih bulat seperti daftar iOS 26
  const card = 'rounded-[26px] bg-white px-4 dark:bg-[#1c1c1e] xl:rounded-[12px] xl:bg-black/[0.035] xl:px-3.5 xl:dark:bg-white/[0.05]';
  // Profil daring yang sudah punya tautan, tampil sebagai baris di kartu kontak HP
  const online = links.filter((l) => ['scholar', 'linkedin', 'orcid', 'scopus', 'sinta'].includes(l.icon) && l.href);
  // HP: baris yang bisa diketuk ala daftar iOS (sorotan abu saat ditekan, chevron di kanan)
  const tap = 'max-xl:-mx-4 max-xl:px-4 max-xl:active:bg-neutral-100 max-xl:dark:active:bg-white/10';
  const rows = 'divide-y divide-black/[0.07] dark:divide-white/[0.08]';
</script>

{#snippet timeline(items: TimelineItem[])}
  <ol class="{rows} {card}">
    {#each items as item}
      <li class="flex items-start justify-between gap-3 py-3 xl:grid xl:grid-cols-[8rem_1fr] xl:gap-4 xl:py-2.5">
        <span class="order-2 shrink-0 text-sm text-neutral-500 tabular-nums xl:order-none xl:text-[13px] dark:text-neutral-400">{tr(item.period)}</span>
        <div>
          <p class="font-semibold">{tr(item.title)}</p>
          <p class="text-sm xl:text-[13px] {muted}">{tr(item.place)}</p>
        </div>
      </li>
    {/each}
  </ol>
{/snippet}

<!-- Ukuran teks: HP 15px ala iOS; tablet/desktop 13px seperti teks isi aplikasi macOS -->
<div class="space-y-5 text-[15px] leading-relaxed text-neutral-800 xl:text-[13px] xl:leading-snug dark:text-neutral-200">
  {#if folder.kind === 'about'}
    <!-- iPhone: kepala ala kartu app Kontak: foto besar, nama, jabatan. Unduh CV lewat baris aksi di paling bawah -->
    <div class="flex flex-col items-center text-center xl:hidden">
      {#if profile.photo}
        <img src={profile.avatar} alt="" width="300" height="300" class="size-[112px] rounded-full object-cover" />
      {/if}
      <p class="mt-3 text-[28px] leading-tight font-bold tracking-tight text-black dark:text-white">{profile.name}</p>
      <p class="text-[15px] text-neutral-500 dark:text-neutral-400">{tr(profile.role)} · {profile.affiliationShort}</p>
    </div>
    <!-- Kepala ala halaman akun System Settings / About This Mac: foto besar, nama, gelar,
         jabatan, dan tombol CV, semuanya rata tengah tanpa kotak -->
    <div class="flex flex-col items-center pt-2 text-center max-xl:hidden">
      {#if profile.photo}
        <span class="size-[88px] shrink-0 rounded-full bg-[linear-gradient(135deg,#f783ac,#ffc078)] p-[2.5px]"><img src={profile.avatar} alt="" width="300" height="300" class="size-full rounded-full border-2 border-white object-cover dark:border-[#2a2026]" /></span>
      {/if}
      <p class="mt-3 text-[22px] leading-tight font-bold tracking-tight">{profile.name}</p>
      <p class="text-neutral-500 dark:text-neutral-400">{profile.degrees}</p>
      <p class="text-neutral-500 dark:text-neutral-400">{tr(profile.role)}, {profile.affiliation}</p>
      <!-- Tombol utama jendela: resep kaca rose yang sama dengan tombol "Kenali saya" dan dock -->
      <a
        href={cvHref}
        target="_blank"
        rel="noopener"
        title={t('downloadCvTip')}
        class="mt-3.5 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/50 bg-[#d6336c]/80 px-4 py-2.5 xl:py-2 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_10px_30px_-8px_rgb(214_51_108/0.45)] backdrop-blur-2xl backdrop-saturate-150 transition hover:bg-[#d6336c]/90 active:brightness-90 dark:border-white/10 dark:bg-[#f06595]/75 dark:hover:bg-[#f06595]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6336c]"
      >
        <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
        {t('downloadCv')}
      </a>
    </div>
    <!-- Bio: HP dalam kartu ala catatan app Kontak; tablet/desktop teks polos ala macOS -->
    <div class="space-y-3 rounded-[26px] bg-white px-4 py-3.5 dark:bg-[#1c1c1e] xl:space-y-2 xl:rounded-none xl:bg-transparent xl:p-0 xl:px-1 xl:dark:bg-transparent">
      {#each about.bio as p}
        <p>{tr(p)}</p>
      {/each}
    </div>
    <div>
      <h3 class={label}>{t('interests')}</h3>
      <ul class="flex flex-wrap gap-2 {card} py-3.5">
        {#each about.interests as tag}
          <li class="rounded-full bg-neutral-100 px-3 py-1 text-sm xl:bg-white xl:px-2.5 xl:py-0.5 xl:text-[12px] dark:bg-white/10 xl:dark:bg-white/10">{tr(tag)}</li>
        {/each}
      </ul>
    </div>
    <div>
      <h3 class={label}>{t('education')}</h3>
      {@render timeline(about.education)}
    </div>
    <div>
      <h3 class={label}>{t('contact')}</h3>
      <!-- Baris label di kiri, nilai di kanan, seperti System Settings -->
      <ul class="{rows} {card} max-xl:hidden">
        <li class="flex items-baseline justify-between gap-4 py-3 xl:py-2.5">
          <span class="shrink-0">{t('email')}</span>
          <a class="min-w-0 truncate font-medium {link}" href="mailto:{profile.email}">{profile.email}</a>
        </li>
        <li class="flex items-baseline justify-between gap-4 py-3 xl:py-2.5">
          <span class="shrink-0">{t('office')}</span>
          <span class="text-right {muted}">{tr(profile.office)}</span>
        </li>
      </ul>
      <!-- iPhone: baris ala app Kontak: label kecil di atas, nilai di bawah -->
      <ul class="{rows} {card} xl:hidden">
        <li class="py-2.5">
          <p class="text-[13px] text-neutral-500 dark:text-neutral-400">{t('email')}</p>
          <a class="text-[17px] text-[#d6336c] dark:text-[#f06595]" href="mailto:{profile.email}">{profile.email}</a>
        </li>
        <li class="py-2.5">
          <p class="text-[13px] text-neutral-500 dark:text-neutral-400">{t('office')}</p>
          <p class="text-[17px] leading-snug">{tr(profile.office)}</p>
        </li>
        {#each online as l}
          <li class="py-2.5">
            <p class="text-[13px] text-neutral-500 dark:text-neutral-400">{l.label}</p>
            <a class="block truncate text-[17px] text-[#d6336c] dark:text-[#f06595]" href={l.href} target="_blank" rel="noopener">{l.href.replace(/^https?:\/\/(www\.)?/, '')}</a>
          </li>
        {/each}
      </ul>
      <!-- iPhone: baris aksi terpisah ala "Bagikan Kontak" di app Kontak -->
      <a href={cvHref} target="_blank" rel="noopener" class="mt-5 flex items-center justify-between {card} py-3 text-[17px] text-[#d6336c] active:bg-neutral-100 dark:text-[#f06595] dark:active:bg-[#2c2c2e] xl:hidden">
        {t('downloadCv')}
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
      </a>
    </div>
  {:else if folder.kind === 'research'}
    <ul class="{rows} {card}">
      {#each folder.items as item}
        <li class="py-3 xl:py-2.5">
          <div class="min-w-0">
            <h3 class="font-semibold max-xl:text-[17px] max-xl:leading-snug">{tr(item.title)}</h3>
            <p class="max-xl:mt-0.5 {muted}">{tr(item.text)}</p>
          </div>
        </li>
      {/each}
    </ul>
  {:else if folder.kind === 'publications'}
    {#each byYear(folder.items) as [year, pubs]}
      <section>
        <h3 class="{label} tabular-nums">{year}</h3>
        <ul class="{rows} {card}">
          {#each pubs as p}
            <li class="py-3 xl:py-2.5">
              <!-- HP: seluruh baris bisa diketuk, panah keluar di kanan; desktop: judul bertautan -->
              <svelte:element this={p.href ? 'a' : 'div'} href={p.href} target={p.href ? '_blank' : undefined} rel={p.href ? 'noopener' : undefined} class="flex items-center gap-3 {p.href ? tap : ''}">
                <div class="min-w-0 flex-1">
                  <p class="font-semibold max-xl:leading-snug {p.href ? 'xl:text-pink-800 xl:underline-offset-4 xl:hover:underline xl:dark:text-pink-400' : ''}">{p.title}</p>
                  <p class="text-sm xl:text-[13px] {muted}">{p.authors}</p>
                  <p class="text-sm xl:text-[13px] text-neutral-500 italic dark:text-neutral-400">{p.venue}</p>
                </div>
                {#if p.href}<svg viewBox="0 0 24 24" class="size-4 shrink-0 text-neutral-400 xl:hidden" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 16 16 8M9 8h7v7" /></svg>{/if}
              </svelte:element>
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  {:else if folder.kind === 'teaching'}
    <p class="px-1 {muted}">{t('teachingIntro')}</p>
    <ul class="{rows} {card}">
      {#each folder.items as c}
        <li class="flex items-baseline justify-between gap-3 py-3 xl:gap-4 xl:py-2.5">
          {#if c.href}
            <a href={c.href} class="font-medium max-xl:flex-1 xl:text-pink-800 xl:underline-offset-4 xl:hover:underline xl:dark:text-pink-400">{tr(c.name)}</a>
          {:else}
            <span class="font-medium max-xl:flex-1">{tr(c.name)}</span>
          {/if}
          {#if c.note}<span class="shrink-0 text-sm xl:text-[13px] text-neutral-500 dark:text-neutral-400">{c.note}</span>{/if}
          {#if c.href}<svg viewBox="0 0 24 24" class="size-4 shrink-0 self-center text-neutral-400 xl:hidden" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>{/if}
        </li>
      {/each}
    </ul>
  {:else if folder.kind === 'software'}
    <p class="px-1 {muted}">{t('softwareIntro')}</p>
    <ul class="{rows} {card}">
      {#each folder.items as s}
        <li class="flex items-center gap-4 py-4">
          <SoftwareIcon kind={s.icon} class="size-16 shrink-0" />
          <div class="min-w-0 flex-1">
            <h3 class="text-[17px] leading-tight font-semibold xl:text-[15px]">{s.name}</h3>
            <p class="text-[13px] text-neutral-500 dark:text-neutral-400">{tr(s.type)}</p>
            <p class="mt-1 text-sm xl:text-[13px] leading-snug {muted}">{tr(s.text)}</p>
          </div>
        </li>
      {/each}
    </ul>
  {:else if folder.kind === 'timeline'}
    {#each folder.groups as g}
      <div>
        <h3 class={label}>{tr(g.heading)}</h3>
        {@render timeline(g.items)}
      </div>
    {/each}
  {/if}
</div>
