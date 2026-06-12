/*  ==========================================================================
    Archivo: projects.js
    Descripción: Genera las cards del grid de proyectos con formato
    CoverFlow 3D. Cada card usa etiqueta <picture> con WEBP, JPG y
    SVG fallback. Los datos incluyen título, categoría, descripción.
    NOTA: Generado con asistencia de IA (opencode).
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Datos -> 3. Funciones -> 4. Inicializacion
    ========================================================================== */

(function () {
    'use strict';

    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    const projectsData = [
        {
            title: 'Migración Cloud Azure',
            category: 'Cloud Computing',
            slug: 'proyecto-migracion-nube',
            description: 'Migración completa de infraestructura de datos on-premise a Azure para Dichter & Neira, incluyendo SQL Server, Azure Data Factory y Databricks.'
        },
        {
            title: 'Data Warehouse Corporativo',
            category: 'Business Intelligence',
            slug: 'proyecto-data-warehouse',
            description: 'Diseño e implementación de Data Warehouse empresarial con Power BI, SSIS y modelado dimensional para Dafiti.'
        },
        {
            title: 'Automatización ETL',
            category: 'Data Engineering',
            slug: 'proyecto-automatizacion-etl',
            description: 'Pipeline ETL automatizado con Azure Data Factory reduciendo tiempos de procesamiento en un 60% para SONDA.'
        },
        {
            title: 'Optimización SQL',
            category: 'Performance Tuning',
            slug: 'proyecto-optimizacion-sql',
            description: 'Proyecto de tuning y optimización de consultas SQL Server, reduciendo latencias críticas en bases de datos transaccionales.'
        }
    ];

    const getPictureHtml = (slug, alt) => {
        return '<picture>' +
            '<source srcset="assets/' + slug + '.svg" type="image/svg+xml">' +
            '<img src="assets/' + slug + '.svg" alt="' + alt + '" class="projects__card-image" loading="lazy">' +
            '</picture>';
    };

    const createProjectCardHtml = (project) => {
        return '<div class="projects__card-image-wrapper">' +
            getPictureHtml(project.slug, project.title) +
            '</div>' +
            '<div class="projects__card-content">' +
            '<span class="projects__card-category">' + project.category + '</span>' +
            '<h3 class="projects__card-title">' + project.title + '</h3>' +
            '<p class="projects__card-description">' + project.description + '</p>' +
            '</div>';
    };

    const createProjectCards = () => {
        projectsData.forEach((project) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'projects__card';
            card.innerHTML = createProjectCardHtml(project);
            projectsGrid.appendChild(card);
        });
    };

    const getCardStyle = (offset) => {
        const absOffset = Math.abs(offset);
        const direction = offset > 0 ? 1 : -1;

        const styleMap = {
            0: 'translateX(-50%) translateY(-50%) translateZ(0) scale(1)',
            1: 'translateX(calc(-50% + ' + (direction * 120) + 'px)) translateY(-50%) translateZ(-100px) scale(0.85)',
            2: 'translateX(calc(-50% + ' + (direction * 240) + 'px)) translateY(-50%) translateZ(-200px) scale(0.7)'
        };

        const transform = styleMap[absOffset] || 'translateX(-50%) translateY(-50%) translateZ(-300px) scale(0.5)';
        const opacity = absOffset <= 1 ? String(1 - absOffset * 0.4) : '0';
        const zIndex = String(3 - absOffset);

        return { transform, opacity, zIndex };
    };

    const positionCards = (cards, centerIndex) => {
        cards.forEach((card, index) => {
            const offset = index - centerIndex;
            const style = getCardStyle(offset);

            card.style.transform = style.transform;
            card.style.opacity = style.opacity;
            card.style.zIndex = style.zIndex;
        });
    };

    const handleCardClick = (cards, card) => {
        return () => {
            const centerIndex = Array.from(cards).indexOf(card);
            positionCards(cards, centerIndex);
        };
    };

    const initCoverFlow = () => {
        const cards = projectsGrid.querySelectorAll('.projects__card');

        cards.forEach((card) => {
            card.addEventListener('click', handleCardClick(cards, card));
        });

        positionCards(cards, 0);
    };

    createProjectCards();
    initCoverFlow();
})();
