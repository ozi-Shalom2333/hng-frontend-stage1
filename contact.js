(function() {
  'use strict';

  const form = document.getElementById('contact-form');
  const successElement = document.getElementById('success');

  const validators = {
    name: {
      pattern: /^[a-zA-Z\s'-]{2,50}$/,
      message: 'Please enter a valid name (2-50 characters)'
    },
    email: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: 'Please enter a valid email address'
    },
    subject: {
      pattern: /^.{3,100}$/,
      message: 'Subject must be 3-100 characters'
    },
    message: {
      pattern: /^[\s\S]{10,1000}$/,
      message: 'Message must be 10-1000 characters'
    }
  };

  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  function validateField(fieldName, value) {
    const validator = validators[fieldName];
    if (!validator) return { valid: true, message: '' };

    const valid = validator.pattern.test(value.trim());
    return {
      valid,
      message: valid ? '' : validator.message
    };
  }

  function showError(fieldName, message) {
    const errorElement = document.getElementById(`${fieldName}-error`);
    const inputElement = document.getElementById(fieldName);

    if (errorElement && inputElement) {
      errorElement.textContent = message;
      inputElement.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
  }

  function clearErrors() {
    Object.keys(validators).forEach(fieldName => {
      showError(fieldName, '');
    });
    if (successElement) successElement.textContent = '';
  }

  Object.keys(validators).forEach(fieldName => {
    const input = document.getElementById(fieldName);
    if (!input) return;

    const debouncedValidate = debounce(() => {
      const result = validateField(fieldName, input.value);
      if (!result.valid) {
        showError(fieldName, result.message);
      } else {
        showError(fieldName, '');
      }
    }, 300);

    input.addEventListener('blur', debouncedValidate);
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        debouncedValidate();
      }
    });
  });

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      clearErrors();

      const formData = {
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        subject: document.getElementById('subject')?.value || '',
        message: document.getElementById('message')?.value || ''
      };

      let isValid = true;
      Object.entries(formData).forEach(([fieldName, value]) => {
        const result = validateField(fieldName, value);
        if (!result.valid) {
          showError(fieldName, result.message);
          isValid = false;
        }
      });

      if (!isValid) return;

      if (successElement) {
        successElement.textContent = 'Thank you! Your message has been sent.';
        form.reset();

        setTimeout(() => {
          successElement.textContent = '';
        }, 5000);
      }
    });
  }
})();