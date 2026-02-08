(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  const fields = {
    name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
    email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
    phone: { input: document.getElementById('phone'), error: document.getElementById('phoneError') },
    message: { input: document.getElementById('message'), error: document.getElementById('messageError') }
  };

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  function showError(fieldKey, message) {
    const { input, error } = fields[fieldKey];
    error.textContent = message;
    error.classList.add('visible');
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(fieldKey) {
    const { input, error } = fields[fieldKey];
    error.textContent = '';
    error.classList.remove('visible');
    input.setAttribute('aria-invalid', 'false');
  }

  function validateName() {
    const value = fields.name.input.value.trim();
    if (value.length === 0) {
      showError('name', 'Please enter your name.');
      return false;
    }
    clearError('name');
    return true;
  }

  function validateEmail() {
    const value = fields.email.input.value.trim();
    if (value.length === 0) {
      showError('email', 'Please enter your email address.');
      return false;
    }
    if (!emailRegex.test(value)) {
      showError('email', 'Please enter a valid email address (e.g. name@domain.com).');
      return false;
    }
    clearError('email');
    return true;
  }

  function validatePhone() {
    const value = fields.phone.input.value.trim();
    if (value.length === 0) {
      showError('phone', 'Please enter your phone number.');
      return false;
    }
    clearError('phone');
    return true;
  }

  function validateMessage() {
    const value = fields.message.input.value.trim();
    if (value.length === 0) {
      showError('message', 'Please enter a message.');
      return false;
    }
    clearError('message');
    return true;
  }

  function validateForm() {
    const nameOk = validateName();
    const emailOk = validateEmail();
    const phoneOk = validatePhone();
    const messageOk = validateMessage();
    return nameOk && emailOk && phoneOk && messageOk;
  }

  const formView = document.getElementById('formView');
  const successView = document.getElementById('successView');
  const successName = document.getElementById('successName');
  const successEmail = document.getElementById('successEmail');
  const successPhone = document.getElementById('successPhone');
  const successMessage = document.getElementById('successMessage');
  const submitAnotherBtn = document.getElementById('submitAnotherBtn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;
    successName.textContent = fields.name.input.value.trim();
    successEmail.textContent = fields.email.input.value.trim();
    successPhone.textContent = fields.phone.input.value.trim();
    successMessage.textContent = fields.message.input.value.trim();
    formView.hidden = true;
    successView.hidden = false;
    form.reset();
    Object.keys(fields).forEach(clearError);
  });

  submitAnotherBtn.addEventListener('click', function () {
    successView.hidden = true;
    formView.hidden = false;
  });

  fields.name.input.addEventListener('blur', validateName);
  fields.email.input.addEventListener('blur', validateEmail);
  fields.phone.input.addEventListener('blur', validatePhone);
  fields.message.input.addEventListener('blur', validateMessage);
})();
