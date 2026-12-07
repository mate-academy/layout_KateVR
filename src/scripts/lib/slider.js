const TOTAL = 5;

export function initSlider() {
  const slider = document.querySelector('.product__slider');

  if (!slider) {
    return;
  }

  const slides = slider.querySelector('.product__slides');
  const counter = document.querySelector('.product__counter');
  const dots = document.querySelectorAll('.product__dot');
  const [prev, next] = document.querySelectorAll('.product__control');

  for (let i = 0; i < TOTAL; i += 1) {
    const item = document.createElement('li');
    item.className = 'product__slide';

    const img = document.createElement('img');
    img.className = 'product__img';
    img.src = 'src/images/product-photo.webp';
    img.alt = 'KAT loco sensor on a belt';
    img.loading = 'lazy';

    item.appendChild(img);
    slides.appendChild(item);
  }

  let index = 0;

  function update() {
    slides.style.transform = `translateX(-${index * 100}%)`;

    if (counter) {
      counter.textContent = `${index + 1}/${TOTAL}`;
    }

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('product__dot--active', dotIndex === index);
    });
  }

  prev.addEventListener('click', () => {
    index = (index - 1 + TOTAL) % TOTAL;
    update();
  });

  next.addEventListener('click', () => {
    index = (index + 1) % TOTAL;
    update();
  });

  update();
}
