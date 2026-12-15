// Esqueleto de secciones. Reemplaza los TODO con contenido real.
const sec = (id, title, body) =>
  `<section id="${id}"><h2 data-depth="0.15">${title}</h2>${body}</section>`;

export const sections = [
  `<section id="hero">
     <h1 data-depth="0.3">TODO: Frase de impacto</h1>
     <p data-depth="0.1">TODO: qué hacemos en una línea</p>
     <a class="btn" href="#contacto">Hablemos</a>
   </section>`,
  sec('servicios', 'Servicios', '<div class="grid">TODO: 3-6 tarjetas de servicio</div>'),
  sec('proyectos', 'Proyectos', '<div class="grid">TODO: casos de éxito (problema → solución → resultado)</div>'),
  sec('nosotros', 'Nosotros', '<p>TODO: misión, equipo, cifras</p>'),
  sec('testimonios', 'Testimonios', '<p>TODO: citas de clientes reales + logos</p>'),
  sec('contacto', 'Contacto', '<p>TODO: formulario / WhatsApp / email</p>'),
];
