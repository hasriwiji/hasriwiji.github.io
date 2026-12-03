// Svelte action: widget bisa digeser dengan mouse/jari di layar desktop (>= 1280px),
// seperti widget di elenagonci.com. Tombol dan link di dalam widget tetap bisa diklik.
let top = 1;

export function draggable(node: HTMLElement) {
  let start: { x: number; y: number; dx: number; dy: number } | null = null;
  let dx = 0;
  let dy = 0;
  let moved = false;

  const enabled = () => matchMedia('(min-width: 1280px)').matches;

  function down(e: PointerEvent) {
    if (!enabled() || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    start = { x: e.clientX, y: e.clientY, dx, dy };
    moved = false;
    node.setPointerCapture(e.pointerId);
    node.style.zIndex = String(++top);
    node.style.cursor = 'grabbing';
  }

  function move(e: PointerEvent) {
    if (!start) return;
    const nx = start.dx + e.clientX - start.x;
    const ny = start.dy + e.clientY - start.y;
    if (!moved && Math.hypot(nx - start.dx, ny - start.dy) < 3) return;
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
    start = null;
    node.style.cursor = '';
  }

  // Layar mengecil di bawah desktop: kembalikan ke posisi semula
  function reset() {
    if (enabled()) return;
    dx = dy = 0;
    node.style.translate = '';
  }

  node.addEventListener('pointerdown', down);
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', up);
  node.addEventListener('pointercancel', up);
  window.addEventListener('resize', reset);
  return {
    destroy() {
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
      window.removeEventListener('resize', reset);
    },
  };
}
