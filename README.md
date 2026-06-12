# Sandra Granados | Portfolio Profesional

> DBA Senior & Cloud Architect | MBA en Business Intelligence y Big Data

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

---

## Descripcion

Portfolio profesional de Sandra Paola Granados Pachon, disenado para destacar
mas de 10 años de experiencia en administracion de bases de datos y cloud computing.
Desarrollado con HTML5, CSS3 y JavaScript vanilla, siguiendo las especificaciones
tecnicas del proyecto academico con estandares de produccion profesional.

## Caracteristicas

- **7 secciones obligatorias:** Hero, Proyectos, Sobre Mi, Servicios, Testimonios, Contacto, Footer
- **Diseno responsive:** Adaptado para movil, tablet y escritorio
- **Animaciones fluidas:** Particles.js, parallax, tilt 3D, preloader
- **Carrusel CoverFlow 3D:** Proyectos con efecto de profundidad
- **Slider de testimonios:** Autoplay con pausa al hover
- **Acordeon de habilidades:** Panel expandible con descripciones
- **Formulario de contacto:** Validacion en tiempo real + envio a Formspree
- **Optimizacion Lighthouse:** Cache, compresion, lazy loading, semantica HTML

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estructura semantica, `<picture>`, `<symbol>` SVG |
| CSS3 | BEM, Custom Properties, Grid, Flexbox, animations |
| JavaScript Vanilla | IIFE, IntersectionObserver, requestAnimationFrame |
| Google Fonts | Inter + JetBrains Mono |

## Estructura del Proyecto

```
portafolio-paola/
├── index.html              # Archivo principal
├── .htaccess               # Cache, compresion y seguridad
├── css/
│   ├── base.css            # Custom Properties, reset, tipografia
│   ├── animations.css      # Keyframes reutilizables
│   ├── responsive.css      # Media queries
│   └── components/
│       ├── header.css      # Navegacion fija
│       ├── hero.css        # Seccion principal + particles
│       ├── projects.css    # Grid CoverFlow 3D
│       ├── about.css       # Sobre mi + foto
│       ├── timeline.css    # Linea de tiempo laboral
│       ├── services.css    # Tarjetas de servicios
│       ├── skills.css      # Barras de progreso
│       ├── testimonials.css # Carrusel 3D
│       ├── contact.css     # Formulario
│       ├── footer.css      # Pie de pagina
│       └── preloader.css   # Pantalla de carga
├── js/
│   ├── menu.js             # Menu responsive
│   ├── accordion.js        # Acordeon de habilidades
│   ├── slider.js           # Carrusel de testimonios
│   ├── projects.js         # Generacion de cards CoverFlow
│   ├── particles.js        # Sistema de particulas canvas
│   ├── parallax.js         # Efecto parallax hero
│   ├── scroll-header.js    # Header opaco + barra progreso
│   ├── scroll-timeline.js  # Progreso linea de tiempo
│   ├── observer.js         # IntersectionObserver reveals
│   ├── ux.js               # Preloader + back-to-top
│   ├── tilt.js             # Efecto 3D tilt en cards
│   └── form.js             # Validacion formulario
├── assets/                 # Imagenes SVG optimizadas
├── originales/             # Archivos fuente de demostracion
└── AGENTS.md               # Especificaciones tecnicas
```

## Modulos Interactivos

| Modulo | Archivo | Descripcion |
|--------|---------|-------------|
| **Menu Responsive** | `menu.js` | Variable booleana `isMenuOpen`, animacion CSS |
| **Slider/Testimonios** | `slider.js` | `setInterval` autoplay, pausa hover, barra progreso |
| **CoverFlow 3D** | `projects.js` + `tilt.js` | Grid con perspective, tilt interactivo con mouse |
| **Parallax** | `parallax.js` | `requestAnimationFrame` throttle, `translateY` |
| **Acordeon** | `accordion.js` | Panel expandible, variable `hasAccordionOpen` |
| **Particles** | `particles.js` | Canvas 2D, conexiones, pausa con IntersectionObserver |
| **Reveal Scroll** | `observer.js` | IntersectionObserver, contadores animados |

## Optimizacion

- **Cache:** `.htaccess` configura expiracion de 1 ano para assets estaticos
- **Compresion:** Brotli/Gzip para HTML, CSS, JS, SVG
- **Lazy Loading:** `loading="lazy"` en imagenes no criticas
- **`defer` en scripts:** Carga sin bloqueo del DOM
- **SVG inline:** Sistema de `<symbol>` para iconos
- **`requestAnimationFrame`:** Animaciones optimizadas a 60fps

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
