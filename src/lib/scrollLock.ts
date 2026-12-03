// Kunci gulir halaman yang dipakai bersama (jendela folder, lembar pencarian).
// Dihitung per pemakai supaya menutup satu lapisan tidak membuka kunci milik
// lapisan lain yang masih terbuka.
let holders = 0;

export function lockScroll(): () => void {
  if (holders++ === 0) document.body.style.overflow = 'hidden';
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--holders === 0) document.body.style.overflow = '';
  };
}
