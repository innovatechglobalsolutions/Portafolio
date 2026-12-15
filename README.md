# Portafolio Innovatech Global Solutions

Sitio promocional con Three.js + parallax. **Solo estructura**: los textos son `TODO`.

## Correr
```
npm install
npm run dev
```

## Estructura
```
index.html              navbar + canvas 3D + <main>
src/main.js             arranca todo
src/scene/scene.js      escena Three.js: partículas que se transforman con el scroll
src/scene/shapes.js     formas (esfera, cubo, anillo, ola) — agrega la de tu logo
src/effects/parallax.js parallax por capas (atributo data-depth)
src/sections/index.js   secciones del sitio
src/styles/main.css     estilos y variables de color
public/assets/          imágenes, logo, videos
```

## El efecto "diferente"
Una sola nube de 4000 partículas cambia de forma en cada sección mientras haces
scroll y reacciona al mouse. Encima, los títulos flotan en capas parallax.
Idea siguiente: que la última forma sea tu logo (cargar un SVG/modelo y muestrear puntos).

## Qué ponen las empresas profesionales
| Sección | Contenido |
|---|---|
| Hero | Frase de valor clara + botón de contacto (CTA) |
| Servicios | 3-6 servicios, cada uno con beneficio, no solo nombre |
| Proyectos | Casos de éxito: problema → solución → resultado con números |
| Nosotros | Misión, equipo con fotos, años/cifras |
| Testimonios | Citas reales y logos de clientes (genera confianza) |
| Contacto | Formulario, WhatsApp, email, redes |

Extras recomendados: SEO (title/description/Open Graph), Google Analytics,
botón flotante de WhatsApp, versión móvil cuidada, carga rápida.

## Pendiente
- [ ] Textos e imágenes reales
- [ ] Forma del logo en partículas
- [ ] Formulario de contacto funcional
- [ ] Desactivar 3D / reducir partículas en móviles y con `prefers-reduced-motion`
