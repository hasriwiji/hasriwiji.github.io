<script lang="ts">
  // Ubin ikon bergaya aplikasi: warna solid, glyph putih terisi, kilau halus di atas.
  let { path, bg, class: cls = '' }: { path: string; bg: string; class?: string } = $props();
</script>

<span
  class="relative grid aspect-square place-items-center overflow-hidden rounded-[23%] shadow-[0_1px_3px_rgb(0_0_0/0.15)] {cls}"
  style="background:{bg}"
  aria-hidden="true"
>
  <svg viewBox="0 0 24 24" fill="#fff" class="relative size-[56%]"><path d={path} /></svg>
  <span class="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 to-transparent shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]"></span>
</span>
