/*  ==========================================================================
    Archivo: form.js
    Descripcion: Validacion en tiempo real del formulario de contacto.
    Verifica nombre, email y mensaje en blur y al escribir.
    Envia con fetch a Formspree.
    --------------------------------------------------------------------------
    Orden: 1. Constantes -> 2. Variables -> 3. Funciones ->
    4. Asignacion de eventos
    ========================================================================== */

(function () {
    'use strict';

    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');
    const nameError = document.getElementById('formNameError');
    const emailError = document.getElementById('formEmailError');
    const messageError = document.getElementById('formMessageError');
    const submitBtn = document.getElementById('formSubmit');

    const setFieldValidity = (input, errorEl, isValid) => {
        input.classList.remove('is-valid', 'is-invalid');
        input.classList.add(isValid ? 'is-valid' : 'is-invalid');
        input.setAttribute('aria-invalid', !isValid);
        errorEl.classList.toggle('is-visible', !isValid);
    };

    const validateName = () => {
        const isValid = nameInput.value.trim().length > 0;
        setFieldValidity(nameInput, nameError, isValid);
        return isValid;
    };

    const validateEmail = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(emailInput.value.trim());
        setFieldValidity(emailInput, emailError, isValid);
        return isValid;
    };

    const validateMessage = () => {
        const isValid = messageInput.value.trim().length > 0;
        setFieldValidity(messageInput, messageError, isValid);
        return isValid;
    };

    const validateAll = () => {
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        return isNameValid && isEmailValid && isMessageValid;
    };

    const handleFormResponse = (response) => {
        if (response.ok) {
            submitBtn.textContent = 'Mensaje enviado';
            submitBtn.style.background = 'var(--color-success)';
            form.reset();
            nameInput.classList.remove('is-valid');
            emailInput.classList.remove('is-valid');
            messageInput.classList.remove('is-valid');
        } else {
            throw new Error('Error al enviar');
        }
    };

    const handleFormError = () => {
        submitBtn.textContent = 'Error - Intentar de nuevo';
    };

    const resetSubmitButton = () => {
        submitBtn.classList.remove('is-loading');
        setTimeout(() => {
            submitBtn.textContent = 'Enviar mensaje';
            submitBtn.style.background = '';
        }, 3000);
    };

    const submitHandler = (e) => {
        e.preventDefault();
        if (!validateAll()) return;

        submitBtn.classList.add('is-loading');
        submitBtn.textContent = 'Enviando...';

        const formData = new FormData(form);

        fetch(form.action, {
            method: form.method,
            body: formData,
            headers: { Accept: 'application/json' }
        })
            .then(handleFormResponse)
            .catch(handleFormError)
            .finally(resetSubmitButton);
    };

    const onBlurValidateHandler = (validateFn) => () => validateFn();

    const onInputRevalidateHandler = (input, validateFn) => () => {
        if (input.classList.contains('is-invalid')) validateFn();
    };

    nameInput.addEventListener('blur', onBlurValidateHandler(validateName));
    emailInput.addEventListener('blur', onBlurValidateHandler(validateEmail));
    messageInput.addEventListener('blur', onBlurValidateHandler(validateMessage));

    nameInput.addEventListener('input', onInputRevalidateHandler(nameInput, validateName));
    emailInput.addEventListener('input', onInputRevalidateHandler(emailInput, validateEmail));
    messageInput.addEventListener('input', onInputRevalidateHandler(messageInput, validateMessage));

    form.addEventListener('submit', submitHandler);
})();
