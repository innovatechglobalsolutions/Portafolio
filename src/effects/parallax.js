// Parallax por capas: cualquier elemento con data-depth="0.2" se mueve
// según scroll y mouse. Mayor depth = se mueve más.
export function initParallax() {
  const layers = [...document.querySelectorAll('[data-depth]')];
  let mx = 0, my = 0;
  addEventListener('pointermove', (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
  });
  (function loop() {
    for (const el of layers) {
      const d = parseFloat(el.dataset.depth);
      el.style.transform = `translate3d(${mx * d * 60}px, ${my * d * 60 - scrollY * d}px, 0)`;
    }
    requestAnimationFrame(loop);
  })();
}
