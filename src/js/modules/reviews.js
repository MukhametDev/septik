// ─── Слайдер отзывов ─────────────────────────────────────────────────────────
export function initReviews() {
  const slider  = document.querySelector('.reviews__slider');
  if (!slider) return;

  const track   = slider.querySelector('.reviews__track');
  const cards   = Array.from(track.querySelectorAll('.reviews__card'));
  const prevBtn = slider.querySelector('.reviews__prev');
  const nextBtn = slider.querySelector('.reviews__next');
  const dotsEl  = slider.querySelector('.reviews__dots');

  if (!cards.length) return;

  let current = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 5000;

  function getVisible() {
    const w = window.innerWidth;
    if (w >= 992) return 3;
    if (w >= 768) return 2;
    return 1;
  }

  function totalSlides() {
    return Math.max(0, cards.length - getVisible() + 1);
  }

  function buildDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    const total = totalSlides();
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.addEventListener('click', () => {
        go(i);
        startAutoplay();
      });
      dotsEl.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsEl) return;
    dotsEl.querySelectorAll('span').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function go(index) {
    const total = totalSlides();
    // Логика зацикливания
    if (index < 0) {
      current = total - 1;
    } else if (index >= total) {
      current = 0;
    } else {
      current = index;
    }

    const gap     = 20; // px, должен совпадать с CSS gap
    const cardW   = cards[0]?.offsetWidth ?? 0;
    const offset  = current * (cardW + gap);

    track.style.transform = `translateX(-${offset}px)`;

    if (prevBtn) prevBtn.disabled = false;
    if (nextBtn) nextBtn.disabled = false;

    updateDots();
  }

  function nextSlide() {
    go(current + 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      go(current - 1);
      startAutoplay();
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      go(current + 1);
      startAutoplay();
    });
  }

  // Touch/swipe
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { 
    touchStartX = e.touches[0].clientX; 
    stopAutoplay();
  }, { passive: true });
  
  slider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      go(current + (diff > 0 ? 1 : -1));
    }
    startAutoplay();
  });

  // Пауза при наведении
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);

  buildDots();
  go(0);
  startAutoplay();

  // Пересчёт при ресайзе
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots();
      go(Math.min(current, totalSlides() - 1));
    }, 150);
  });
}
