/*  ==========================================================================
    Archivo: parallax.js
    Descripcion: Efecto parallax sutil en el hero background usando
    IntersectionObserver y transform. El fondo del hero se mueve
    a diferente velocidad que el contenido al hacer scroll.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Funciones -> 3. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const hero = document.getElementById('hero');
    const heroBg = hero ? hero.querySelector('.hero__background') : null;
    if (!heroBg) return;

    const parallaxFactor = 0.15;
    let ticking = false;

    const parallaxScrollHandler = () => {
        const heroRect = hero.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        const progress = 1 - (heroRect.bottom / (viewportHeight + heroRect.height));
        const clampedProgress = Math.max(0, Math.min(1, progress));
        const yOffset = clampedProgress * parallaxFactor * 100;

        heroBg.style.transform = 'translateY(' + yOffset + 'px)';
        ticking = false;
    };

    const parallaxScrollThrottle = () => {
        if (!ticking) {
            requestAnimationFrame(parallaxScrollHandler);
            ticking = true;
        }
    };

    window.addEventListener('scroll', parallaxScrollThrottle, { passive: true });
})();
