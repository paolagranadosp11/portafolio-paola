/*  ==========================================================================
    Archivo: accordion.js
    Descripción: Acordeón interactivo para la sección de habilidades.
    Cada panel se expande/colapsa al hacer clic en su encabezado.
    Usa la convencion 'has' para variables booleanas.
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variable -> 3. Funciones -> 4. Inicializacion
    ========================================================================== */

(function () {
    'use strict';

    const skillItems = document.querySelectorAll('.skill__item');
    let hasAccordionOpen = false;

    const getSkillDescription = (name) => {
        const descriptions = {
            'SQL Server': 'Experiencia en administración, tuning, alta disponibilidad, replicación y SSIS/SSRS.',
            'PostgreSQL': 'Gestión de instancias, optimización de consultas, particionamiento y backup automation.',
            'Azure & ADF': 'Migración cloud, Data Factory, Databricks, Blob Storage y DevOps pipelines.',
            'AWS': 'EC2, RDS, S3, Lambda, CloudWatch y arquitectura de alta disponibilidad.',
            'Power BI': 'Dashboards interactivos, DAX, Power Query, modelado de datos y reporting corporativo.',
            'Oracle & MongoDB': 'Administración de instancias Oracle RAC y bases documentales NoSQL MongoDB.'
        };
        return descriptions[name] || 'Habilidad técnica especializada con amplia experiencia en entornos de producción.';
    };

    const closeOtherPanels = (currentItem) => {
        if (!hasAccordionOpen) return;

        skillItems.forEach((otherItem) => {
            if (otherItem === currentItem) return;
            const otherToggle = otherItem.querySelector('.skill__toggle');
            const otherDetail = otherItem.querySelector('.skill__detail');
            if (otherToggle && otherDetail && otherToggle.getAttribute('aria-expanded') === 'true') {
                otherToggle.setAttribute('aria-expanded', 'false');
                otherDetail.classList.remove('is-expanded');
                otherToggle.querySelector('.skill__toggle-icon').textContent = '+';
            }
        });
    };

    const setPanelState = (item, toggleBtn, detail, shouldExpand) => {
        toggleBtn.setAttribute('aria-expanded', shouldExpand.toString());
        detail.classList.toggle('is-expanded', shouldExpand);
        toggleBtn.querySelector('.skill__toggle-icon').textContent = shouldExpand ? '\u2212' : '+';
        hasAccordionOpen = shouldExpand;
    };

    const togglePanel = (item, toggleBtn, detail) => {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';

        closeOtherPanels(item);
        setPanelState(item, toggleBtn, detail, !isExpanded);
    };

    const createToggleButton = (item) => {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'skill__toggle flex-center';
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Ver detalle de habilidad');
        toggleBtn.innerHTML = '<span class="skill__toggle-icon">+</span>';

        const toggleBtnClickHandler = (e) => {
            e.stopPropagation();
            const detail = item.querySelector('.skill__detail');
            togglePanel(item, toggleBtn, detail);
        };

        toggleBtn.addEventListener('click', toggleBtnClickHandler);

        return toggleBtn;
    };

    const createDetailPanel = (item) => {
        const detail = document.createElement('div');
        detail.className = 'skill__detail';

        const skillName = item.querySelector('.skill__name');
        const name = skillName ? skillName.textContent.trim() : '';

        const detailContent = document.createElement('p');
        detailContent.textContent = getSkillDescription(name);

        detail.appendChild(detailContent);
        return detail;
    };

    const createAccordion = () => {
        skillItems.forEach((item) => {
            const header = item.querySelector('.skill__header');
            if (!header) return;

            const toggleBtn = createToggleButton(item);
            header.appendChild(toggleBtn);

            const detail = createDetailPanel(item);
            item.appendChild(detail);
        });
    };

    createAccordion();
})();
