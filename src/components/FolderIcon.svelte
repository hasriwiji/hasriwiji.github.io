<script lang="ts">
  // Ikon folder biru gaya macOS; id gradien unik per instance agar tetap tampil
  // walau ada salinan lain yang tersembunyi (display:none) di halaman
  let { class: cls = 'h-12 w-[60px]' }: { class?: string } = $props();
  const uid = $props.id();
</script>

<svg viewBox="0 0 64 52" class={cls} aria-hidden="true">
  <defs>
    <linearGradient id="{uid}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a9df2" /><stop offset="1" stop-color="#1b7fe0" /></linearGradient>
    <linearGradient id="{uid}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86cdfd" /><stop offset="1" stop-color="#4fb0f6" /></linearGradient>
  </defs>
  <path d="M3 8.5A3.5 3.5 0 0 1 6.5 5h15.2a3 3 0 0 1 2.1.9L27 9h30.5A3.5 3.5 0 0 1 61 12.5V18H3z" fill="url(#{uid}b)" />
  <rect x="3" y="13" width="58" height="35" rx="4.5" fill="url(#{uid}f)" />
  <rect x="3" y="13" width="58" height="1.5" rx="0.75" fill="#c4e6ff" />
</svg>
