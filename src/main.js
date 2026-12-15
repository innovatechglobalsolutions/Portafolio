import './styles/main.css';
import { createScene } from './scene/scene.js';
import { initParallax } from './effects/parallax.js';
import { sections } from './sections/index.js';
import { initI18n } from './i18n.js';

document.querySelector('#app').innerHTML=sections.join('');
document.querySelector('[data-year]').textContent=new Date().getFullYear();
initI18n();createScene(document.querySelector('#bg'));initParallax();

const nav=document.querySelector('.nav'),menu=document.querySelector('.menu-toggle'),links=[...document.querySelectorAll('.nav__links a')];
menu.addEventListener('click',()=>{const open=nav.classList.toggle('nav--open');menu.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open)});
links.forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('nav--open');menu.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));
document.addEventListener('active-section',e=>links.forEach(link=>link.classList.toggle('active',link.hash===`#${e.detail}`)));

const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

let slide=0;const slides=[...document.querySelectorAll('.testimonial__slide')],track=document.querySelector('.testimonial__track'),status=document.querySelector('.carousel-status');
function showSlide(next){slide=(next+slides.length)%slides.length;track.style.transform=`translateX(-${slide*100}%)`;slides.forEach((el,i)=>el.setAttribute('aria-hidden',String(i!==slide)));status.textContent=`${slide+1} / ${slides.length}`}
document.querySelectorAll('[data-carousel]').forEach(button=>button.addEventListener('click',()=>showSlide(slide+(button.dataset.carousel==='next'?1:-1))));

const form=document.querySelector('.contact-form');form.addEventListener('submit',async e=>{e.preventDefault();const button=form.querySelector('button'),status=form.querySelector('.form-status');if(!form.checkValidity()){form.reportValidity();status.textContent='Revisa los campos indicados.';return}const endpoint=import.meta.env.VITE_FORMSPREE_ENDPOINT;if(!endpoint){status.textContent='Formulario en configuración. Escríbenos por email o WhatsApp (TODO).';return}button.disabled=true;button.firstChild.textContent='Enviando… ';status.textContent='';try{const response=await fetch(endpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!response.ok)throw new Error('send');form.reset();status.textContent='¡Gracias! Recibimos tu mensaje y te responderemos pronto.'}catch{status.textContent='No pudimos enviar el mensaje. Intenta nuevamente.'}finally{button.disabled=false;button.firstChild.textContent='Enviar mensaje '}});
