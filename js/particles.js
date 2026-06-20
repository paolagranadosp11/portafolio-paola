/*  ==========================================================================
    Archivo: js/particles.js
    Descripción: Sistema de partículas mejorado para el hero canvas.
    Las partículas flotan sobre el video de fondo y reaccionan al
    movimiento del mouse en toda la sección hero: se desplazan
    suavemente hacia el cursor con un efecto de atracción magnética.
    Incluye respiración individual, aurora ambiental y conexiones que
    pulsan al acercarse al cursor.
    Responsabilidad: animación del canvas del hero exclusivamente.

    Orden: 1. Constantes -> 2. Variables -> 3. Funciones -> 4. Eventos
    ========================================================================== */

(function () {
    'use strict';

    const heroCanvas = document.getElementById('heroCanvas');
    if (!heroCanvas) return;

    const heroSection = document.getElementById('hero');
    const ctx         = heroCanvas.getContext('2d');

    /*  Configuración de partículas y conexiones  */
    const particleCount  = 95;
    const connectionDist = 145;
    const mouseDist      = 200;
    const auroraSpeed    = 0.00025;

    /* Fuerza de atracción del mouse sobre las partículas (0 = ninguna) */
    const mousePull      = 0.012;

    let particles  = [];
    let mouseX     = -2000;
    let mouseY     = -2000;
    let animationId = null;
    let isVisible   = true;
    let auroraAngle = 0;

    const resizeCanvas = () => {
        heroCanvas.width  = heroSection ? heroSection.offsetWidth  : window.innerWidth;
        heroCanvas.height = heroSection ? heroSection.offsetHeight : window.innerHeight;
    };

    /*  Crea una partícula con propiedades aleatorias. Cada partícula tiene
        su propio ciclo de respiración (breathOffset) y color en el espectro
        cian → azul para variedad visual. */
    const createParticle = () => ({
        x:           Math.random() * heroCanvas.width,
        y:           Math.random() * heroCanvas.height,
        vx:          (Math.random() - 0.5) * 0.5,
        vy:          (Math.random() - 0.5) * 0.5,
        radius:      Math.random() * 1.9 + 0.5,
        baseOpacity: Math.random() * 0.45 + 0.15,
        breathOffset: Math.random() * Math.PI * 2,
        breathSpeed: Math.random() * 0.02 + 0.008,
        /* Hue entre 185 (cian) y 220 (azul) para variedad */
        hue:         Math.floor(Math.random() * 35) + 185,
        isStar:      Math.random() < 0.1
    });

    const createParticles = () => {
        particles = Array.from({ length: particleCount }, createParticle);
    };

    /*  Dibuja el degradado de aurora ambiental en el fondo del canvas.
        Usa dos orbes de color que orbitan lentamente. */
    const drawAurora = () => {
        const cx = heroCanvas.width;
        const cy = heroCanvas.height;

        const x1 = cx * 0.3 + Math.cos(auroraAngle) * cx * 0.2;
        const y1 = cy * 0.4 + Math.sin(auroraAngle * 0.7) * cy * 0.15;
        const r1 = Math.min(cx, cy) * 0.55;

        const grad1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
        grad1.addColorStop(0, 'rgba(0, 80, 120, 0.1)');
        grad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, cx, cy);

        const x2 = cx * 0.7 + Math.cos(auroraAngle * 0.6 + 2) * cx * 0.18;
        const y2 = cy * 0.6 + Math.sin(auroraAngle * 0.9) * cy * 0.12;
        const r2 = Math.min(cx, cy) * 0.45;

        const grad2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
        grad2.addColorStop(0, 'rgba(26, 75, 140, 0.07)');
        grad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, cx, cy);

        auroraAngle += auroraSpeed;
    };

    /*  Actualiza la posición de una partícula con rebote en los bordes
        y atracción suave hacia el cursor del mouse. */
    const updateParticle = (p) => {
        /* Atracción magnética hacia el cursor del mouse */
        const dxm = mouseX - p.x;
        const dym = mouseY - p.y;
        const distM = Math.sqrt(dxm * dxm + dym * dym);

        if (distM < mouseDist && distM > 0) {
            const strength = (1 - distM / mouseDist) * mousePull;
            p.vx += (dxm / distM) * strength;
            p.vy += (dym / distM) * strength;
        }

        /* Limitar velocidad máxima para evitar disparos  */
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 2.5) {
            p.vx = (p.vx / speed) * 2.5;
            p.vy = (p.vy / speed) * 2.5;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.breathOffset += p.breathSpeed;

        /* Fricción ligera para que las partículas no se disparen  */
        p.vx *= 0.98;
        p.vy *= 0.98;

        /* Rebote en los bordes del canvas  */
        if (p.x < 0 || p.x > heroCanvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > heroCanvas.height) p.vy *= -1;

        p.x = Math.max(0, Math.min(heroCanvas.width,  p.x));
        p.y = Math.max(0, Math.min(heroCanvas.height, p.y));
    };

    /*  Dibuja una partícula con su opacidad de "respiración" aplicada  */
    const drawParticle = (p) => {
        const breath  = Math.sin(p.breathOffset) * 0.25;
        const opacity = Math.max(0.05, p.baseOpacity + breath);

        ctx.beginPath();

        if (p.isStar) {
            /* Partículas estrella — ligeramente más grandes y brillantes */
            ctx.arc(p.x, p.y, p.radius * 1.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.75})`;
        } else {
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${opacity})`;
        }

        ctx.fill();
    };

    /*  Dibuja las líneas de conexión entre partículas cercanas  */
    const drawConnections = (p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
            const p2   = particles[j];
            const dx   = p.x - p2.x;
            const dy   = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDist) {
                const alpha = (1 - dist / connectionDist) * 0.2;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
                ctx.lineWidth   = 0.6;
                ctx.stroke();
            }
        }
    };

    /*  Dibuja la conexión entre la partícula y el cursor con pulso de brillo  */
    const drawMouseConnection = (p) => {
        const dxm   = p.x - mouseX;
        const dym   = p.y - mouseY;
        const distM = Math.sqrt(dxm * dxm + dym * dym);

        if (distM < mouseDist) {
            const alpha = (1 - distM / mouseDist) * 0.65;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth   = 0.9;
            ctx.stroke();
        }
    };

    const drawFrame = () => {
        if (!isVisible) return;
        ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
        drawAurora();
        particles.forEach((p, i) => {
            updateParticle(p);
            drawParticle(p);
            drawConnections(p, i);
            drawMouseConnection(p);
        });
        animationId = requestAnimationFrame(drawFrame);
    };

    const startAnimation = () => {
        if (!isVisible) {
            isVisible = true;
            drawFrame();
        }
    };

    const stopAnimation = () => {
        isVisible = false;
        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    };

    /*  Convierte coordenadas del mouse al espacio del canvas del hero.
        Se escucha en la sección hero completa (no solo el canvas) para
        que el movimiento funcione sobre el video y el contenido de texto. */
    const mouseMoveHandler = (e) => {
        const rect = heroSection
            ? heroSection.getBoundingClientRect()
            : heroCanvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    };

    /*  Cuando el mouse sale de la sección, las partículas vuelven
        gradualmente a su movimiento aleatorio  */
    const mouseLeaveHandler = () => {
        mouseX = -2000;
        mouseY = -2000;
    };

    const resizeHandler = () => {
        resizeCanvas();
        createParticles();
    };

    resizeCanvas();
    createParticles();

    /*  Escuchar el movimiento en la sección hero completa para cubrir
        tanto el video de fondo como el texto de contenido  */
    const target = heroSection || heroCanvas;
    target.addEventListener('mousemove', mouseMoveHandler);
    target.addEventListener('mouseleave', mouseLeaveHandler);
    window.addEventListener('resize', resizeHandler);

    /*  Pausa la animación cuando el hero sale del viewport para
        ahorrar CPU y batería en dispositivos móviles. */
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.isIntersecting ? startAnimation() : stopAnimation();
        });
    }, { threshold: 0.05 });

    heroObserver.observe(heroSection || heroCanvas);
    drawFrame();
})();
