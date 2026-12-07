export function initSlider() {
  const slider = document.querySelector('.product__slider');

  if (!slider) {
    return;
  }

  const total = slider.querySelectorAll('.product__slide').length;

  if (!total) {
    return;
  }

  const slides = slider.querySelector('.product__slides');
  const counter = document.querySelector('.product__counter');
  const dots = document.querySelectorAll('.product__dot');
  const [prev, next] = document.querySelectorAll('.product__control');

  let index = 0;

  function update() {
    slides.style.transform = `translateX(-${index * 100}%)`;

    if (counter) {
      counter.textContent = `${index + 1}/${total}`;
    }

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('product__dot--active', dotIndex === index);
    });
  }

  prev.addEventListener('click', () => {
    index = (index - 1 + total) % total;
    update();
  });

  next.addEventListener('click', () => {
    index = (index + 1) % total;
    update();
  });

  update();
}
