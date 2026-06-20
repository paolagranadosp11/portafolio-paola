/*  ==========================================================================
    Archivo: js/hero-typewriter.js
    Descripción: Efecto typewriter mejorado en bucle continuo para el
    subtítulo del hero. Muestra la información por partes, pausando
    la ejecución mediante IntersectionObserver cuando el hero no es
    visible en el viewport para evitar conflictos con el scroll.
    Responsabilidad: control del typewriter del hero.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    const subtitleEl = document.getElementById('heroSubtitle');
    const heroSection = document.getElementById('hero');
    if (!subtitleEl || !heroSection) return;

    /*  Frases correspondientes a la descripción por partes  */
    const phrases = [
        "DBA Senior & Cloud Architect.",
        "MBA en Business Intelligence y Big Data.",
        "Transformo datos en decisiones estratégicas para empresas en la nube."
    ];

    /*  Si se prefiere movimiento reducido, mostrar todo junto  */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        subtitleEl.textContent = phrases.join(" ");
        subtitleEl.style.opacity = '1';
        return;
    }

    /*  Configuración de tiempos  */
    const writeSpeed = 45;   /* Velocidad de escritura por carácter (ms) */
    const deleteSpeed = 15;  /* Velocidad de borrado por carácter (ms) */
    const waitEnd = 2500;    /* Pausa antes de empezar a borrar (ms) */
    const waitStart = 500;   /* Pausa antes de empezar a escribir la siguiente (ms) */

    /*  Estado interno  */
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    let lastTime = 0;
    let rafId = null;
    let timeoutId = null;

    subtitleEl.textContent = '';
    subtitleEl.style.opacity = '1';

    /*  Creación del cursor parpadeante  */
    const caretEl = document.createElement('span');
    caretEl.className = 'hero__caret';
    caretEl.setAttribute('aria-hidden', 'true');
    subtitleEl.appendChild(caretEl);

    /*  Bucle de renderizado del typewriter  */
    const tick = (timestamp) => {
        if (isPaused) return;

        if (!lastTime) lastTime = timestamp;
        const elapsed = timestamp - lastTime;

        const currentPhrase = phrases[phraseIndex];
        const speed = isDeleting ? deleteSpeed : writeSpeed;

        if (elapsed >= speed) {
            lastTime = timestamp;

            if (!isDeleting) {
                /*  Fase: Escribir  */
                const nextText = currentPhrase.substring(0, charIndex + 1);
                subtitleEl.innerHTML = '';
                subtitleEl.appendChild(document.createTextNode(nextText));
                subtitleEl.appendChild(caretEl);
                charIndex++;

                if (charIndex === currentPhrase.length) {
                    isDeleting = true;
                    timeoutId = setTimeout(() => {
                        lastTime = 0;
                        rafId = requestAnimationFrame(tick);
                    }, waitEnd);
                } else {
                    rafId = requestAnimationFrame(tick);
                }
            } else {
                /*  Fase: Borrar  */
                const nextText = currentPhrase.substring(0, charIndex - 1);
                subtitleEl.innerHTML = '';
                subtitleEl.appendChild(document.createTextNode(nextText));
                subtitleEl.appendChild(caretEl);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    timeoutId = setTimeout(() => {
                        lastTime = 0;
                        rafId = requestAnimationFrame(tick);
                    }, waitStart);
                } else {
                    rafId = requestAnimationFrame(tick);
                }
            }
        } else {
            rafId = requestAnimationFrame(tick);
        }
    };

    /*  Intersection Observer para pausar el loop si el usuario sale del Hero  */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (isPaused) {
                    isPaused = false;
                    lastTime = 0;
                    rafId = requestAnimationFrame(tick);
                }
            } else {
                isPaused = true;
                cancelAnimationFrame(rafId);
                clearTimeout(timeoutId);
            }
        });
    }, { threshold: 0.1 });

    observer.observe(heroSection);

    /*  Iniciar el bucle  */
    rafId = requestAnimationFrame(tick);
})();
