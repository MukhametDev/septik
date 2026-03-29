// ─── Header: sticky + бургер + active nav ────────────────────────────────────
export function initHeader() {
  const header  = document.querySelector('.header');
  const burger  = document.querySelector('.header__burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const navLinks = document.querySelectorAll('.header__nav a, .mobile-menu a[href^="#"]');

  // Sticky: добавляем класс при скролле
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Бургер-меню
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.classList.toggle('active', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Закрытие при клике по ссылке в мобильном меню
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Active nav link при скролле
  const sections = Array.from(document.querySelectorAll('section[id]'));

  const updateActive = () => {
    const scrollY = window.scrollY + (header?.offsetHeight ?? 0) + 40;
    let current   = '';

    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY) current = sec.id;
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}
