<script lang="ts">
  import { glyphs } from './ui';

  let {
    glyph,
    text,
    from,
    to,
    class: cls = '',
  }: { glyph?: string; text?: string; from: string; to: string; class?: string } = $props();
</script>

<span
  class="relative grid aspect-square place-items-center overflow-hidden rounded-[23%] shadow-[0_4px_12px_rgb(0_0_0/0.25)] {cls}"
  style="background:linear-gradient(180deg,{from},{to})"
  aria-hidden="true"
>
  <!-- kilau kaca di tepi atas -->
  <span class="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgb(255_255_255/0.55),inset_0_-1px_0_rgb(0_0_0/0.15)]"></span>
  <span class="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent"></span>
  {#if glyph}
    <svg viewBox="0 0 24 24" class="relative size-[56%]" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d={glyphs[glyph]} />
    </svg>
  {:else}
    <span class="relative text-[0.95em] font-bold tracking-tight text-white">{text}</span>
  {/if}
</span>
