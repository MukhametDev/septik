// ─── Scroll-анимации через IntersectionObserver ────────────────────────────────
export function initAnimations() {
  const elements = document.querySelectorAll('.js-animate');
  if (!elements.length) return;

  // Если браузер не поддерживает IO — просто показываем элементы
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('animated'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // показываем один раз
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach(el => observer.observe(el));
}
