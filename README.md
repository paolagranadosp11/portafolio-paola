# Sandra Granados | Portfolio Profesional

> DBA Senior & Cloud Architect | MBA en Business Intelligence y Big Data

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

---

## Descripcion

Portfolio profesional de Sandra Paola Granados Pachon, disenado para destacar
mas de 10 anios de experiencia en administracion de bases de datos y cloud computing.
Desarrollado con HTML5, CSS3 y JavaScript vanilla, siguiendo las especificaciones
tecnicas del proyecto academico con estandares de produccion profesional.

## Caracteristicas

- **7 secciones obligatorias:** Hero, Proyectos, Sobre Mi, Servicios, Testimonios, Contacto, Footer
- **Diseno responsive:** Adaptado para movil, tablet y escritorio
- **Animaciones fluidas:** Particles.js canvas, preloader, cursor personalizado
- **Carrusel de proyectos:** Videos con reproduccion automatica y pausa al hover
- **Slider de testimonios:** Autoplay con pausa al hover y barra de progreso
- **Acordeon de habilidades:** Panel expandible con barras de progreso animadas
- **Formulario de contacto:** Validacion en tiempo real + envio a Formspree
- **Optimizacion Lighthouse:** Cache, compresion, lazy loading, semantica HTML

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estructura semantica, `<picture>`, `<symbol>` SVG |
| CSS3 | BEM, Custom Properties, Grid, Flexbox, animations |
| JavaScript Vanilla | IIFE, IntersectionObserver, requestAnimationFrame |
| Google Fonts | Inter + JetBrains Mono |
| Phosphor Icons | Iconografia duotone |

## Estructura del Proyecto

```
portafolio-paola/
├── index.html              # Archivo principal (7 secciones)
├── .htaccess               # Cache, compresion y seguridad
├── .gitignore              # Allowlist de archivos permitidos
├── css/
│   ├── variables.css       # Custom Properties y design tokens
│   ├── base.css            # Reset, tipografia, utilidades
│   ├── animations.css      # Keyframes reutilizables
│   ├── cursor.css          # Cursor personalizado
│   ├── responsive.css      # Media queries globales
│   └── components/
│       ├── header.css      # Navegacion fija
│       ├── hero.css        # Seccion principal + particles
│       ├── carousel.css    # Carrusel de proyectos
│       ├── video-reel.css  # Seccion video reel
│       ├── about.css       # Sobre mi + foto
│       ├── timeline.css    # Linea de tiempo laboral
│       ├── services.css    # Tarjetas de servicios
│       ├── skills.css      # Barras de progreso
│       ├── testimonials.css # Carrusel de testimonios
│       ├── contact.css     # Formulario
│       ├── footer.css      # Pie de pagina
│       └── preloader.css   # Pantalla de carga
├── js/
│   ├── menu.js             # Menu responsive
│   ├── accordion.js        # Acordeon de habilidades
│   ├── slider.js           # Carrusel de testimonios
│   ├── carousel.js         # Carrusel de proyectos
│   ├── particles.js        # Sistema de particulas canvas
│   ├── hero-typewriter.js  # Efecto typewriter hero
│   ├── scroll-header.js    # Header opaco + barra progreso
│   ├── scroll-timeline.js  # Progreso linea de tiempo
│   ├── observer.js         # IntersectionObserver reveals
│   ├── cursor.js           # Cursor personalizado
│   ├── video-reel.js       # Control video reel
│   ├── ux.js               # Preloader + back-to-top
│   ├── year.js             # Actualizador de anio
│   └── form.js             # Validacion formulario
├── assets/                 # Imagenes, videos y iconos optimizados
│   ├── *.webm + *.mp4      # Videos duales (6 pares)
│   ├── *.webp + *.jpg      # Imagenes con fallback
│   ├── memoji.gif          # Memoji animado
│   ├── favicon.svg         # Favicon SVG
│   └── og-image.jpg        # imagen para redes sociales
└── originales/             # Archivos fuente de demostracion
```

## Modulos Interactivos

| Modulo | Archivo | Descripcion |
|--------|---------|-------------|
| **Menu Responsive** | `menu.js` | Variable booleana `isMenuOpen`, animacion CSS |
| **Slider/Testimonios** | `slider.js` | `setInterval` autoplay, pausa hover, barra progreso |
| **Carrusel Proyectos** | `carousel.js` | Videos duales, autoplay, pausa hover, touch swipe |
| **Particles** | `particles.js` | Canvas 2D, aurora, conexiones, pausa con IntersectionObserver |
| **Typewriter** | `hero-typewriter.js` | Efecto maquina de escribir con IntersectionObserver |
| **Acordeon** | `accordion.js` | Panel expandible, variable `hasAccordionOpen` |
| **Reveal Scroll** | `observer.js` | IntersectionObserver, contadores animados, stagger |
| **Cursor** | `cursor.js` | Cursor personalizado con anillo y punto |

## Optimizacion

- **Cache:** `.htaccess` configura expiracion de 1 ano para assets estaticos y videos
- **Compresion:** Gzip para HTML, CSS, JS, SVG
- **Lazy Loading:** `loading="lazy"` en imagenes no criticas
- **`defer` en scripts:** Carga sin bloqueo del DOM (14 scripts)
- **SVG inline:** Sistema de `<symbol>` Phosphor Icons
- **`requestAnimationFrame`:** Animaciones optimizadas a 60fps
- **rAF throttling:** Eventos scroll throttled para rendimiento
- **Videos duales:** Formatos `.webm` + `.mp4` para compatibilidad total

## Instalacion

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/paolagranadosp11/portafolio-paola.git
   ```
2. Abrir `index.html` en el navegador
3. Para desarrollo local, usar un servidor (Live Server, XAMPP, etc.)

## Navegadores

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Opera
- Safari

## Autor

**Sandra Paola Granados Pachon**
- LinkedIn: [linkedin.com/in/sandragranados](https://linkedin.com/in/sandragranados)
- GitHub: [github.com/paolagranadosp11](https://github.com/paolagranadosp11)
- Email: paolagranadosp@hotmail.com

## Licencia

Proyecto academico - Todos los derechos reservados.
