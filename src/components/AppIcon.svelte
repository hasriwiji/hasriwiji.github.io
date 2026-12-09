<script lang="ts">
  // Ikon aplikasi HP bergaya paket ikon "pink aesthetic" (Pinterest/Gridfiti: Pastel Pink, Blush Pink):
  // kotak pink pucat dengan simbol garis rose. Mode gelap: kotak plum, simbol garis pink muda.
  let { id, class: cls = 'size-[60px]' }: { id: string; class?: string } = $props();
</script>

<span
  class="app-icon relative block shrink-0 overflow-hidden rounded-[26%] bg-[linear-gradient(180deg,#fdeef2,#f7d9e2)] text-[#c4607f] shadow-[inset_0_1px_0_#fff,0_3px_8px_-3px_rgb(120_40_70/0.3)] dark:bg-[linear-gradient(180deg,rgb(120_50_80/0.85),rgb(80_28_52/0.85))] dark:text-[#f7c6d6] dark:shadow-[inset_0_1px_0.5px_rgb(255_255_255/0.2),0_4px_10px_-4px_rgb(0_0_0/0.5)] {cls}"
>
  <svg viewBox="0 0 24 24" class="absolute inset-[24%]" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    {#if id === 'tentang'}
      <circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c.8-4 3.8-6.5 7.5-6.5s6.7 2.5 7.5 6.5" />
    {:else if id === 'riset'}
      <path d="M9.5 3h5M10 3v6.5L4.8 18.3A1.8 1.8 0 0 0 6.4 21h11.2a1.8 1.8 0 0 0 1.6-2.7L14 9.5V3" /><path d="M7 15h10" />
    {:else if id === 'publikasi'}
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" />
    {:else if id === 'pengajaran'}
      <path d="M12 4 2 9l10 5 10-5z" /><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6" />
    {:else if id === 'software'}
      <rect x="3" y="4" width="18" height="16" rx="3" /><path d="m7.5 10 2.5 2-2.5 2M12.5 15h4" />
    {:else if id === 'pengalaman'}
      <rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" />
    {:else if id === 'kegiatan'}
      <path d="M3 10.5v3a1.5 1.5 0 0 0 1.5 1.5H7l9 5V4L7 9H4.5A1.5 1.5 0 0 0 3 10.5z" /><path d="M7 15l1.5 5M19.5 9.5a3.5 3.5 0 0 1 0 5" />
    {:else if id === 'pengaturan'}
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    {:else}
      <rect x="4" y="5" width="16" height="14" rx="3" />
    {/if}
  </svg>
</span>
