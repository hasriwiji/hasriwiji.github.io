<script lang="ts">
  import { t } from '../lib/settings.svelte';
  import {
    siGithub,
    siGooglescholar,
    siOrcid,
    siResearchgate,
    siScopus,
    siWhatsapp,
    siYoutube,
  } from 'simple-icons';
  import { links } from '../data/profile';
  
  // Semua ubin seragam: warna merek penuh + logo resmi monokrom putih.
  // Logo dari Simple Icons (CC0); amplop email dari Material Design Icons (Apache 2.0).
  // Di public/icons: LinkedIn (resmi) dan SINTA (wayang dari brand_sinta.png situs resmi, dijadikan putih).
  type Look = { bg: string; path?: string; src?: string; text?: string; scale?: number; imgScale?: number };

  const looks: Record<string, Look> = {
    email: { bg: 'linear-gradient(160deg,#4cb8ff,#0a6fe6)', path: 'm20 8l-8 5l-8-5V6l8 5l8-5m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2', scale: 0.58 },
    scholar: { bg: '#4285f4', path: siGooglescholar.path },
    scopus: { bg: '#e9711c', path: siScopus.path, scale: 0.62 },
    sinta: { bg: 'rgb(17 89 110)', src: '/icons/sinta.png' },
    orcid: { bg: '#a6ce39', path: siOrcid.path },
    researchgate: { bg: '#00ccbb', path: siResearchgate.path },
    linkedin: { bg: '#0a66c2', src: '/icons/linkedin.svg' },
    github: { bg: '#181717', path: siGithub.path },
    youtube: { bg: '#ff0000', path: siYoutube.path },
    whatsapp: { bg: '#25d366', path: siWhatsapp.path },
  };
</script>

{#snippet tile(icon: string)}
  {@const l = looks[icon]}
  <span
    class="relative grid size-[38px] place-items-center overflow-hidden rounded-[9px] shadow-[0_1px_3px_rgb(0_0_0/0.15)] transition group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_14px_rgb(0_0_0/0.2)]"
    style="background:{l.bg}"
    aria-hidden="true"
  >
    {#if l.src}
      <img src={l.src} alt="" width="38" height="38" class={l.imgScale ? 'object-contain' : 'size-full'} style={l.imgScale ? `width:${l.imgScale * 100}%;height:${l.imgScale * 100}%` : ''} />
    {:else if l.path}
      <svg viewBox="0 0 24 24" fill="#fff" style="width:{(l.scale ?? 0.55) * 100}%;height:{(l.scale ?? 0.55) * 100}%">
        <path d={l.path} />
      </svg>
    {:else}
      <span class="text-[10.5px] font-extrabold tracking-wide text-white">{l.text}</span>
    {/if}
    <!-- kilau halus agar senada dengan ikon dock -->
    <span class="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 to-transparent shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]"></span>
  </span>
{/snippet}

<nav aria-label={t('links')} class="glass rounded-2xl p-3">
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
            class="block rounded-[9px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007aff]"
          >
            {@render tile(l.icon)}
          </a>
        {:else}
          <span title="{l.label} ({t('noLink')})" class="block cursor-default">{@render tile(l.icon)}</span>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
