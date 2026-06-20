/*  ==========================================================================
    Archivo: js/video-reel.js
    Descripción: Gestiona la reproducción perezosa del video reel y del
    video de fondo del hero. Ambos arrancan solo cuando entran en el
    viewport mediante IntersectionObserver, para minimizar el consumo
    de red y CPU antes de que el usuario llegue a esas secciones.
    También controla el inicio del video de fondo del hero en el preload.
    Responsabilidad: gestión de videos de sección exclusivamente.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    /*  Hero background video — arranca inmediatamente pero con preload="none"
        para que el navegador no descargue antes del primer frame del hero  */
    const heroBgVideo = document.getElementById('heroBgVideo');

    /*  Video del reel entre secciones  */
    const reelVideo   = document.getElementById('videoReel');
    const reelSection = document.getElementById('video-reel');

    /*  Intenta reproducir el video del hero al cargar la página.
        Si el autoplay falla (política del navegador), el poster se queda visible. */
    const initHeroVideo = () => {
        if (!heroBgVideo) return;
        heroBgVideo.play().catch(() => {
            /* Autoplay bloqueado: poster actúa como imagen de respaldo */
        });
    };

    /*  Observa el video del reel para reproducirlo solo cuando es visible  */
    const initReelVideo = () => {
        if (!reelVideo || !reelSection) return;

        const reelObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    reelVideo.play().catch(() => { /* Silenciar error de autoplay */ });
                    /* Activar animación de entrada del texto */
                    reelSection.classList.add('is-visible');
                } else {
                    reelVideo.pause();
                }
            });
        }, { threshold: 0.3 });

        reelObserver.observe(reelSection);
    };

    initHeroVideo();
    initReelVideo();
})();
