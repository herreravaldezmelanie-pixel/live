const track = document.querySelector('.carousel__track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.carousel__btn--next');
const prevButton = document.querySelector('.carousel__btn--prev');
const nav = document.querySelector('.carousel__nav');

// Crear indicadores
slides.forEach((_, i) => {
  const button = document.createElement('button');
  if (i === 0) button.classList.add('active');
  nav.appendChild(button);
});

const dots = Array.from(nav.children);
let currentIndex = 0;

// Función de movimiento
function moveToSlide(index) {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
  currentIndex = index;
}

// Botones
nextButton.addEventListener('click', () => {
  const nextIndex = (currentIndex + 1) % slides.length;
  moveToSlide(nextIndex);
});

prevButton.addEventListener('click', () => {
  const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
  moveToSlide(prevIndex);
});

// Dots
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => moveToSlide(index));
});

// Auto deslizar
setInterval(() => {
  const nextIndex = (currentIndex + 1) % slides.length;
  moveToSlide(nextIndex);
}, 5000);