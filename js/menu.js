/*  ==========================================================================
    Archivo: menu.js
    Descripción: Controla el menú de navegación responsive. Usa la
    variable booleana isMenuOpen para trackear el estado y la clase
    .is-open en el nav para la animación.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variable booleana -> 3. Funciones ->
    4. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    let isMenuOpen = false;

    const updateMenuAriaLabel = () => {
        menuToggle.setAttribute(
            'aria-label',
            isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
        );
    };

    const toggleMenuHandler = () => {
        isMenuOpen = !isMenuOpen;
        menuToggle.classList.toggle('is-active');
        nav.classList.toggle('is-open');
        updateMenuAriaLabel();
    };

    const closeMenuHandler = () => {
        if (!isMenuOpen) return;
        isMenuOpen = false;
        menuToggle.classList.remove('is-active');
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    };

    menuToggle.addEventListener('click', toggleMenuHandler);

    nav.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', closeMenuHandler);
    });
})();
