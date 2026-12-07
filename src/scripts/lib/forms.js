export function validateForm(form) {
  let isValid = true;

  form.querySelectorAll('input, select, textarea').forEach((control) => {
    const field = control.closest('.field');

    if (control.required && !control.value.trim()) {
      isValid = false;
      showError(field, control, control.dataset.msgEmpty || 'Please, fill this field*');
    } else if (control.value && !control.checkValidity()) {
      isValid = false;
      showError(field, control, control.dataset.msgInvalid || 'Incorrect value*');
    } else {
      clearError(field, control);
    }
  });

  return isValid;
}

export function resetForm(form) {
  form.reset();

  form.querySelectorAll('.field').forEach((field) => {
    field.classList.remove('field--error');

    const label = field.querySelector('.field__label');

    if (label && label.dataset.default) {
      label.textContent = label.dataset.default;
    }
  });

  form.querySelectorAll('.order__card-digit--error').forEach((control) => {
    control.classList.remove('order__card-digit--error');
  });
}

function showError(field, control, message) {
  if (field) {
    const label = field.querySelector('.field__label');

    if (label) {
      if (!label.dataset.default) {
        label.dataset.default = label.textContent;
      }

      label.textContent = message;
    }

    field.classList.add('field--error');
  } else {
    control.classList.add('order__card-digit--error');
  }
}

function clearError(field, control) {
  if (field) {
    const label = field.querySelector('.field__label');

    if (label && label.dataset.default) {
      label.textContent = label.dataset.default;
    }

    field.classList.remove('field--error');
  } else {
    control.classList.remove('order__card-digit--error');
  }
}

export function initForms() {
  document.querySelectorAll('form[novalidate]').forEach((form) => {
    if (!form.classList.contains('order__form')) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!validateForm(form)) {
          return;
        }

        resetForm(form);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    form.addEventListener('input', (event) => {
      const control = event.target;

      if (!control.matches('input, select, textarea')) {
        return;
      }

      const field = control.closest('.field');

      if (
        (field && field.classList.contains('field--error'))
        || control.classList.contains('order__card-digit--error')
      ) {
        if (control.value.trim() && control.checkValidity()) {
          clearError(field, control);
        }
      }
    });
  });
}
