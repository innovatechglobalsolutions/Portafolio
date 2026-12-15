// Cada función devuelve COUNT*3 coordenadas. Añade formas aquí (TODO: logo de la empresa).
const R = Math.random;
export const shapes = [
  (n) => Array.from({ length: n }, () => {           // esfera
    const u = R() * Math.PI * 2, v = Math.acos(2 * R() - 1);
    return [2 * Math.sin(v) * Math.cos(u), 2 * Math.sin(v) * Math.sin(u), 2 * Math.cos(v)];
  }).flat(),
  (n) => Array.from({ length: n }, () => [R() * 3 - 1.5, R() * 3 - 1.5, R() * 3 - 1.5]).flat(), // cubo
  (n) => Array.from({ length: n }, () => {           // anillo
    const a = R() * Math.PI * 2, r = 2 + (R() - 0.5) * 0.4;
    return [Math.cos(a) * r, (R() - 0.5) * 0.3, Math.sin(a) * r];
  }).flat(),
  (n) => Array.from({ length: n }, () => {           // ola
    const x = R() * 8 - 4, z = R() * 4 - 2;
    return [x, Math.sin(x * 1.5) * 0.5 - 1, z];
  }).flat(),
];
