/*  ==========================================================================
    Archivo: js/year.js
    Descripcion: Actualiza el ano actual en el footer del portfolio.
    Responsabilidad: ano actual exclusivamente.
    ========================================================================== */

(function () {
    'use strict';

    const currentYearEl = document.getElementById('currentYear');

    const updateCurrentYearHandler = () => {
        if (currentYearEl) {
            currentYearEl.textContent = new Date().getFullYear().toString();
        }
    };

    document.addEventListener('DOMContentLoaded', updateCurrentYearHandler);
})();
