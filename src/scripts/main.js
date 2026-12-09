'use strict';

const header = document.querySelector('.header');
const burger = document.querySelector('.burger');
const menu = document.querySelector('#menu');

function setMenu(open) {
  header.classList.toggle('header--open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

burger.addEventListener('click', () => {
  setMenu(!header.classList.contains('header--open'));
});

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenu(false);
  }
});

const video = document.querySelector('#video');
const videoFrame = video.querySelector('.video__frame');

function openVideo(id) {
  const iframe = document.createElement('iframe');

  iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  iframe.title = 'KAT VR video';
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
  iframe.allowFullscreen = true;

  videoFrame.append(iframe);
  video.hidden = false;
}

function closeVideo() {
  video.hidden = true;
  videoFrame.replaceChildren();
}

document.querySelectorAll('[data-video-id]').forEach((button) => {
  button.addEventListener('click', () => {
    openVideo(button.dataset.videoId);
  });
});

video.addEventListener('click', (event) => {
  if (event.target === video || event.target.closest('.video__close')) {
    closeVideo();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !video.hidden) {
    closeVideo();
  }
});

const form = document.querySelector('#contact-form');
const formStatus = form.querySelector('.form__status');
const phonePattern = /^\+?(?:[\s\-()]*\d){7,15}[\s\-()]*$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(field) {
  const value = field.value.trim();
  let valid = true;

  if (field.name === 'name') {
    valid = value.length > 0;
  }

  if (field.name === 'email') {
    valid = emailPattern.test(value);
  }

  if (field.name === 'phone') {
    valid = phonePattern.test(value);
  }

  field.classList.toggle('is-invalid', !valid);

  return valid;
}

form.querySelectorAll('.form__field').forEach((field) => {
  field.addEventListener('input', () => {
    if (field.classList.contains('is-invalid')) {
      validate(field);
    }
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = [...form.querySelectorAll('[required]')];
  const results = fields.map(validate);

  formStatus.classList.remove('is-error');

  if (results.includes(false)) {
    formStatus.classList.add('is-error');
    formStatus.textContent =
      'Please fill in your name, a valid email and a phone number';
    fields[results.indexOf(false)].focus();

    return;
  }

  form.reset();
  formStatus.textContent = 'Thank you! We will reply within 15 minutes';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
