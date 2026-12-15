import * as THREE from 'three';
import { shapes } from './shapes.js';

// Efecto distintivo: una nube de partículas que se transforma en una forma
// distinta por cada sección (esfera -> cubo -> anillo -> ola) al hacer scroll.
export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 6;

  const COUNT = 4000;
  const targets = shapes.map((fn) => fn(COUNT));
  const geo = new THREE.BufferGeometry();
  const pos = Float32Array.from(targets[0]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.03, color: 0x6ee7ff }));
  scene.add(points);

  const mouse = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    mouse.x = e.clientX / innerWidth - 0.5;
    mouse.y = e.clientY / innerHeight - 0.5;
  });

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  renderer.setAnimationLoop((t) => {
    // Progreso de scroll 0..1 -> índice de forma
    const max = document.body.scrollHeight - innerHeight || 1;
    const p = (scrollY / max) * (targets.length - 1);
    const a = targets[Math.floor(p)];
    const b = targets[Math.min(Math.floor(p) + 1, targets.length - 1)];
    const k = p % 1;
    for (let i = 0; i < pos.length; i++) {
      const goal = a[i] + (b[i] - a[i]) * k;
      pos[i] += (goal - pos[i]) * 0.08; // suavizado
    }
    geo.attributes.position.needsUpdate = true;
    points.rotation.y = t * 0.0001 + mouse.x * 0.5;
    points.rotation.x = mouse.y * 0.3;
    renderer.render(scene, camera);
  });
}
