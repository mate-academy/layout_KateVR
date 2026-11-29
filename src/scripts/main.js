'use strict';

const menuToggle = document.querySelector('.menu-toggle');
const menuLinks = document.querySelectorAll('.menu .menu__link');

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.checked = false;
  });
});

const langList = document.querySelector('#lang-list');
const langLinks = document.querySelectorAll('.lang__link');

langLinks.forEach((link) => {
  link.addEventListener('click', () => {
    langList.hidePopover();
  });
});

// ---------- валідація (спільна для всіх форм) ----------
function getField(control) {
  return control.closest('.field, .card-number, .card-field');
}

function validate(control) {
  const field = getField(control);
  const label = field.querySelector('.field__label, .card-number__label, .card-field__label');
  const block = ['card-number', 'card-field'].find((name) => field.classList.contains(name)) ?? 'field';
  const errorClass = `${block}--error`;

  if (!label.dataset.default) {
    label.dataset.default = label.textContent;
  }

  // номер картки = 4 інпути → перевіряємо всю групу; звичайне поле = один елемент
  const invalid = [...field.querySelectorAll('input, select, textarea')]
    .find((item) => !item.validity.valid);

  let message = '';
  if (invalid?.validity.valueMissing) {
    message = invalid.dataset.errorEmpty;
  } else if (invalid) {
    message = invalid.dataset.errorFormat;
  }

  field.classList.toggle(errorClass, Boolean(message));
  label.textContent = message || label.dataset.default;

  return !message;
}

function updateButton(button, form) {
  button.disabled = !form.checkValidity();
}

// перевірка на blur/input + обробка submit для однієї форми
function initForm(form, onSuccess) {
  const controls = form.querySelectorAll('input, select, textarea');

  controls.forEach((control) => {
    control.addEventListener('blur', (event) => {
      // перехід між 4 інпутами картки — це не вихід із поля
      if (!getField(control).contains(event.relatedTarget)) {
        validate(control);
      }
    });

    control.addEventListener('input', () => {
      if (getField(control).matches('.field--error, .card-number--error, .card-field--error')) {
        validate(control);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if ([...controls].map(validate).every(Boolean)) {
      onSuccess();
    }
  });
}

// ---------- форма контактів (поведінка як раніше) ----------
const contactsForm = document.querySelector('.contacts__form');
const contactsButton = contactsForm.querySelector('[type="submit"]');

updateButton(contactsButton, contactsForm);
contactsForm.addEventListener('input', () => updateButton(contactsButton, contactsForm));

initForm(contactsForm, () => {
  contactsForm.reset();
  updateButton(contactsButton, contactsForm);

});

// ---------- кроки замовлення ----------
const order = document.querySelector('.order');
const orderToggle = document.querySelector('.order-toggle');
const orderContent = order.querySelector('.order__content');
const orderComplete = order.querySelector('.order__complete');
const orderButton = order.querySelector('.order__submit');
const stepLinks = order.querySelectorAll('.order__link');
const shippingForm = document.querySelector('#order-shipping');
const paymentForm = document.querySelector('#order-payment');
const stepForms = { 1: shippingForm, 2: paymentForm };
let currentStep = 1;

function showStep(step) {
  currentStep = step;

  shippingForm.hidden = step !== 1;
  paymentForm.hidden = step !== 2;
  orderContent.hidden = step === 3;
  orderComplete.hidden = step !== 3;

  stepLinks.forEach((link) => {
    const linkStep = Number(link.dataset.step);
    link.classList.toggle('order__link--active', linkStep === step);
    link.disabled = step === 3 || linkStep >= step;   // лише назад, вперед — ніколи
  });

  const form = stepForms[step];
  if (form) {
    orderButton.setAttribute('form', form.id);         // кнопка відправляє видиму форму
    orderButton.textContent = step === 1 ? 'Purchase' : 'Purchase';
    updateButton(orderButton, form);
  }
}

stepLinks.forEach((link) => {
  link.addEventListener('click', () => showStep(Number(link.dataset.step)));
});

// кнопка активна лише коли видима форма правильна (зміна select теж генерує "input")
order.addEventListener('input', () => {
  if (stepForms[currentStep]) {
    updateButton(orderButton, stepForms[currentStep]);
  }
});

// ---------- лише цифри в полях картки ----------
// (обробники додаються ДО initForm, щоб валідація бачила вже очищене значення)
const cardExpiry = paymentForm.querySelector('#card-expiry');
const cardCvv = paymentForm.querySelector('#card-cvv');

cardCvv.addEventListener('input', () => {
  cardCvv.value = cardCvv.value.replace(/\D/g, '');
});

// MM / YY: тільки цифри, слеш ставиться автоматично після 3-ї цифри
cardExpiry.addEventListener('input', () => {
  const digits = cardExpiry.value.replace(/\D/g, '').slice(0, 4);
  cardExpiry.value = digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
});

// номер картки: лише цифри; після 4 цифр фокус переходить у наступний блок
const cardDigits = paymentForm.querySelectorAll('.card-number__digits');
cardDigits.forEach((input, index) => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '');
    if (input.value.length === 4 && cardDigits[index + 1]) {
      cardDigits[index + 1].focus();
    }
  });
});

initForm(shippingForm, () => showStep(2));
initForm(paymentForm, () => showStep(3));

// "Back to homepage" закриває вікно → наступного разу нове замовлення з початку
orderToggle.addEventListener('change', () => {
  if (!orderToggle.checked && currentStep === 3) {
    shippingForm.reset();
    paymentForm.reset();
    showStep(1);
  }
});

showStep(1);
const videoToggle = document.querySelector('.video-toggle');
const videoIframe = document.querySelector('.video__iframe');

videoToggle.addEventListener('change', () => {
  // src тільки поки модалка відкрита: при закритті відео зупиняється
  videoIframe.src = videoToggle.checked ? videoIframe.dataset.src : '';
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && videoToggle.checked) {
    videoToggle.checked = false;
    videoToggle.dispatchEvent(new Event('change'));
  }
});
