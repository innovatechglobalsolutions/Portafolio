import './styles/main.css';
import { createScene } from './scene/scene.js';
import { initParallax } from './effects/parallax.js';
import { sections } from './sections/index.js';

document.querySelector('#app').innerHTML = sections.join('');
createScene(document.querySelector('#bg')); // fondo 3D
initParallax();                             // capas con data-depth
