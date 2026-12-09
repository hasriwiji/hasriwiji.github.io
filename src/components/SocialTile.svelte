<script lang="ts">
  import {
    siGithub,
    siGooglescholar,
    siOrcid,
    siResearchgate,
    siScopus,
    siWhatsapp,
    siYoutube,
  } from 'simple-icons';
  
  // Semua ubin seragam: warna merek penuh + logo resmi monokrom putih.
  // Logo dari Simple Icons (CC0); amplop email digambar sendiri.
  // Di public/icons: LinkedIn (resmi) dan SINTA (wayang dari brand_sinta.png situs resmi, dijadikan putih).
  type Look = { bg: string; path?: string; src?: string; text?: string; scale?: number; imgScale?: number; svg?: (id: string) => string };

  // Amplop kaca ala macOS Tahoe (digambar sendiri): badan dan tutup bergradasi putih ke biru muda,
  // bayangan tipis, tepi terang. Id gradasi dibuat unik per ubin karena ubin di wadah tersembunyi
  // (dock di HP, panel di desktop) membuat gradasi dengan id sama gagal dirujuk
  const envelope = (id: string) =>
    `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d7e8fc"/></linearGradient>` +
    `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6f0fd"/></linearGradient>` +
    `<filter id="${id}s" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="0.5" stdDeviation="0.5" flood-color="#0b4fb3" flood-opacity="0.35"/></filter></defs>` +
    `<rect x="2.5" y="5" width="19" height="14" rx="2.4" fill="url(#${id}b)" filter="url(#${id}s)"/>` +
    `<path d="M3 18.2 10.3 12M21 18.2 13.7 12" stroke="#b9d3f5" stroke-width="0.7" fill="none"/>` +
    `<path d="M2.9 6.3c.3-.8 1-1.3 1.9-1.3h14.4c.9 0 1.6.5 1.9 1.3l-7.6 6.3a2.4 2.4 0 0 1-3 0Z" fill="url(#${id}f)" stroke="#c3d9f6" stroke-width=".35" filter="url(#${id}s)"/>` +
    `<rect x="2.5" y="5" width="19" height="14" rx="2.4" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width=".5"/>`;

  const looks: Record<string, Look> = {
    email: { bg: 'linear-gradient(180deg,#4fb8ff,#1a6ff0)', svg: envelope, scale: 0.8 },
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

  // Ubin ikon sosial media; dipakai di panel tautan (HP dan tablet) dan dock (desktop)
  let { icon, class: cls = 'size-[38px] rounded-[9px]' }: { icon: string; class?: string } = $props();
  const l = $derived(looks[icon]);
  const uid = $props.id();
</script>
<span
    class="relative grid aspect-square place-items-center {cls} overflow-hidden shadow-[0_1px_3px_rgb(0_0_0/0.15)] transition group-hover:-translate-y-0.5 group-hover:shadow-[0_6px_14px_rgb(0_0_0/0.2)]"
    style="background:{l.bg}"
    aria-hidden="true"
  >
    {#if l.src}
      <img src={l.src} alt="" width="38" height="38" class={l.imgScale ? 'object-contain' : 'size-full'} style={l.imgScale ? `width:${l.imgScale * 100}%;height:${l.imgScale * 100}%` : ''} />
    {:else if l.svg}
      <svg viewBox="0 0 24 24" style="width:{(l.scale ?? 0.55) * 100}%;height:{(l.scale ?? 0.55) * 100}%">{@html l.svg(uid)}</svg>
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
