<script lang="ts">
  import { tick } from 'svelte';
  import { fade, scale } from 'svelte/transition';
  import { folders } from '../data/profile';
  import { t, tr } from '../lib/settings.svelte';
  import MacIcon from './MacIcon.svelte';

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

  $effect(() => {
    if (open) {
      q = '';
      sel = 0;
      tick().then(() => input?.focus());
    }
  });

  $effect(() => {
    results;
    sel = 0;
  });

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

{#if open}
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
    class="glass-menu fixed top-[25dvh] left-1/2 z-[1501] w-[min(640px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-[22px] max-md:top-14"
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
              <MacIcon name={hit.fid} class="w-7 shrink-0" />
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
