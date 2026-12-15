import * as THREE from 'three';

// Escultura cinética basada en una cinta de Möbius: presencia 3D sin estética de partículas.
function createMobiusGeometry(segments = 240, widthSegments = 18, radius = 1.75, band = .62) {
  const positions = [], uvs = [], indices = [];
  for (let i = 0; i <= segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    for (let j = 0; j <= widthSegments; j++) {
      const v = (j / widthSegments - .5) * band;
      positions.push((radius + v * Math.cos(u / 2)) * Math.cos(u), (radius + v * Math.cos(u / 2)) * Math.sin(u), v * Math.sin(u / 2));
      uvs.push(i / segments, j / widthSegments);
    }
  }
  const row = widthSegments + 1;
  for (let i = 0; i < segments; i++) for (let j = 0; j < widthSegments; j++) {
    const a = i * row + j, b = a + row;
    indices.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  return geometry;
}

export function createScene(canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: innerWidth > 700, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 100); camera.position.z = 8.5;
  const sculpture = new THREE.Group();
  const geometry = createMobiusGeometry(innerWidth < 700 ? 150 : 260, innerWidth < 700 ? 10 : 20);
  const body = new THREE.Mesh(geometry, new THREE.MeshPhysicalMaterial({ color: 0x15212b, metalness: .82, roughness: .24, clearcoat: .9, clearcoatRoughness: .2, side: THREE.DoubleSide }));
  body.rotation.x = -.48; sculpture.add(body);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 16), new THREE.LineBasicMaterial({ color: 0x91a4b3, transparent: true, opacity: .28 }));
  edges.rotation.copy(body.rotation); sculpture.add(edges);
  [2.45, 2.72].forEach((radius, index) => {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(radius, index ? .006 : .012, 5, 160, Math.PI * (1.12 + index * .22)), new THREE.MeshBasicMaterial({ color: index ? 0x56616b : 0xa9b6bf, transparent: true, opacity: index ? .16 : .38 }));
    arc.rotation.set(1.05 + index * .28, .2, -.45 + index * .7); sculpture.add(arc);
  });
  scene.add(sculpture);
  scene.add(new THREE.HemisphereLight(0xd7d9d6, 0x08090b, 1.35));
  const key = new THREE.DirectionalLight(0xf6f1e8, 3.8); key.position.set(4, 3, 6); scene.add(key);
  const accent = new THREE.PointLight(0x8296a5, 16, 10); accent.position.set(-2.8, -1.2, 3); scene.add(accent);
  const pointer = { x: 0, y: 0 }; let sectionIndex = 0, visible = !document.hidden;
  addEventListener('pointermove', event => { pointer.x = event.clientX / innerWidth - .5; pointer.y = event.clientY / innerHeight - .5; }, { passive: true });
  const sections = [...document.querySelectorAll('main section')];
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionIndex = Math.max(0, sections.indexOf(entry.target));
    document.dispatchEvent(new CustomEvent('active-section', { detail: entry.target.id }));
  }), { rootMargin: '-44% 0px -44%', threshold: 0 });
  sections.forEach(section => observer.observe(section));
  function resize() {
    renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    sculpture.position.x = innerWidth < 850 ? 0 : 2.25; sculpture.position.y = innerWidth < 850 ? -.7 : 0;
    sculpture.scale.setScalar(innerWidth < 600 ? .68 : innerWidth < 850 ? .82 : 1);
  }
  addEventListener('resize', resize); resize();
  function render(time) {
    if (!reduced) {
      const targetY = time * .000055 + sectionIndex * .24 + pointer.x * .14;
      const targetX = -.08 + pointer.y * .1 + Math.sin(sectionIndex * .7) * .05;
      sculpture.rotation.y += (targetY - sculpture.rotation.y) * .025; sculpture.rotation.x += (targetX - sculpture.rotation.x) * .025;
      sculpture.rotation.z = Math.sin(time * .00018) * .035;
    }
    renderer.render(scene, camera);
  }
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; renderer.setAnimationLoop(visible ? render : null); });
  if (visible) renderer.setAnimationLoop(render);
}
