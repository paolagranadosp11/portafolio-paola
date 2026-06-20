/*  ==========================================================================
    Archivo: js/menu.js
    Descripción: Controla el menú de navegación responsive. Usa la
    variable booleana isMenuOpen para trackear el estado. El botón
    hamburger hace morphing fluido a X con animación CSS escalonada.
    Responsabilidad: menú responsive exclusivamente.

    Orden: 1. Constantes -> 2. Variable booleana -> 3. Funciones ->
    4. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const menuToggle = document.getElementById('menuToggle');
    const nav        = document.getElementById('nav');
    if (!menuToggle || !nav) return;

    /*  Estado del menú — variable booleana requerida por las reglas del proyecto */
    let isMenuOpen = false;

    /*  Actualiza el aria-label del botón según el estado actual */
    const updateAriaLabel = () => {
        menuToggle.setAttribute(
            'aria-label',
            isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
        );
    };

    /*  Abre o cierra el menú. La clase is-active en el toggle activa el
        morphing de las líneas hamburger a X mediante CSS (ver header.css).
        La clase is-open en el nav muestra el panel de navegación. */
    const toggleMenuHandler = () => {
        isMenuOpen = !isMenuOpen;
        menuToggle.classList.toggle('is-active', isMenuOpen);
        nav.classList.toggle('is-open', isMenuOpen);
        /*  Bloquea el scroll del body cuando el menú móvil está abierto */
        document.body.classList.toggle('menu-is-open', isMenuOpen);
        updateAriaLabel();
    };

    /*  Cierra el menú — se usa al hacer clic en un enlace o al presionar Escape */
    const closeMenuHandler = () => {
        if (!isMenuOpen) return;
        isMenuOpen = false;
        menuToggle.classList.remove('is-active');
        nav.classList.remove('is-open');
        document.body.classList.remove('menu-is-open');
        updateAriaLabel();
    };

    /*  Cierra el menú al presionar Escape — mejora de accesibilidad */
    const keydownHandler = (e) => {
        if (e.key === 'Escape' && isMenuOpen) closeMenuHandler();
    };

    menuToggle.addEventListener('click', toggleMenuHandler);
    document.addEventListener('keydown', keydownHandler);

    nav.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', closeMenuHandler);
    });
})();
