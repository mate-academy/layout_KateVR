import { validateForm, resetForm } from './forms.js';

export function initOrder() {
  const dialog = document.getElementById('dialog-order');

  if (!dialog) {
    return;
  }

  const forms = dialog.querySelectorAll('.order__form');
  const complete = dialog.querySelector('.order__complete');
  const steps = dialog.querySelectorAll('.order__step');
  const [shippingForm, paymentForm] = forms;

  function showStep(step) {
    forms.forEach((form) => {
      form.hidden = form.dataset.step !== String(step);
    });

    complete.hidden = step !== 3;

    steps.forEach((stepEl, index) => {
      stepEl.classList.toggle('order__step--active', index === step - 1);
    });

    dialog.scrollTo({ top: 0, behavior: 'smooth' });
  }

  shippingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (validateForm(shippingForm)) {
      showStep(2);
    }
  });

  paymentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!validateForm(paymentForm)) {
      return;
    }

    forms.forEach((form) => resetForm(form));
    showStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  complete.querySelector('.order__back').addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('close', () => {
    forms.forEach((form) => resetForm(form));
    showStep(1);
  });
}
