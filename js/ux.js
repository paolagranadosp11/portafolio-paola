/*  ==========================================================================
    Archivo: ux.js
    Descripcion: Utilidades de UX del portfolio: preloader, back-to-top
    y actualizacion del ano actual en el footer.
    Responsabilidades: (1) Preloader, (2) Back-to-top, (3) Año actual.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Funciones -> 3. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const backToTop = document.getElementById('backToTop');
    const currentYearEl = document.getElementById('currentYear');

    const backToTopHandler = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const preloaderHandler = () => {
        const preloader = document.getElementById('preloader');
        const preloaderBar = document.getElementById('preloaderBar');

        if (preloaderBar) {
            preloaderBar.style.width = '100%';
        }

        setTimeout(() => {
            if (preloader) {
                preloader.classList.add('is-hidden');
                preloader.setAttribute('aria-hidden', 'true');
            }
        }, 800);
    };

    const updateCurrentYear = () => {
        if (currentYearEl) {
            currentYearEl.textContent = new Date().getFullYear().toString();
        }
    };

    if (backToTop) {
        backToTop.addEventListener('click', backToTopHandler);
    }

    document.addEventListener('DOMContentLoaded', () => {
        preloaderHandler();
        updateCurrentYear();
    });
})();
