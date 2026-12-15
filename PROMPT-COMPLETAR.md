# Instrucciones para completar el portafolio (para otra IA)

> Copia este archivo completo como prompt. Ya existe la estructura base del proyecto;
> tu trabajo es **completarlo**, no rehacerlo desde cero.

## Contexto
- Empresa: **Innovatech Global Solutions** (desarrollo de software y soluciones tecnológicas).
- Objetivo del sitio: promocionar la empresa y conseguir clientes (que escriban o agenden reunión).
- Idioma del sitio: español.
- Stack: **Vite + JavaScript vanilla + Three.js** (no migrar a React/Next salvo que se pida).
- Correr: `npm install` y `npm run dev`.

## Estructura actual (respetarla)
```
index.html               navbar + <canvas id="bg"> + <main id="app">
src/main.js              arranca secciones, escena 3D y parallax
src/scene/scene.js       nube de 4000 partículas que se transforma con el scroll + reacciona al mouse
src/scene/shapes.js      formas: esfera, cubo, anillo, ola (cada función devuelve COUNT*3 coords)
src/effects/parallax.js  parallax por capas: elementos con data-depth="0.x"
src/sections/index.js    secciones como strings HTML con TODO
src/styles/main.css      variables CSS (--bg, --fg, --accent, --muted)
public/assets/           imágenes y logo
```

## Concepto visual (lo que lo hace diferente)
Una sola nube de partículas que **cambia de forma en cada sección** mientras se hace scroll,
con los títulos flotando en capas parallax por encima. Estética: oscura, tecnológica, limpia,
acento cian (#6ee7ff). Nada de plantillas genéricas de "agencia".

## Tareas

### 1. Contenido de secciones (`src/sections/`)
Separar cada sección en su propio archivo (`hero.js`, `servicios.js`, etc.) y completar:
- **Hero**: frase de valor corta y potente, subtítulo de una línea, 2 botones (Contactar / Ver proyectos).
- **Servicios**: 4–6 tarjetas (ej.: software a medida, apps web, apps móviles, SaaS, automatización/IA, consultoría). Cada una con ícono SVG, título y beneficio en 1–2 líneas.
- **Proyectos**: 3–6 casos. Formato: problema → solución → resultado (con número si es posible). Incluir el SaaS de gestión de clínicas médicas como caso destacado. Imagen/captura por proyecto (placeholder en `public/assets/`).
- **Proceso** (nueva sección): 4 pasos (Descubrimiento → Diseño → Desarrollo → Soporte).
- **Nosotros**: misión, valores, cifras animadas (contadores al entrar en pantalla).
- **Testimonios**: carrusel simple. Dejar textos de ejemplo marcados claramente como `EJEMPLO` para reemplazar por reales (no inventar clientes reales).
- **Contacto**: formulario (nombre, email, mensaje) + botón WhatsApp + email + redes.
- **Footer**: logo, enlaces, redes, año automático.

### 2. Efectos 3D (`src/scene/`)
- Agregar una forma final con el **logo** de la empresa: cargar un SVG o PNG de `public/assets/logo.*`, muestrear puntos y usarlos como forma en `shapes.js`.
- Asociar cada forma a una sección (usar IntersectionObserver o la posición de cada sección en vez del % de scroll global).
- Colores de partículas que cambien suavemente por sección.
- Shader simple (opcional) para que las partículas brillen/parpadeen.
- **Rendimiento**: en móvil bajar a ~1500 partículas; respetar `prefers-reduced-motion` (mostrar forma estática); pausar el render si la pestaña no está visible.

### 3. Parallax e interacción
- Usar `data-depth` en títulos, imágenes de proyectos y elementos decorativos.
- Animaciones de entrada (fade/slide) con IntersectionObserver, sin librerías pesadas.
- Cursor personalizado sutil (opcional, desactivado en táctil).

### 4. Navegación
- Navbar con scroll suave, sección activa resaltada y menú hamburguesa en móvil.

### 5. Formulario de contacto
- Enviar con un servicio sin backend (Formspree, EmailJS o similar) usando variables de `.env` (`VITE_...`). Nunca poner claves en el código.
- Validación, estado de "enviando", mensaje de éxito/error.

### 6. SEO y extras
- `<title>`, meta description, Open Graph y Twitter card, favicon.
- `robots.txt` y `sitemap.xml` en `public/`.
- Botón flotante de WhatsApp.
- Accesibilidad: contraste, `alt` en imágenes, foco visible, navegación con teclado.

### 7. Responsive
- Probar en 375px, 768px y escritorio. Sin scroll horizontal.

## Reglas
- Mantener el código simple y comentado en español.
- No agregar frameworks ni dependencias pesadas sin necesidad (GSAP es aceptable si se justifica).
- No inventar datos reales (clientes, cifras, teléfonos): usar placeholders marcados `TODO`.
- Commits pequeños y descriptivos en español.

## Datos que el dueño debe proveer (dejar como TODO)
- [ ] Logo (SVG preferido)
- [ ] Frase de valor / eslogan
- [ ] Lista de servicios reales
- [ ] Proyectos con capturas y resultados
- [ ] Testimonios reales y logos de clientes (con permiso)
- [ ] Teléfono/WhatsApp, email, redes sociales
- [ ] Dominio y hosting (Vercel/Netlify recomendados para deploy gratis)

## Criterio de terminado
`npm run build` sin errores, sitio fluido (60fps en escritorio), funciona bien en móvil,
todas las secciones completas o con TODO claros, y el formulario envía.
