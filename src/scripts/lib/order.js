import { validateForm, resetForm } from './forms.js';

export function initOrder() {
  const dialog = document.getElementById('dialog-order');

  if (!dialog) {
    return;
  }

  const forms = dialog.querySelectorAll('.order__form');
  const complete = dialog.querySelector('.order__complete');
  const steps = dialog.querySelectorAll('.order__step');

  function showStep(step) {
    forms.forEach((form) => {
      form.hidden = form.dataset.step !== String(step);
    });

    complete.hidden = step !== 3;

    steps.forEach((stepEl, index) => {
      stepEl.classList.toggle('order__step--active', index === step - 1);
    });
  }

  const [shippingForm, paymentForm] = forms;

  shippingForm.querySelector('.order__submit').addEventListener('click', () => {
    if (validateForm(shippingForm)) {
      showStep(2);
    }
  });

  paymentForm.querySelector('.order__submit').addEventListener('click', () => {
    if (validateForm(paymentForm)) {
      showStep(3);
    }
  });

  complete.querySelector('.order__back').addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('close', () => {
    showStep(1);
    forms.forEach((form) => resetForm(form));
  });
}
