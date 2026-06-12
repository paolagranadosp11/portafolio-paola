/*  ==========================================================================
    Archivo: tilt.js
    Descripcion: Efecto 3D tilt en las cards de proyectos.
    Al mover el mouse sobre una card, esta se inclina en 3D
    siguiendo la posicion del cursor.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variables -> 3. Funciones ->
    4. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    const maxTilt = 15;
    const perspective = 1200;
    const scale = 1.02;
    let tiltFrameId = null;

    const tiltHandler = (card, mouseX, mouseY) => {
        if (tiltFrameId) {
            cancelAnimationFrame(tiltFrameId);
        }

        tiltFrameId = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = (mouseX - centerX) / (rect.width / 2);
            const deltaY = (mouseY - centerY) / (rect.height / 2);

            const tiltX = deltaY * maxTilt;
            const tiltY = deltaX * maxTilt * -1;

            card.style.transform = 'perspective(' + perspective + 'px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) scale3d(' + scale + ', ' + scale + ', ' + scale + ')';
            tiltFrameId = null;
        });
    };

    const resetTilt = (card) => {
        if (tiltFrameId) {
            cancelAnimationFrame(tiltFrameId);
            tiltFrameId = null;
        }

        tiltFrameId = requestAnimationFrame(() => {
            card.style.transform = 'perspective(' + perspective + 'px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            tiltFrameId = null;
        });
    };

    const setupCardTilt = (card) => {
        if (card.hasAttribute('data-tilt-initialized')) return;
        card.setAttribute('data-tilt-initialized', 'true');

        card.addEventListener('mousemove', (e) => {
            tiltHandler(card, e.clientX, e.clientY);
        });

        card.addEventListener('mouseleave', () => {
            resetTilt(card);
        });
    };

    const initTiltCards = () => {
        const cards = projectsGrid.querySelectorAll('.projects__card');
        cards.forEach(setupCardTilt);
    };

    const observer = new MutationObserver(initTiltCards);
    observer.observe(projectsGrid, { childList: true, subtree: false });

    initTiltCards();
})();
