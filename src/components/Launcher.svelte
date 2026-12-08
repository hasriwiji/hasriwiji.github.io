<script lang="ts">
  import { t } from '../lib/settings.svelte';
  import { links } from '../data/profile';
  import SocialTile from './SocialTile.svelte';

  // HP dan tablet: tautan sosial media sebagai grid ikon berlabel, senada dengan grid folder.
  // Desktop memakai dock (lihat Dock.svelte).
  const short = (label: string) => label.replace(/^Google /, '');
</script>

<nav aria-label={t('links')} class="mx-auto w-full max-w-[400px]">
  <h2 class="mb-3 text-center text-[11px] font-semibold tracking-wide text-black/40 uppercase dark:text-white/45">{t('links')}</h2>
  <ul class="grid grid-cols-5 gap-x-1 gap-y-4">
    {#each links as l}
      <li>
        {#if l.href}
          <a
            href={l.href}
            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener"
            class="group flex flex-col items-center gap-1.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6336c]"
          >
            <SocialTile icon={l.icon} class="w-[min(52px,100%)] rounded-[23%] transition group-active:scale-95" />
            <span class="whitespace-nowrap text-[11px] font-medium tracking-tight text-[#1c1c1e] dark:text-[#f5f5f7]">{short(l.label)}</span>
          </a>
        {:else}
          <span title="{l.label} ({t('noLink')})" class="flex cursor-default flex-col items-center gap-1.5">
            <SocialTile icon={l.icon} class="w-[min(52px,100%)] rounded-[23%]" />
            <span class="whitespace-nowrap text-[11px] font-medium tracking-tight text-[#1c1c1e] dark:text-[#f5f5f7]">{short(l.label)}</span>
          </span>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
