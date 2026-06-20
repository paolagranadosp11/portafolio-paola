/*  ==========================================================================
    Archivo: ux.js
    Descripcion: Utilidades de UX del portfolio: preloader y back-to-top.
    Responsabilidades: (1) Preloader, (2) Back-to-top.
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Funciones -> 3. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const backToTop = document.getElementById('backToTop');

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

    if (backToTop) {
        backToTop.addEventListener('click', backToTopHandler);
    }

    document.addEventListener('DOMContentLoaded', preloaderHandler);
})();
