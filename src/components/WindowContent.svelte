<script lang="ts">
  import { about, profile, type Folder, type Publication } from '../data/profile';

  let { folder }: { folder: Folder } = $props();

  function byYear(items: Publication[]) {
    const groups = new Map<number, Publication[]>();
    for (const p of [...items].sort((a, b) => b.year - a.year)) {
      groups.set(p.year, [...(groups.get(p.year) ?? []), p]);
    }
    return [...groups];
  }
</script>

{#snippet timeline(items: { period: string; title: string; place: string }[])}
  <ol class="divide-y divide-black/5">
    {#each items as item}
      <li class="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
        <span class="text-sm text-neutral-500 tabular-nums">{item.period}</span>
        <div>
          <p class="font-semibold">{item.title}</p>
          <p class="text-sm text-neutral-600">{item.place}</p>
        </div>
      </li>
    {/each}
  </ol>
{/snippet}

<div class="space-y-6 leading-relaxed text-neutral-800">
  {#if folder.kind === 'about'}
    <div>
      <p class="text-2xl font-bold tracking-tight">{profile.name}</p>
      <p class="text-neutral-500">{profile.degrees}</p>
      <p class="mt-1 text-neutral-700">{profile.role}, {profile.affiliation}</p>
    </div>
    {#each about.bio as p}
      <p>{p}</p>
    {/each}
    <div>
      <h3 class="mb-2 text-sm font-semibold tracking-wide text-neutral-500 uppercase">Minat riset</h3>
      <ul class="flex flex-wrap gap-2">
        {#each about.interests as tag}
          <li class="rounded-full bg-neutral-100 px-3 py-1 text-sm">{tag}</li>
        {/each}
      </ul>
    </div>
    <div>
      <h3 class="text-sm font-semibold tracking-wide text-neutral-500 uppercase">Pendidikan</h3>
      {@render timeline(about.education)}
    </div>
    <div>
      <h3 class="mb-1 text-sm font-semibold tracking-wide text-neutral-500 uppercase">Kontak</h3>
      <p><a class="font-medium text-sky-700 underline-offset-4 hover:underline" href="mailto:{profile.email}">{profile.email}</a></p>
      <p class="text-sm text-neutral-600">{profile.office}</p>
    </div>
  {:else if folder.kind === 'research'}
    {#each folder.items as item}
      <article>
        <h3 class="text-lg font-semibold">{item.title}</h3>
        <p class="text-neutral-600">{item.text}</p>
      </article>
    {/each}
  {:else if folder.kind === 'publications'}
    {#each byYear(folder.items) as [year, pubs]}
      <section>
        <h3 class="mb-2 text-sm font-semibold text-neutral-500 tabular-nums">{year}</h3>
        <ul class="space-y-4">
          {#each pubs as p}
            <li>
              {#if p.href}
                <a href={p.href} target="_blank" rel="noopener" class="font-semibold text-sky-800 underline-offset-4 hover:underline">{p.title}</a>
              {:else}
                <p class="font-semibold">{p.title}</p>
              {/if}
              <p class="text-sm text-neutral-600">{p.authors}</p>
              <p class="text-sm text-neutral-500 italic">{p.venue}</p>
            </li>
          {/each}
        </ul>
      </section>
    {/each}
  {:else if folder.kind === 'teaching'}
    <p class="text-neutral-600">Mata kuliah yang saya ampu di Departemen Statistika ITS.</p>
    <ul class="divide-y divide-black/5">
      {#each folder.items as c}
        <li class="flex items-baseline justify-between gap-4 py-3">
          {#if c.href}
            <a href={c.href} class="font-medium text-sky-800 underline-offset-4 hover:underline">{c.name}</a>
          {:else}
            <span class="font-medium">{c.name}</span>
          {/if}
          {#if c.note}<span class="shrink-0 text-sm text-neutral-500">{c.note}</span>{/if}
        </li>
      {/each}
    </ul>
  {:else if folder.kind === 'software'}
    <div class="grid gap-3 sm:grid-cols-2">
      {#each folder.items as s}
        <article class="rounded-lg border border-black/10 p-4">
          <p class="text-xs font-semibold tracking-wide text-neutral-500 uppercase">{s.type}</p>
          <h3 class="mt-1 text-lg font-semibold">
            {#if s.href}<a href={s.href} target="_blank" rel="noopener" class="underline-offset-4 hover:underline">{s.name}</a>{:else}{s.name}{/if}
          </h3>
          <p class="mt-1 text-sm text-neutral-600">{s.text}</p>
        </article>
      {/each}
    </div>
  {:else if folder.kind === 'timeline'}
    {#each folder.groups as g}
      <div>
        <h3 class="text-sm font-semibold tracking-wide text-neutral-500 uppercase">{g.heading}</h3>
        {@render timeline(g.items)}
      </div>
    {/each}
  {/if}
</div>
