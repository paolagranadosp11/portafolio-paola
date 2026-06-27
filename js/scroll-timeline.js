/*  ==========================================================================
    Archivo: scroll-timeline.js
    Descripción: Controla la barra de progreso de la línea de tiempo
    y activa los dots al hacer scroll.
    Responsabilidad unica: Timeline progress + dots.
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    const timelineProgress = document.getElementById('timelineProgress');

    let ticking = false;

    const updateTimelineDots = (viewportHeight) => {
        const timelineItems = document.querySelectorAll('.timeline__item');
        timelineItems.forEach((item) => {
            const itemRect = item.getBoundingClientRect();
            const dot = item.querySelector('.timeline__dot');
            if (dot) {
                const isActive = itemRect.top < viewportHeight - 100 && itemRect.bottom > 100;
                dot.classList.toggle('is-active', isActive);
            }
        });
    };

    const timelineScrollHandler = () => {
        const aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        const rect = aboutSection.getBoundingClientRect();
        const sectionTop = rect.top;
        const sectionHeight = rect.height;
        const viewportHeight = window.innerHeight;

        let scrollPercent = 1 - (sectionTop / (viewportHeight + sectionHeight));
        scrollPercent = Math.max(0, Math.min(1, scrollPercent));

        timelineProgress.style.height = (scrollPercent * 100) + '%';

        updateTimelineDots(viewportHeight);
    };

    const scrollHandler = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            timelineScrollHandler();
            ticking = false;
        });
    };

    window.addEventListener('scroll', scrollHandler, { passive: true });

    document.addEventListener('DOMContentLoaded', () => {
        timelineScrollHandler();
    });
})();
