/*  ==========================================================================
    Archivo: js/cursor.js
    Descripción: Cursor personalizado con lerp (interpolación lineal) para
    el anillo exterior y seguimiento directo para el punto central.
    Solo activo en dispositivos con puntero fino (no táctil).
    Responsabilidad: cursor personalizado exclusivamente.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    /*  Solo inicializar en dispositivos con puntero fino.
        En móvil/táctil este IIFE termina sin ejecutar nada. */
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!hasFinePointer) return;

    /*  Verificar preferencia de movimiento reducido antes de animar */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');
    if (!cursor || !cursorDot) return;

    document.documentElement.classList.add('has-custom-cursor');

    /*  Factor de suavizado — 0.12 da un lag agradable sin ser lento  */
    const lerpFactor = 0.12;

    /*  Posición objetivo (donde está el mouse realmente)  */
    let targetX = 0;
    let targetY = 0;

    /*  Posición actual del anillo (sigue con lerp)  */
    let ringX = 0;
    let ringY = 0;

    let rafId = null;
    let isHidden = false;

    /*  Aplica interpolación lineal entre valor actual y objetivo.
        Parámetro: a = actual, b = objetivo, t = factor (0-1)
        Retorna: valor interpolado */
    const lerp = (a, b, t) => a + (b - a) * t;

    /*  Actualiza la posición del anillo con lerp en cada frame */
    const animateCursor = () => {
        if (prefersReducedMotion) {
            ringX = targetX;
            ringY = targetY;
        } else {
            ringX = lerp(ringX, targetX, lerpFactor);
            ringY = lerp(ringY, targetY, lerpFactor);
        }

        cursor.style.transform = 'translate(' + ringX + 'px, ' + ringY + 'px)';
        cursorDot.style.transform = 'translate(' + targetX + 'px, ' + targetY + 'px)';

        rafId = requestAnimationFrame(animateCursor);
    };

    /*  Actualiza las coordenadas objetivo con cada movimiento del mouse */
    const mouseMoveHandler = (e) => {
        targetX = e.clientX;
        targetY = e.clientY;

        if (isHidden) {
            isHidden = false;
            cursor.classList.remove('cursor--hidden');
        }
    };

    /*  Expande el cursor al pasar sobre elementos interactivos */
    const mouseEnterInteractiveHandler = () => {
        cursor.classList.add('cursor--expanded');
    };

    const mouseLeaveInteractiveHandler = () => {
        cursor.classList.remove('cursor--expanded');
    };

    /*  Oculta el cursor cuando sale del viewport */
    const mouseLeaveDocHandler = () => {
        isHidden = true;
        cursor.classList.add('cursor--hidden');
    };

    const mouseEnterDocHandler = () => {
        isHidden = false;
        cursor.classList.remove('cursor--hidden');
    };

    /*  Aplica los eventos hover a todos los elementos interactivos */
    const setupInteractiveElements = () => {
        const interactives = document.querySelectorAll('a, button, [role="button"]');
        interactives.forEach((el) => {
            el.addEventListener('mouseenter', mouseEnterInteractiveHandler);
            el.addEventListener('mouseleave', mouseLeaveInteractiveHandler);
        });
    };

    const touchStartHandler = () => {
        document.documentElement.classList.add('is-touching');
        cursor.classList.add('cursor--hidden');
        cursorDot.classList.add('cursor--hidden');
        /*  Remover eventos para liberar recursos  */
        document.removeEventListener('mousemove', mouseMoveHandler);
        window.removeEventListener('touchstart', touchStartHandler);
    };

    window.addEventListener('touchstart', touchStartHandler, { passive: true, once: true });

    document.addEventListener('mousemove', mouseMoveHandler);
    document.documentElement.addEventListener('mouseleave', mouseLeaveDocHandler);
    document.documentElement.addEventListener('mouseenter', mouseEnterDocHandler);

    setupInteractiveElements();
    animateCursor();
})();
