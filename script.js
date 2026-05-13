const hamburger = document.getElementById('hamburger_icon');
const closeBtn = document.getElementById('close_icon');
const nav = document.querySelector('.main__navigation--active');

hamburger.addEventListener('click', () => {
  nav.classList.add('main__navigation--open');
  document.querySelector('.nav__overlay').classList.add('open');
});

closeBtn.addEventListener('click', () => {
  nav.classList.remove('main__navigation--open');
  document.querySelector('.nav__overlay').classList.remove('open');
});


const slides = document.querySelectorAll('.slider__item, .slider__item--active');
let currentIndex = 0;

function attachArrowListeners() {

  slides.forEach(slide => {
    const prev = slide.querySelectorAll('.arrow__button')[0];
    const next = slide.querySelectorAll('.arrow__button')[1];
    if (prev) {
      prev.replaceWith(prev.cloneNode(true));
    }
    if (next) {
      next.replaceWith(next.cloneNode(true));
    }
  });

  const activeSlide = slides[currentIndex];
  const prevBtn = activeSlide.querySelectorAll('.arrow__button')[0];
  const nextBtn = activeSlide.querySelectorAll('.arrow__button')[1];
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
      goToSlide(currentIndex);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
      goToSlide(currentIndex);
    });
  }
}

function goToSlide(index) {
  slides.forEach(slide => {
    slide.classList.remove('slider__item--active');
    slide.classList.add('slider__item');
  });
  slides[index].classList.remove('slider__item');
  slides[index].classList.add('slider__item--active');
  currentIndex = index;
  attachArrowListeners();
}


goToSlide(currentIndex);