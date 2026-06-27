/*  ==========================================================================
    Archivo: slider.js
    Descripción: Carrusel 3D de testimonios con reproducción automática
    mediante setInterval y pausa al hacer hover.
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variables -> 3. Funciones ->
    4. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const container = document.getElementById('testimonialsContainer');
    const slides = document.querySelectorAll('.testimonials__slide');
    const dots = document.querySelectorAll('.testimonials__dot');
    const progressBar = document.getElementById('testimonialsProgressBar');

    let currentIndex = 0;
    const intervalDuration = 5000;
    let isPaused = false;
    let intervalId = null;
    let progressStart = null;

    const getSlideTransform = (offset) => {
        const absOffset = Math.abs(offset);
        const direction = offset > 0 ? 1 : -1;

        const transforms = {
            0: { transform: 'translateX(-50%) translateY(-50%) translateZ(0) rotateY(0deg) scale(1)', opacity: '1', zIndex: '3', events: 'auto' },
            1: { transform: 'translateX(-50%) translateY(-50%) translateZ(-100px) rotateY(' + (direction * 15) + 'deg) scale(0.9)', opacity: '0.6', zIndex: '2', events: 'none' },
            2: { transform: 'translateX(-50%) translateY(-50%) translateZ(-200px) rotateY(' + (direction * 30) + 'deg) scale(0.8)', opacity: '0.3', zIndex: '1', events: 'none' }
        };

        return transforms[absOffset] || { transform: 'translateX(-50%) translateY(-50%) translateZ(-300px) scale(0.7)', opacity: '0', zIndex: '0', events: 'none' };
    };

    const updateSlides = () => {
        slides.forEach((slide, index) => {
            const offset = index - currentIndex;
            const style = getSlideTransform(offset);

            slide.style.transform = style.transform;
            slide.style.opacity = style.opacity;
            slide.style.zIndex = style.zIndex;
            slide.style.pointerEvents = style.events;
        });
    };

    const updateIndicators = () => {
        dots.forEach((dot, index) => {
            dot.classList.toggle('is-active', index === currentIndex);
        });
    };

    const startProgress = () => {
        if (progressStart !== null) return;
        let startTime = null;
        const duration = intervalDuration;

        const frame = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            progressBar.style.width = (progress * 100) + '%';

            if (progress < 1 && !isPaused) {
                progressStart = requestAnimationFrame(frame);
            } else {
                progressStart = null;
            }
        };

        progressStart = requestAnimationFrame(frame);
    };

    const stopProgress = () => {
        if (progressStart !== null) {
            cancelAnimationFrame(progressStart);
            progressStart = null;
        }
    };

    const resetProgress = () => {
        stopProgress();
        progressBar.style.width = '0%';
        startProgress();
    };

    const goToSlide = (index) => {
        currentIndex = index;
        updateSlides();
        updateIndicators();
        resetProgress();
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides();
        updateIndicators();
        resetProgress();
    };

    const startAutoplay = () => {
        if (intervalId !== null) return;
        intervalId = setInterval(() => {
            if (!isPaused) nextSlide();
        }, intervalDuration);
        startProgress();
    };

    const stopAutoplay = () => {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }
        stopProgress();
    };

    const mouseEnterHandler = () => { isPaused = true; };

    const mouseLeaveHandler = () => {
        isPaused = false;
        if (intervalId === null) {
            intervalId = setInterval(() => {
                if (!isPaused) nextSlide();
            }, intervalDuration);
        }
        startProgress();
    };

    const dotClickHandler = (index) => () => {
        stopAutoplay();
        goToSlide(index);
        startAutoplay();
    };

    container.addEventListener('mouseenter', mouseEnterHandler);

    container.addEventListener('mouseleave', mouseLeaveHandler);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', dotClickHandler(index));
    });

    updateSlides();
    updateIndicators();
    startAutoplay();
})();
