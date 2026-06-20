/*  ==========================================================================
    Archivo: js/carousel.js
    Descripción: Carrusel cinematográfico de proyectos con reproducción
    automática mediante setInterval, pausa al hacer hover, control manual
    con botones y puntos indicadores, barra de progreso animada y carga
    perezosa de videos por slide.
    Responsabilidad: carrusel de proyectos exclusivamente.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    /*  Referencias al DOM del carrusel  */
    const carousel     = document.getElementById('projectsCarousel');
    if (!carousel) return;

    const track        = document.getElementById('carouselTrack');
    const slides       = Array.from(track.querySelectorAll('.carousel__slide'));
    const dots         = Array.from(document.querySelectorAll('.carousel__dot'));
    const btnPrev      = document.getElementById('carouselPrev');
    const btnNext      = document.getElementById('carouselNext');
    const progressBar  = document.getElementById('carouselProgressBar');

    /*  Configuración del carrusel  */
    const intervalMs  = 6000;   /* Tiempo entre slides automáticos */
    const progressFps = 60;     /* Frames por segundo para la barra */

    /*  Estado del carrusel  */
    let currentIndex    = 0;
    let intervalId      = null;
    let progressRafId   = null;
    let progressStart   = null;
    let isHovered       = false;

    /*  Desplaza el track a la posición del slide indicado.
        Parámetro: index = índice del slide destino */
    const moveTo = (index) => {
        currentIndex = (index + slides.length) % slides.length;

        /* Mover el track horizontalmente */
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        /* Actualizar clases activas para animación del slide visible */
        slides.forEach((slide, i) => {
            const isActive = i === currentIndex;
            slide.classList.toggle('is-active', isActive);
            slide.setAttribute('aria-hidden', String(!isActive));

            /* Pausar o reproducir videos según visibilidad */
            const video = slide.querySelector('.carousel__video');
            if (!video) return;

            /* Cargar el video la primera vez que se activa */
            if (isActive) {
                if (!video.src && video.querySelector) {
                    const src = video.querySelector('source');
                    if (src) video.load();
                }
                video.play().catch(() => { /* Autoplay bloqueado — silenciar error */ });
            } else {
                video.pause();
            }
        });

        /* Actualizar dots indicadores */
        dots.forEach((dot, i) => {
            const isActive = i === currentIndex;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-selected', String(isActive));
        });

        /* Reiniciar la barra de progreso */
        resetProgressBar();
    };

    /*  Avanza al siguiente slide  */
    const nextSlide = () => moveTo(currentIndex + 1);

    /*  Retrocede al slide anterior  */
    const prevSlide = () => moveTo(currentIndex - 1);

    /*  Animación de la barra de progreso con requestAnimationFrame.
        La barra llena de 0% a 100% en intervalMs milisegundos. */
    const animateProgressBar = (timestamp) => {
        if (!progressStart) progressStart = timestamp;
        const elapsed  = timestamp - progressStart;
        const fraction = Math.min(elapsed / intervalMs, 1);

        progressBar.style.width = `${fraction * 100}%`;

        if (fraction < 1) {
            progressRafId = requestAnimationFrame(animateProgressBar);
        }
    };

    /*  Reinicia la animación de la barra de progreso  */
    const resetProgressBar = () => {
        cancelAnimationFrame(progressRafId);
        progressStart = null;
        progressBar.style.width = '0%';

        /* Solo animar si el carrusel está reproduciéndose */
        if (!isHovered) {
            progressRafId = requestAnimationFrame(animateProgressBar);
        }
    };

    /*  Inicia el intervalo de reproducción automática  */
    const startAutoPlay = () => {
        if (intervalId) return;
        intervalId = setInterval(nextSlide, intervalMs);
        resetProgressBar();
    };

    /*  Detiene el intervalo de reproducción automática  */
    const stopAutoPlay = () => {
        clearInterval(intervalId);
        intervalId = null;
        cancelAnimationFrame(progressRafId);
        progressBar.style.width = '0%';
    };

    /*  Manejador del botón "Anterior"  */
    const prevClickHandler = () => {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    };

    /*  Manejador del botón "Siguiente"  */
    const nextClickHandler = () => {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    };

    /*  Manejador del clic en un punto indicador.
        Parámetro: index = índice del slide destino */
    const dotClickHandler = (index) => () => {
        moveTo(index);
        stopAutoPlay();
        startAutoPlay();
    };

    /*  Manejador de entrada del mouse — pausa el carrusel  */
    const mouseEnterHandler = () => {
        isHovered = true;
        stopAutoPlay();
    };

    /*  Manejador de salida del mouse — reanuda el carrusel  */
    const mouseLeaveHandler = () => {
        isHovered = false;
        startAutoPlay();
    };

    /*  Soporte para deslizamiento táctil en dispositivos móviles  */
    let touchStartX = 0;

    const touchStartHandler = (e) => {
        touchStartX = e.changedTouches[0].clientX;
        stopAutoPlay();
    };

    const touchEndHandler = (e) => {
        const delta = e.changedTouches[0].clientX - touchStartX;
        const swipeThreshold = 50;

        if (Math.abs(delta) > swipeThreshold) {
            delta < 0 ? nextSlide() : prevSlide();
        }
        startAutoPlay();
    };

    /*  Inicia el carrusel solo cuando entra en el viewport,
        para ahorrar recursos de CPU y red  */
    const carouselObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.isIntersecting ? startAutoPlay() : stopAutoPlay();
        });
    }, { threshold: 0.2 });

    /*  Asignación de eventos  */
    btnPrev.addEventListener('click', prevClickHandler);
    btnNext.addEventListener('click', nextClickHandler);
    dots.forEach((dot, i) => dot.addEventListener('click', dotClickHandler(i)));
    carousel.addEventListener('mouseenter', mouseEnterHandler);
    carousel.addEventListener('mouseleave', mouseLeaveHandler);
    carousel.addEventListener('touchstart', touchStartHandler, { passive: true });
    carousel.addEventListener('touchend', touchEndHandler, { passive: true });

    carouselObserver.observe(carousel);

    /*  Activar el primer slide sin autoplay inmediato
        (se inicia cuando el carrusel es visible)  */
    moveTo(0);
})();
