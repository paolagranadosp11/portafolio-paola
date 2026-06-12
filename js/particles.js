/*  ==========================================================================
    Archivo: particles.js
    Descripción: Sistema de partículas animadas para el hero canvas.
    Las partículas se conectan entre sí y con el cursor del mouse.
    La animación se pausa cuando el hero no es visible para ahorrar CPU.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Asignacion
    ========================================================================== */

(function () {
    'use strict';

    const heroCanvas = document.getElementById('heroCanvas');
    if (!heroCanvas) return;

    const ctx = heroCanvas.getContext('2d');
    const particleCount = 80;
    let particles = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let animationId = null;
    let isVisible = true;

    const resizeCanvas = () => {
        heroCanvas.width = heroCanvas.parentElement.offsetWidth;
        heroCanvas.height = heroCanvas.parentElement.offsetHeight;
    };

    const createParticles = () => {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * heroCanvas.width,
                y: Math.random() * heroCanvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    };

    const updateParticle = (p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > heroCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > heroCanvas.height) p.vy *= -1;
    };

    const drawParticle = (p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, ' + p.opacity + ')';
        ctx.fill();
    };

    const drawConnections = (p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
                const lineOpacity = (1 - dist / 150) * 0.3;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = 'rgba(0, 212, 255, ' + lineOpacity + ')';
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    };

    const drawMouseConnection = (p) => {
        const dxm = p.x - mouseX;
        const dym = p.y - mouseY;
        const distM = Math.sqrt(dxm * dxm + dym * dym);

        if (distM < 200) {
            const lineOpacityM = (1 - distM / 200) * 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = 'rgba(0, 212, 255, ' + lineOpacityM + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    };

    const drawParticles = () => {
        if (!isVisible) return;
        ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);

        particles.forEach((p, i) => {
            updateParticle(p);
            drawParticle(p);
            drawConnections(p, i);
            drawMouseConnection(p);
        });

        animationId = requestAnimationFrame(drawParticles);
    };

    const startAnimation = () => {
        if (!isVisible && animationId === null) {
            isVisible = true;
            drawParticles();
        }
    };

    const stopAnimation = () => {
        isVisible = false;
        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    };

    const mouseMoveHandler = (e) => {
        const rect = heroCanvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    };

    const resizeHandler = () => {
        resizeCanvas();
        createParticles();
    };

    resizeCanvas();
    createParticles();

    heroCanvas.addEventListener('mousemove', mouseMoveHandler);
    window.addEventListener('resize', resizeHandler);

    /*  Pausa la animación cuando el hero no es visible para
        ahorrar ciclos de CPU y batería en dispositivos móviles. */
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                startAnimation();
            } else {
                stopAnimation();
            }
        });
    }, { threshold: 0.1 });

    heroObserver.observe(heroCanvas.parentElement);

    drawParticles();
})();
