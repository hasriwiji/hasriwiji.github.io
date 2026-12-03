<script lang="ts">
  import { siResearchgate } from 'simple-icons';
  import { links } from '../data/profile';

  // Logo resmi ada di public/icons (sumber: situs merek & Wikimedia Commons).
  // fill = logo memenuhi ubin; pad = logo di tengah ubin putih.
  type Look =
    | { kind: 'img'; src: string; bg: string; fit: 'fill' | 'pad'; size?: string }
    | { kind: 'mask'; src: string; bg: string; fg: string }
    | { kind: 'path'; path: string; bg: string; fg: string }
    | { kind: 'text'; text: string; bg: string; fg: string };

  const looks: Record<string, Look> = {
    outlook: { kind: 'img', src: '/icons/outlook.svg', bg: '#fff', fit: 'pad', size: '68%' },
    scholar: { kind: 'img', src: '/icons/scholar.svg', bg: '#fff', fit: 'pad', size: '62%' },
    scopus: { kind: 'img', src: '/icons/scopus.svg', bg: '#fff', fit: 'pad', size: '84%' },
    sinta: { kind: 'text', text: 'SINTA', bg: 'linear-gradient(160deg,#2f6fe4,#163c96)', fg: '#fff' },
    orcid: { kind: 'img', src: '/icons/orcid.svg', bg: '#fff', fit: 'pad', size: '66%' },
    researchgate: { kind: 'path', path: siResearchgate.path, bg: '#00ccbb', fg: '#fff' },
    linkedin: { kind: 'img', src: '/icons/linkedin.svg', bg: '#0a66c2', fit: 'fill' },
    github: { kind: 'mask', src: '/icons/github.svg', bg: '#181717', fg: '#fff' },
    youtube: { kind: 'img', src: '/icons/youtube.svg', bg: '#fff', fit: 'pad', size: '70%' },
    whatsapp: { kind: 'img', src: '/icons/whatsapp.svg', bg: '#fff', fit: 'pad', size: '70%' },
  };
</script>

{#snippet tile(icon: string)}
  {@const l = looks[icon]}
  <span
    class="relative grid size-11 place-items-center overflow-hidden rounded-[11px] shadow-[0_1px_3px_rgb(0_0_0/0.12),inset_0_0_0_0.5px_rgb(0_0_0/0.08)] transition group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_14px_rgb(0_0_0/0.18)]"
    style="background:{l.bg}"
    aria-hidden="true"
  >
    {#if l.kind === 'img'}
      <img
        src={l.src}
        alt=""
        width="44"
        height="44"
        loading="lazy"
        class={l.fit === 'fill' ? 'size-full' : 'object-contain'}
        style={l.fit === 'pad' ? `width:${l.size};height:${l.size}` : ''}
      />
    {:else if l.kind === 'mask'}
      <span class="size-[62%]" style="background:{l.fg};mask:url({l.src}) center/contain no-repeat;-webkit-mask:url({l.src}) center/contain no-repeat"></span>
    {:else if l.kind === 'path'}
      <svg viewBox="0 0 24 24" class="size-6" fill={l.fg}><path d={l.path} /></svg>
    {:else}
      <span class="text-[10.5px] font-extrabold tracking-wide" style="color:{l.fg}">{l.text}</span>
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
