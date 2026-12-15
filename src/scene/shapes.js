const random=Math.random;
const sphere=n=>Array.from({length:n},()=>{const u=random()*Math.PI*2,v=Math.acos(2*random()-1);return[2*Math.sin(v)*Math.cos(u),2*Math.sin(v)*Math.sin(u),2*Math.cos(v)]}).flat();
const cube=n=>Array.from({length:n},()=>[random()*3-1.5,random()*3-1.5,random()*3-1.5]).flat();
const torus=n=>Array.from({length:n},()=>{const a=random()*Math.PI*2,b=random()*Math.PI*2,r=.35;return[(2+r*Math.cos(b))*Math.cos(a),r*Math.sin(b),(2+r*Math.cos(b))*Math.sin(a)]}).flat();
const wave=n=>Array.from({length:n},()=>{const x=random()*7-3.5,z=random()*3-1.5;return[x,Math.sin(x*1.4+z)*.55,z]}).flat();
const helix=n=>Array.from({length:n},(_,i)=>{const a=(i/n)*Math.PI*8+(random()-.5)*.25;return[Math.cos(a)*1.4,(i/n-.5)*4,Math.sin(a)*1.4]}).flat();
// Monograma provisional "I". Sustituir por muestreo del logo SVG real cuando se entregue.
const logo=n=>Array.from({length:n},()=>{const part=random(),x=part<.28?(random()-.5)*2.8:(random()-.5)*.35,y=part<.28?(part<.14?1.7:-1.7):(random()-.5)*3.4;return[x,y,(random()-.5)*.16]}).flat();
export const shapeFactories={sphere,cube,torus,wave,helix,logo};
