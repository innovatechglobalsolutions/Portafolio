export function initParallax(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layers=[...document.querySelectorAll('[data-depth]')];let mx=0,my=0,raf=0;
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(!raf)raf=requestAnimationFrame(update)},{passive:true});
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(update)},{passive:true});
  function update(){for(const el of layers){const d=Number(el.dataset.depth);const rect=el.closest('section')?.getBoundingClientRect();const sy=rect?(rect.top+rect.height/2-innerHeight/2)*d*.12:0;el.style.transform=`translate3d(${mx*d*45}px,${my*d*35-sy}px,0)`}raf=0}update();
}
