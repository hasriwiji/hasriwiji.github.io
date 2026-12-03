<script lang="ts">
  import { tick } from 'svelte';
  import { fade, fly, scale, slide } from 'svelte/transition';
  import { folders } from '../data/profile';
  import { t, tr } from '../lib/settings.svelte';
  import FolderIcon from './FolderIcon.svelte';

  // Pencarian ala Spotlight macOS: folder, publikasi, mata kuliah, dan riset.
  // Memilih hasil membuka jendela folder yang berisi item tersebut.
  let { open = $bindable(false), onpick }: { open?: boolean; onpick: (fid: string) => void } = $props();

  type Hit = { group: string; fid: string; title: string; sub?: string; text: string };

  const index = $derived.by(() => {
    const hits: Hit[] = [];
    for (const f of folders) {
      hits.push({ group: t('folders'), fid: f.id, title: tr(f.title), text: tr(f.title) });
      if (f.kind === 'publications')
        for (const p of f.items)
          hits.push({ group: t('publications'), fid: f.id, title: p.title, sub: `${p.venue} · ${p.year}`, text: `${p.title} ${p.authors} ${p.venue} ${p.year}` });
      if (f.kind === 'teaching')
        for (const c of f.items) hits.push({ group: t('courses'), fid: f.id, title: tr(c.name), sub: c.note, text: `${tr(c.name)} ${c.note ?? ''}` });
      if (f.kind === 'research')
        for (const r of f.items) hits.push({ group: t('research'), fid: f.id, title: tr(r.title), sub: tr(r.text), text: `${tr(r.title)} ${tr(r.text)}` });
    }
    return hits;
  });

  let q = $state('');
  let sel = $state(0);
  let input = $state<HTMLInputElement>();

  // Pencocokan longgar: setiap kata kunci harus muncul, tanpa membedakan huruf besar/aksen
  const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const results = $derived.by(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index.filter((h) => words.every((w) => norm(h.text).includes(w))).slice(0, 12);
  });

  // Hasil dikelompokkan, urutan kelompok mengikuti kemunculan pertama
  const groups = $derived.by(() => {
    const m = new Map<string, { hit: Hit; i: number }[]>();
    results.forEach((hit, i) => m.set(hit.group, [...(m.get(hit.group) ?? []), { hit, i }]));
    return [...m];
  });

  // HP: layar pencarian penuh ala iOS; tablet dan desktop: panel Spotlight macOS
  let phone = $state(false);

  $effect(() => {
    if (open) {
      phone = window.matchMedia('(max-width: 767.98px)').matches;
      q = '';
      sel = 0;
      expanded = null;
      tick().then(() => input?.focus());
    }
  });

  $effect(() => {
    results;
    sel = 0;
  });

  // HP: halaman di belakang layar pencarian tidak ikut tergulir
  $effect(() => {
    if (!(open && phone)) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => (document.body.style.overflow = prev);
  });

  // Saran saat kolom masih kosong (HP): daftar folder; panah membuka daftar judul di dalamnya
  let expanded = $state<string | null>(null);
  const tree = $derived(
    folders.map((f) => {
      let items: { title: string; sub?: string }[] = [];
      if (f.kind === 'publications') items = [...f.items].sort((a, b) => b.year - a.year).map((p) => ({ title: p.title, sub: `${p.venue} · ${p.year}` }));
      else if (f.kind === 'teaching') items = f.items.map((c) => ({ title: tr(c.name), sub: c.note }));
      else if (f.kind === 'research') items = f.items.map((r) => ({ title: tr(r.title), sub: tr(r.text) }));
      else if (f.kind === 'software') items = f.items.map((x) => ({ title: x.name, sub: tr(x.type) }));
      else if (f.kind === 'timeline') items = f.groups.flatMap((g) => g.items.map((x) => ({ title: tr(x.title), sub: `${tr(x.place)} · ${tr(x.period)}` })));
      return { fid: f.id, title: tr(f.title), items };
    }),
  );
  const openFolder = (fid: string) => {
    open = false;
    onpick(fid);
  };

  function pick(h: Hit | undefined) {
    if (!h) return;
    open = false;
    onpick(h.fid);
  }

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      sel = Math.min(sel + 1, results.length - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      sel = Math.max(sel - 1, 0);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pick(results[sel]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      open = false;
    }
  }

  function onglobal(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      open = !open;
    }
  }

  const mark = (s: string) => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [{ s, hit: false }];
    const n = norm(s);
    const on = new Array(s.length).fill(false);
    for (const w of words) {
      let k = n.indexOf(w);
      while (k >= 0) {
        for (let j = k; j < k + w.length; j++) on[j] = true;
        k = n.indexOf(w, k + w.length);
      }
    }
    const parts: { s: string; hit: boolean }[] = [];
    for (let j = 0; j < s.length; j++) {
      const last = parts[parts.length - 1];
      if (last && last.hit === on[j]) last.s += s[j];
      else parts.push({ s: s[j], hit: on[j] });
    }
    return parts;
  };
</script>

<svelte:window onkeydown={onglobal} />

{#snippet hl(text: string)}
  {#each mark(text) as part}{#if part.hit}<b class="font-semibold">{part.s}</b>{:else}{part.s}{/if}{/each}
{/snippet}

{#snippet iosRow(hit: Hit, last: boolean)}
  <button onclick={() => pick(hit)} class="flex w-full items-center gap-3 pl-4 text-left transition active:bg-black/5 dark:active:bg-white/10">
    <FolderIcon class="h-6 w-7 shrink-0" />
    <span class="flex min-w-0 flex-1 items-center gap-2 py-2.5 pr-4 {last ? '' : 'border-b border-black/[0.08] dark:border-white/10'}">
      <span class="min-w-0 flex-1">
        <span class="block truncate text-[16px]">{@render hl(hit.title)}</span>
        {#if hit.sub}<span class="block truncate text-[13px] text-black/45 dark:text-white/45">{hit.sub}</span>{/if}
      </span>
      <svg viewBox="0 0 8 14" class="h-3 w-2 shrink-0 text-black/25 dark:text-white/30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1 1 6 6-6 6" /></svg>
    </span>
  </button>
{/snippet}

{#if open && phone}
  <!-- HP: layar pencarian penuh ala iOS -->
  <div
    role="dialog"
    aria-modal="true"
    aria-label={t('search')}
    transition:fly={{ y: 24, duration: 180 }}
    class="fixed inset-0 z-[1501] flex flex-col bg-[#f2f2f7] text-[#1c1c1e] dark:bg-black dark:text-[#f5f5f7]"
  >
    <div class="flex items-center gap-3 px-4 pt-3 pb-2">
      <label class="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl bg-black/[0.07] px-3 text-black/45 dark:bg-white/[0.13] dark:text-white/50">
        <svg viewBox="0 0 24 24" class="size-[18px] shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
        <input
          bind:this={input}
          bind:value={q}
          {onkeydown}
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          spellcheck="false"
          placeholder={t('search')}
          class="min-w-0 flex-1 bg-transparent text-[17px] text-[#1c1c1e] outline-none placeholder:text-black/40 dark:text-[#f5f5f7] dark:placeholder:text-white/45 [&::-webkit-search-cancel-button]:hidden"
        />
        {#if q}
          <button onclick={() => { q = ''; input?.focus(); }} aria-label={t('close')} class="grid size-5 place-items-center rounded-full bg-black/25 text-white dark:bg-white/35">
            <svg viewBox="0 0 10 10" class="size-2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" /></svg>
          </button>
        {/if}
      </label>
      <button onclick={() => (open = false)} class="shrink-0 text-[17px] text-[#007aff] dark:text-[#0a84ff]">{t('cancel')}</button>
    </div>

    <div class="flex-1 overflow-y-auto px-4 pt-2 pb-10">
      {#if !q.trim()}
        <p class="px-4 pb-1.5 text-[13px] text-black/45 uppercase dark:text-white/45">{t('folders')}</p>
        <div class="overflow-hidden rounded-xl bg-white dark:bg-[#1c1c1e]">
          {#each tree as f, i}
            {@const last = i === tree.length - 1}
            {@const isOpen = expanded === f.fid}
            <div class="flex items-center pl-4">
              <button onclick={() => openFolder(f.fid)} class="flex min-w-0 flex-1 items-center gap-3 text-left">
                <FolderIcon class="h-6 w-7 shrink-0" />
                <span class="min-w-0 flex-1 truncate py-3 text-[16px]">{f.title}</span>
              </button>
              {#if f.items.length}
                <button
                  onclick={() => (expanded = isOpen ? null : f.fid)}
                  aria-expanded={isOpen}
                  aria-label="{f.title}: {f.items.length}"
                  class="flex h-11 shrink-0 items-center gap-1.5 pr-4 pl-3 text-black/30 dark:text-white/35"
                >
                  <span class="text-[15px] tabular-nums">{f.items.length}</span>
                  <svg viewBox="0 0 8 14" class="h-3 w-2 transition-transform duration-200 {isOpen ? 'rotate-90' : ''}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m1 1 6 6-6 6" /></svg>
                </button>
              {/if}
            </div>
            {#if isOpen}
              <ul transition:slide={{ duration: 180 }} class="border-t border-black/[0.08] bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.03]">
                {#each f.items as it}
                  <li>
                    <button onclick={() => openFolder(f.fid)} class="block w-full py-2.5 pr-4 pl-14 text-left active:bg-black/5 dark:active:bg-white/10">
                      <span class="line-clamp-2 text-[15px] leading-snug">{it.title}</span>
                      {#if it.sub}<span class="block truncate text-[12.5px] text-black/45 dark:text-white/45">{it.sub}</span>{/if}
                    </button>
                  </li>
                {/each}
              </ul>
            {/if}
            {#if !last}<div class="ml-14 border-b border-black/[0.08] dark:border-white/10"></div>{/if}
          {/each}
        </div>
      {:else if !results.length}
        <p class="pt-16 text-center text-[15px] text-black/45 dark:text-white/45">{t('noResults')}</p>
      {:else}
        {#each groups as [g, items]}
          <p class="px-4 pt-4 pb-1.5 text-[13px] text-black/45 uppercase first:pt-0 dark:text-white/45">{g}</p>
          <div class="overflow-hidden rounded-xl bg-white dark:bg-[#1c1c1e]">
            {#each items as { hit }, j}{@render iosRow(hit, j === items.length - 1)}{/each}
          </div>
        {/each}
      {/if}
    </div>
  </div>
{:else if open}
  <button
    aria-label={t('close')}
    tabindex="-1"
    onclick={() => (open = false)}
    transition:fade={{ duration: 120 }}
    class="fixed inset-0 z-[1500] cursor-default bg-black/10 dark:bg-black/30"
  ></button>
  <div
    role="dialog"
    aria-modal="true"
    aria-label={t('search')}
    transition:scale={{ start: 0.97, duration: 140 }}
    class="glass-menu fixed top-[25dvh] left-1/2 z-[1501] w-[min(640px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-[22px]"
  >
    <div class="flex items-center gap-3 px-5 py-3.5">
      <svg viewBox="0 0 24 24" class="size-[22px] shrink-0 opacity-50" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" />
      </svg>
      <input
        bind:this={input}
        bind:value={q}
        {onkeydown}
        type="search"
        role="combobox"
        aria-expanded={results.length > 0}
        aria-controls="spotlight-list"
        aria-activedescendant={results.length ? `spot-${sel}` : undefined}
        autocomplete="off"
        spellcheck="false"
        placeholder={t('searchPh')}
        class="min-w-0 flex-1 bg-transparent text-[22px] font-medium outline-none placeholder:text-current/40 [&::-webkit-search-cancel-button]:hidden"
      />
      <kbd class="hidden rounded-md border border-current/15 px-1.5 py-0.5 font-sans text-[11px] opacity-50 sm:block">esc</kbd>
    </div>

    {#if q.trim()}
      <div id="spotlight-list" role="listbox" class="max-h-[min(420px,calc(70dvh-80px))] overflow-y-auto border-t border-black/[0.07] p-2 dark:border-white/10">
        {#if !results.length}
          <p class="px-3 py-6 text-center text-sm opacity-50">{t('noResults')}</p>
        {/if}
        {#each groups as [g, items]}
          <p class="px-3 pt-2 pb-1 text-[11px] font-semibold opacity-45">{g}</p>
          {#each items as { hit, i }}
            <div
              id="spot-{i}"
              role="option"
              tabindex="-1"
              aria-selected={i === sel}
              onclick={() => pick(hit)}
              onkeydown={() => {}}
              onmousemove={() => (sel = i)}
              class="flex items-center gap-3 rounded-xl px-3 py-2 {i === sel ? 'bg-[#0a64d8] text-white' : ''}"
            >
              <FolderIcon class="h-6 w-7 shrink-0" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-[14px] font-medium">
                  {#each mark(hit.title) as part}{#if part.hit}<b class="font-bold">{part.s}</b>{:else}{part.s}{/if}{/each}
                </p>
                {#if hit.sub}<p class="truncate text-[12px] {i === sel ? 'text-white/75' : 'opacity-55'}">{hit.sub}</p>{/if}
              </div>
            </div>
          {/each}
        {/each}
      </div>
    {/if}
  </div>
{/if}
