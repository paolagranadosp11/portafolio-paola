/*  ==========================================================================
    Archivo: js/observer.js
    Descripción: IntersectionObserver para revelar elementos con animación
    escalonada (stagger) al hacer scroll. Lee el atributo data-delay para
    aplicar delays individuales. Incluye el contador animado de skills.
    Responsabilidades: (1) Reveals escalonados, (2) Contadores de skills.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Inicio
    ========================================================================== */

(function () {
    'use strict';

    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-scale, .reveal--left, .reveal--right, .reveal--blur'
    );

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    /*  Aplica el delay de escalonado al elemento antes de activarlo.
        El delay se lee del atributo data-delay (en ms) si está presente. */
    const applyDelay = (el) => {
        const delay = el.getAttribute('data-delay');
        if (delay) {
            el.style.transitionDelay = delay + 'ms';
            el.style.animationDelay  = delay + 'ms';
        }
    };

    /*  Anima el contador numérico de un elemento de porcentaje de skill.
        Usa easing cúbico para que la aceleración sea más natural.
        Parámetro: percentageEl = span con el número, targetNumber = valor final */
    const animateCounter = (percentageEl, targetNumber) => {
        const duration = 1400;
        let startTime = null;

        const countFrame = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            /*  Cubic ease-out para que acelere rápido y desacelere suave */
            const eased = 1 - Math.pow(1 - progress, 3);
            percentageEl.textContent = Math.round(eased * targetNumber) + '%';
            if (progress < 1) requestAnimationFrame(countFrame);
        };

        requestAnimationFrame(countFrame);
    };

    /*  Activa la animación de la barra de skill con efecto neon trail.
        Parámetro: barFill = div de la barra, percentageEl = span del número */
    const animateSkillBar = (barFill, percentageEl) => {
        const targetWidth = barFill.getAttribute('data-width');
        if (!targetWidth) return;
        const targetNumber = parseInt(targetWidth, 10);

        /*  Forzar un reflow antes de aplicar el ancho para que la
            transición CSS se active correctamente desde 0% */
        barFill.style.width = '0%';
        barFill.getBoundingClientRect();
        barFill.style.width = targetWidth + '%';

        barFill.classList.add('skill__bar-fill--animating');

        if (percentageEl) animateCounter(percentageEl, targetNumber);
    };

    /*  Manejador de la intersección. Añade is-visible al contenedor
        (no a cada hijo) para que el CSS de stagger se encargue
        de los hijos mediante :nth-child o data-delay. */
    const intersectionHandler = (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            applyDelay(el);
            el.classList.add('is-visible');

            const barFill   = el.querySelector('.skill__bar-fill');
            const percentage = el.querySelector('.skill__percentage');
            if (barFill && percentage) animateSkillBar(barFill, percentage);
        });
    };

    const observer = new IntersectionObserver(intersectionHandler, observerOptions);

    revealElements.forEach((el) => observer.observe(el));

    /*  Aplica stagger automático a grupos de elementos hermanos.
        Si un grupo tiene clase reveal sin data-delay, se calcula
        automáticamente según el índice en el padre. */
    const applyAutoStagger = () => {
        const groups = document.querySelectorAll(
            '.services__grid, .skills__grid, .footer__inner'
        );
        groups.forEach((group) => {
            const children = group.querySelectorAll('.reveal, .reveal-scale, .reveal--blur');
            children.forEach((child, index) => {
                if (!child.getAttribute('data-delay')) {
                    child.setAttribute('data-delay', index * 80);
                }
            });
        });
    };

    applyAutoStagger();

    /*  Fallback: revela elementos que ya están en el viewport al cargar,
        común en acceso directo por URL con hash o al abrir localmente. */
    const fallbackRevealHandler = () => {
        revealElements.forEach((el) => {
            if (el.classList.contains('is-visible')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                applyDelay(el);
                el.classList.add('is-visible');
                const barFill = el.querySelector('.skill__bar-fill');
                const percentage = el.querySelector('.skill__percentage');
                if (barFill && percentage) animateSkillBar(barFill, percentage);
            }
        });
    };

    setTimeout(fallbackRevealHandler, 400);
    window.addEventListener('load', fallbackRevealHandler, { once: true });
})();
