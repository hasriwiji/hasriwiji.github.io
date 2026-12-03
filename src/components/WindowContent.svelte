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

  const label = 'text-sm font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400';
  const muted = 'text-neutral-600 dark:text-neutral-400';
  const link = 'text-sky-800 underline-offset-4 hover:underline dark:text-sky-400';
</script>

{#snippet timeline(items: TimelineItem[])}
  <ol class="divide-y divide-black/5 dark:divide-white/10">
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

<div class="space-y-6 leading-relaxed text-neutral-800 dark:text-neutral-200">
  {#if folder.kind === 'about'}
    <div class="flex flex-wrap items-start justify-between gap-4">
      <div>
        <p class="text-2xl font-bold tracking-tight">{profile.name}</p>
        <p class="text-neutral-500 dark:text-neutral-400">{profile.degrees}</p>
        <p class="mt-1 text-neutral-700 dark:text-neutral-300">{tr(profile.role)}, {profile.affiliation}</p>
      </div>
      <a
        href={cvHref}
        target="_blank"
        rel="noopener"
        class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#007aff] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#0068d9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]"
      >
        <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
        {t('downloadCv')}
      </a>
    </div>
    {#each about.bio as p}
      <p>{tr(p)}</p>
    {/each}
    <div>
      <h3 class="mb-2 {label}">{t('interests')}</h3>
      <ul class="flex flex-wrap gap-2">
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
      <h3 class="mb-1 {label}">{t('contact')}</h3>
      <p><a class="font-medium {link}" href="mailto:{profile.email}">{profile.email}</a></p>
      <p class="text-sm {muted}">{tr(profile.office)}</p>
    </div>
  {:else if folder.kind === 'research'}
    {#each folder.items as item}
      <article>
        <h3 class="text-lg font-semibold">{tr(item.title)}</h3>
        <p class={muted}>{tr(item.text)}</p>
      </article>
    {/each}
  {:else if folder.kind === 'publications'}
    {#each byYear(folder.items) as [year, pubs]}
      <section>
        <h3 class="mb-2 text-sm font-semibold text-neutral-500 tabular-nums dark:text-neutral-400">{year}</h3>
        <ul class="space-y-4">
          {#each pubs as p}
            <li>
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
    <p class={muted}>{t('teachingIntro')}</p>
    <ul class="divide-y divide-black/5 dark:divide-white/10">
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
    <p class={muted}>{t('softwareIntro')}</p>
    <ul class="divide-y divide-black/5 dark:divide-white/10">
      {#each folder.items as s}
        <li class="flex items-center gap-4 py-4">
          <SoftwareIcon kind={s.icon} class="size-16 shrink-0" />
          <div class="min-w-0 flex-1">
            <h3 class="text-[17px] leading-tight font-semibold">{s.name}</h3>
            <p class="text-[13px] text-neutral-500 dark:text-neutral-400">{tr(s.type)}</p>
            <p class="mt-1 text-sm leading-snug {muted}">{tr(s.text)}</p>
          </div>
          {#if s.href}
            <a href={s.href} target="_blank" rel="noopener" class="shrink-0 rounded-full bg-black/[0.06] px-4 py-1.5 text-[13px] font-bold text-[#007aff] transition hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-[#007aff] dark:bg-white/10 dark:text-[#0a84ff] dark:hover:bg-white/15">{t('open')}</a>
          {:else}
            <span class="shrink-0 rounded-full bg-black/[0.04] px-4 py-1.5 text-[13px] font-bold text-black/30 dark:bg-white/5 dark:text-white/30" title={t('noLink')}>{t('soon')}</span>
          {/if}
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
