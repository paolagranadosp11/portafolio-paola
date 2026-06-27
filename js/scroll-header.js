/*  ==========================================================================
    Archivo: scroll-header.js
    Descripcion: Efectos relacionados con scroll en el header.
    Responsabilidades: (1) Header opaco al scrollear, (2) Barra de
    progreso de scroll.
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');

    let ticking = false;

    const headerScrollHandler = () => {
        header.classList.toggle('header--scrolled', window.scrollY > 50);
    };

    const scrollProgressHandler = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        scrollProgress.style.width = scrollPercent + '%';
        scrollProgress.setAttribute('aria-valuenow', Math.round(scrollPercent));
    };

    const scrollHandler = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            headerScrollHandler();
            scrollProgressHandler();
            ticking = false;
        });
    };

    window.addEventListener('scroll', scrollHandler, { passive: true });

    document.addEventListener('DOMContentLoaded', () => {
        headerScrollHandler();
        scrollProgressHandler();
    });
})();
