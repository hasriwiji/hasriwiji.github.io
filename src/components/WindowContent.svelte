<script lang="ts">
  import { about, profile, type Folder, type Publication, type TimelineItem } from '../data/profile';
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

  const label = 'mb-2 px-1 text-[12px] font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400';
  const muted = 'text-neutral-600 dark:text-neutral-400';
  const link = 'text-pink-800 underline-offset-4 hover:underline dark:text-pink-400';
  // Isi ditaruh di kartu putih ala daftar berkelompok iOS / System Settings macOS
  const card = 'rounded-xl bg-white px-4 shadow-[0_0_0_0.5px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.04)] dark:bg-white/[0.06] max-md:dark:bg-[#2a2026] md:px-5';
</script>

{#snippet timeline(items: TimelineItem[])}
  <ol class="divide-y divide-black/5 dark:divide-white/10 {card}">
    {#each items as item}
      <li class="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
        <span class="text-sm text-neutral-500 tabular-nums dark:text-neutral-400">{tr(item.period)}</span>
        <div>
          <p class="font-semibold">{tr(item.title)}</p>
          <p class="text-sm {muted}">{tr(item.place)}</p>
        </div>
      </li>
    {/each}
  </ol>
{/snippet}

<div class="space-y-5 leading-relaxed text-neutral-800 dark:text-neutral-200">
  {#if folder.kind === 'about'}
    <!-- HP: foto + nama sebaris, tombol CV melebar di bawah. Tablet/desktop: tombol di kanan -->
    <div class="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3.5 xl:grid-cols-[auto_1fr_auto] {card} py-4">
      {#if profile.photo}
        <span class="size-16 shrink-0 rounded-full bg-[linear-gradient(135deg,#f783ac,#ffc078)] p-[2.5px] md:size-[72px]"><img src={profile.avatar} alt="" width="300" height="300" class="size-full rounded-full border-2 border-white object-cover dark:border-[#2a2026]" /></span>
      {/if}
      <div class="min-w-0">
        <p class="text-xl leading-tight font-bold tracking-tight md:text-2xl">{profile.name}</p>
        <p class="text-sm text-neutral-500 dark:text-neutral-400">{profile.degrees}</p>
        <p class="mt-0.5 text-sm text-neutral-700 dark:text-neutral-300">{tr(profile.role)}, {profile.affiliation}</p>
      </div>
      <!-- Tombol utama jendela: resep kaca rose yang sama dengan tombol "Kenali saya" dan dock -->
      <a
        href={cvHref}
        target="_blank"
        rel="noopener"
        class="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/50 bg-[#d6336c]/80 px-4 py-2.5 xl:col-span-1 xl:py-2 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_10px_30px_-8px_rgb(214_51_108/0.45)] backdrop-blur-2xl backdrop-saturate-150 transition hover:bg-[#d6336c]/90 active:brightness-90 dark:border-white/10 dark:bg-[#f06595]/75 dark:hover:bg-[#f06595]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6336c]"
      >
        <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
        {t('downloadCv')}
      </a>
    </div>
    <div class="space-y-3 {card} py-3.5">
      {#each about.bio as p}
        <p>{tr(p)}</p>
      {/each}
    </div>
    <div>
      <h3 class={label}>{t('interests')}</h3>
      <ul class="flex flex-wrap gap-2 {card} py-3.5">
        {#each about.interests as tag}
          <li class="rounded-full bg-neutral-100 px-3 py-1 text-sm dark:bg-white/10">{tr(tag)}</li>
        {/each}
      </ul>
    </div>
    <div>
      <h3 class={label}>{t('education')}</h3>
      {@render timeline(about.education)}
    </div>
    <div>
      <h3 class={label}>{t('contact')}</h3>
      <div class="{card} py-3"><p><a class="font-medium {link}" href="mailto:{profile.email}">{profile.email}</a></p>
      <p class="text-sm {muted}">{tr(profile.office)}</p></div>
    </div>
  {:else if folder.kind === 'research'}
    {#each folder.items as item}
      <article class="{card} py-3.5">
        <h3 class="text-lg font-semibold">{tr(item.title)}</h3>
        <p class={muted}>{tr(item.text)}</p>
      </article>
    {/each}
  {:else if folder.kind === 'publications'}
    {#each byYear(folder.items) as [year, pubs]}
      <section>
        <h3 class="{label} tabular-nums">{year}</h3>
        <ul class="divide-y divide-black/[0.08] dark:divide-white/10 {card}">
          {#each pubs as p}
            <li class="py-3">
              {#if p.href}
                <a href={p.href} target="_blank" rel="noopener" class="font-semibold {link}">{p.title}</a>
              {:else}
                <p class="font-semibold">{p.title}</p>
              {/if}
              <p class="text-sm {muted}">{p.authors}</p>
              <p class="text-sm text-neutral-500 italic dark:text-neutral-400">{p.venue}</p>
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  {:else if folder.kind === 'teaching'}
    <p class="px-1 {muted}">{t('teachingIntro')}</p>
    <ul class="divide-y divide-black/5 dark:divide-white/10 {card}">
      {#each folder.items as c}
        <li class="flex items-baseline justify-between gap-4 py-3">
          {#if c.href}
            <a href={c.href} class="font-medium {link}">{tr(c.name)}</a>
          {:else}
            <span class="font-medium">{tr(c.name)}</span>
          {/if}
          {#if c.note}<span class="shrink-0 text-sm text-neutral-500 dark:text-neutral-400">{c.note}</span>{/if}
        </li>
      {/each}
    </ul>
  {:else if folder.kind === 'software'}
    <p class="px-1 {muted}">{t('softwareIntro')}</p>
    <ul class="divide-y divide-black/5 dark:divide-white/10 {card}">
      {#each folder.items as s}
        <li class="flex items-center gap-4 py-4">
          <SoftwareIcon kind={s.icon} class="size-16 shrink-0" />
          <div class="min-w-0 flex-1">
            <h3 class="text-[17px] leading-tight font-semibold">{s.name}</h3>
            <p class="text-[13px] text-neutral-500 dark:text-neutral-400">{tr(s.type)}</p>
            <p class="mt-1 text-sm leading-snug {muted}">{tr(s.text)}</p>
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
