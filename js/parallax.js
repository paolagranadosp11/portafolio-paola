/*  ==========================================================================
    Archivo: js/parallax.js
    Descripción: Efecto parallax sutil en la sección hero. Los glows
    decorativos y el canvas de partículas se desplazan a velocidad
    diferencial al hacer scroll, creando sensación de profundidad.
    Responsabilidad: parallax del hero exclusivamente.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const glowLeft = heroSection.querySelector('.hero__glow--left');
    const glowRight = heroSection.querySelector('.hero__glow--right');
    const heroCanvas = document.getElementById('heroCanvas');

    /*  Velocidades de desplazamiento diferencial (mayor = más rápido)  */
    const glowLeftSpeed = 0.3;
    const glowRightSpeed = 0.2;
    const canvasSpeed = 0.15;

    let ticking = false;
    let isVisible = true;

    /*  Calcula el factor de parallax basado en la posición del scroll.
        Retorna un valor entre 0 (hero visible) y 1 (hero fuera de vista). */
    const getScrollFactor = () => {
        const rect = heroSection.getBoundingClientRect();
        const heroHeight = heroSection.offsetHeight;
        const viewportHeight = window.innerHeight;

        if (rect.bottom < 0 || rect.top > viewportHeight) return 0;

        const progress = -rect.top / (heroHeight + viewportHeight);
        return Math.max(0, Math.min(1, progress));
    };

    /*  Aplica las transformaciones de parallax a cada elemento.
        Usa translateZ para activar aceleración por hardware. */
    const applyParallax = () => {
        if (!isVisible) return;

        const factor = getScrollFactor();
        const maxOffset = 80;

        if (glowLeft) {
            const offsetLeft = factor * maxOffset * glowLeftSpeed;
            glowLeft.style.transform = `translateY(${offsetLeft}px)`;
        }

        if (glowRight) {
            const offsetRight = factor * maxOffset * glowRightSpeed;
            glowRight.style.transform = `translateY(${-offsetRight}px)`;
        }

        if (heroCanvas) {
            const offsetCanvas = factor * maxOffset * canvasSpeed;
            heroCanvas.style.transform = `translateY(${offsetCanvas}px)`;
        }

        ticking = false;
    };

    const scrollHandler = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(applyParallax);
    };

    /*  Pausa el parallax cuando el hero sale del viewport para
        ahorrar recursos de CPU. */
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
        });
    }, { threshold: 0 });

    window.addEventListener('scroll', scrollHandler, { passive: true });
    heroObserver.observe(heroSection);
})();
