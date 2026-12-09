// Svelte action: widget bisa digeser dengan mouse/jari di layar desktop (>= 1280px),
// seperti widget di elenagonci.com. Tombol dan link di dalam widget tetap bisa diklik.
// Opsi `button`: elemen itu sendiri tombol (ikon folder) - boleh digeser dari tombolnya,
// dan klik setelah digeser diabaikan supaya folder tidak ikut terbuka.
let top = 1;

export function draggable(node: HTMLElement, opts: { button?: boolean } = {}) {
  let start: { x: number; y: number; dx: number; dy: number } | null = null;
  let dx = 0;
  let dy = 0;
  let moved = false;

  const enabled = () => matchMedia('(min-width: 1280px)').matches;

  function down(e: PointerEvent) {
    if (!enabled() || e.button !== 0) return;
    if (!opts.button && (e.target as HTMLElement).closest('button, a')) return;
    start = { x: e.clientX, y: e.clientY, dx, dy };
    moved = false;
    node.style.zIndex = String(++top);
    // Gerak dan lepas didengar di window: pointer belum ditangkap, jadi bisa sudah keluar dari elemen
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  function move(e: PointerEvent) {
    if (!start) return;
    const nx = start.dx + e.clientX - start.x;
    const ny = start.dy + e.clientY - start.y;
    if (!moved && Math.hypot(nx - start.dx, ny - start.dy) < 3) return;
    if (!moved) {
      // Tangkap pointer baru setelah benar-benar digeser. Bila ditangkap sejak ditekan,
      // Chrome mengirim klik ke elemen penangkap (li), bukan ke tombol folder, jadi folder tidak terbuka
      node.setPointerCapture(e.pointerId);
      node.style.cursor = 'grabbing';
    }
    moved = true;
    // Jaga agar widget tidak keluar dari layar
    const r = node.getBoundingClientRect();
    const baseL = r.left - dx;
    const baseT = r.top - dy;
    dx = Math.min(window.innerWidth - baseL - 60, Math.max(-baseL - r.width + 60, nx));
    dy = Math.min(window.innerHeight - baseT - 60, Math.max(32 - baseT, ny));
    node.style.translate = `${dx}px ${dy}px`;
  }

  function up() {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    if (start && moved) {
      start = null;
      node.style.cursor = '';
      // Telan klik yang menyusul pointerup supaya folder tidak terbuka
      node.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => node.removeEventListener('click', swallow, { capture: true }), 0);
      return;
    }
    start = null;
    node.style.cursor = '';
  }

  function swallow(e: Event) {
    e.stopPropagation();
    e.preventDefault();
  }

  // Layar mengecil di bawah desktop: kembalikan ke posisi semula
  function reset() {
    if (enabled()) return;
    dx = dy = 0;
    node.style.translate = '';
  }

  node.addEventListener('pointerdown', down);
  window.addEventListener('resize', reset);
  return {
    destroy() {
      node.removeEventListener('pointerdown', down);
      up();
      window.removeEventListener('resize', reset);
    },
  };
}
