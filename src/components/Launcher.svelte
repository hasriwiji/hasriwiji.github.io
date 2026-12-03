<script lang="ts">
  import { siGithub, siGooglescholar, siOrcid, siResearchgate, siScopus, siWhatsapp, siYoutube } from 'simple-icons';
  import { links } from '../data/profile';

  // bg = warna ubin, fg = warna logo. Logo dari Simple Icons (CC0);
  // LinkedIn, Outlook dan SINTA tidak ada di sana, jadi digambar sendiri.
  type Look = { bg: string; fg: string; path?: string; text?: string };
  const looks: Record<string, Look> = {
    outlook: { bg: 'linear-gradient(160deg,#28a8ea,#0a5fc4)', fg: '#fff' },
    scholar: { bg: '#fff', fg: '#4285f4', path: siGooglescholar.path },
    scopus: { bg: '#fff', fg: '#e9711c', path: siScopus.path },
    sinta: { bg: 'linear-gradient(160deg,#3d6fe0,#1a3f9e)', fg: '#fff', text: 'sinta' },
    orcid: { bg: '#fff', fg: '#a6ce39', path: siOrcid.path },
    researchgate: { bg: '#00ccbb', fg: '#fff', path: siResearchgate.path },
    linkedin: { bg: '#0a66c2', fg: '#fff', text: 'in' },
    github: { bg: '#181717', fg: '#fff', path: siGithub.path },
    youtube: { bg: '#fff', fg: '#ff0000', path: siYoutube.path },
    whatsapp: { bg: 'linear-gradient(160deg,#5ef17a,#1fb84c)', fg: '#fff', path: siWhatsapp.path },
  };
</script>

{#snippet tile(icon: string)}
  {@const l = looks[icon]}
  <span
    class="relative grid size-11 place-items-center overflow-hidden rounded-[11px] shadow-[0_1px_3px_rgb(0_0_0/0.12),inset_0_0_0_0.5px_rgb(0_0_0/0.08)] transition group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_14px_rgb(0_0_0/0.18)]"
    style="background:{l.bg}"
    aria-hidden="true"
  >
    {#if icon === 'outlook'}
      <svg viewBox="0 0 24 24" class="size-7">
        <path d="M9 7h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9z" fill="#fff" opacity=".35" />
        <path d="M9 8.5l6.5 4.5L22 8.5" fill="none" stroke="#fff" stroke-width="1.3" />
        <rect x="2" y="5" width="11" height="14" rx="2" fill="#0a4fa8" />
        <ellipse cx="7.5" cy="12" rx="2.6" ry="3.3" fill="none" stroke="#fff" stroke-width="1.8" />
      </svg>
    {:else if l.path}
      <svg viewBox="0 0 24 24" class="size-6" fill={l.fg}><path d={l.path} /></svg>
    {:else}
      <span class="font-bold tracking-tight {l.text === 'in' ? 'text-[22px]' : 'text-[12px]'}" style="color:{l.fg}">{l.text}</span>
    {/if}
  </span>
{/snippet}

<nav aria-label="Profil dan kontak" class="glass rounded-[22px] p-3.5">
  <ul class="grid grid-cols-5 gap-2.5">
    {#each links as l}
      <li class="group relative">
        {#if l.href}
          <a
            href={l.href}
            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener"
            aria-label={l.label}
            title={l.label}
            class="block rounded-[11px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]"
          >
            {@render tile(l.icon)}
          </a>
        {:else}
          <span title="{l.label} (link belum diisi)" class="block cursor-default">{@render tile(l.icon)}</span>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
