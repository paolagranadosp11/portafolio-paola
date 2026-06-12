/*  ==========================================================================
    Archivo: observer.js
    Descripción: IntersectionObserver para revelar elementos con
    animación al hacer scroll. Incluye el contador animado de
    las barras de skills.
    Responsabilidades: (1) Reveals con IntersectionObserver,
    (2) Contadores animados de skills.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Funciones -> 3. Inicializacion
    ========================================================================== */

(function () {
    'use strict';

    const revealElements = document.querySelectorAll('.reveal, .reveal-scale');

    const animateCounter = (percentageEl, targetNumber) => {
        const duration = 1500;
        let startTime = null;

        const countFrame = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const eased = 1 - Math.pow(1 - progress, 3);
            const currentNumber = Math.round(eased * targetNumber);
            percentageEl.textContent = currentNumber + '%';

            if (progress < 1) {
                requestAnimationFrame(countFrame);
            }
        };

        requestAnimationFrame(countFrame);
    };

    const animateSkillBar = (barFill, percentageEl) => {
        const targetWidth = barFill.getAttribute('data-width');
        if (!targetWidth) return;

        const targetNumber = parseInt(targetWidth, 10);
        barFill.style.width = targetWidth + '%';

        if (percentageEl) {
            animateCounter(percentageEl, targetNumber);
        }
    };

    const intersectionHandler = (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                const barFill = entry.target.querySelector('.skill__bar-fill');
                const percentage = entry.target.querySelector('.skill__percentage');
                if (barFill && percentage) {
                    animateSkillBar(barFill, percentage);
                }
            }
        });
    };

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(intersectionHandler, observerOptions);

    revealElements.forEach((el) => {
        observer.observe(el);
    });

    /* Fallback: si el IntersectionObserver no detecta elementos visibles
       en el primer instante (comun al abrir localmente via file://),
       revelar los elementos que ya estan en viewport */
    const fallbackReveal = () => {
        revealElements.forEach((el) => {
            if (el.classList.contains('is-visible')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('is-visible');
                const barFill = el.querySelector('.skill__bar-fill');
                const percentage = el.querySelector('.skill__percentage');
                if (barFill && percentage) {
                    animateSkillBar(barFill, percentage);
                }
            }
        });
    };

    setTimeout(fallbackReveal, 500);
    window.addEventListener('load', fallbackReveal, { once: true });
})();
