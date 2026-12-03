<script lang="ts">
  // Ikon software: paket R berupa hex sticker (gaya khas paket R),
  // aplikasi berupa ikon squircle gaya macOS.
  let { kind, name, class: cls = '' }: { kind: 'hex' | 'chart'; name: string; class?: string } = $props();

  const uid = $props.id();
  const id = (s: string) => `${uid}-${s}`;
  const url = (s: string) => `url(#${uid}-${s})`;
</script>

{#if kind === 'hex'}
  <svg viewBox="0 0 100 100" class="block {cls}" aria-hidden="true">
    <defs>
      <linearGradient id={id('h')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1aa39a" /><stop offset="1" stop-color="#0b5e59" />
      </linearGradient>
      <filter id={id('s')} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dy="1.5" stdDeviation="1.5" flood-opacity=".25" />
      </filter>
    </defs>
    <g filter={url('s')}>
      <path d="M50 3l40.7 23.5v47L50 97 9.3 73.5v-47z" fill="#fff" />
      <path d="M50 8.5l36 20.8v41.4L50 91.5 14 70.7V29.3z" fill={url('h')} />
    </g>
    <!-- kalender kecil -->
    <rect x="31" y="27" width="38" height="34" rx="5" fill="#fff" />
    <path d="M31 32a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v4H31z" fill="#ff453a" />
    <rect x="38" y="23.5" width="3.2" height="7" rx="1.6" fill="#0b5e59" />
    <rect x="58.8" y="23.5" width="3.2" height="7" rx="1.6" fill="#0b5e59" />
    <text x="50" y="55" text-anchor="middle" font-size="16" font-weight="800" fill="#1c1c1e" font-family="inherit">ID</text>
    <text x="50" y="76" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="inherit">{name}</text>
  </svg>
{:else}
  <svg viewBox="0 0 100 100" class="block rounded-[23%] shadow-[0_2px_6px_rgb(0_0_0/0.2)] {cls}" aria-hidden="true">
    <defs>
      <linearGradient id={id('b')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b3a67" /><stop offset="1" stop-color="#0d1430" />
      </linearGradient>
      <linearGradient id={id('a')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5ac8fa" stop-opacity=".55" /><stop offset="1" stop-color="#5ac8fa" stop-opacity="0" />
      </linearGradient>
      <radialGradient id={id('g')} cx=".3" cy="0" r=".8">
        <stop offset="0" stop-color="#fff" stop-opacity=".22" /><stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="100" height="100" fill={url('b')} />
    {#each [36, 52, 68] as y}
      <line x1="16" x2="84" y1={y} y2={y} stroke="#fff" stroke-opacity=".08" />
    {/each}
    <path d="M16 70L30 58l12 6 14-18 12 8 16-22V84H16z" fill={url('a')} />
    <path d="M16 70L30 58l12 6 14-18 12 8 16-22" fill="none" stroke="#5ac8fa" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M68 54l16-22" fill="none" stroke="#ffd60a" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="1 5" />
    <circle cx="84" cy="32" r="4" fill="#ffd60a" />
    <circle cx="56" cy="46" r="3" fill="#fff" />
    <rect width="100" height="100" fill={url('g')} />
  </svg>
{/if}
