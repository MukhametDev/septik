export function initWidget() {
  const toggleBtn = document.querySelector('.widget__toggle');
  const menu = document.querySelector('.widget__menu');
  
  if (!toggleBtn || !menu) return;

  // Убираем hidden чтобы управлять через opacity/transform
  menu.removeAttribute('hidden');

  function toggleMenu() {
    toggleBtn.classList.toggle('active');
    menu.classList.toggle('open');
  }

  function closeMenu() {
    toggleBtn.classList.remove('active');
    menu.classList.remove('open');
  }

  toggleBtn.addEventListener('click', toggleMenu);

  // Закрываем меню при клике вне виджета
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.widget')) {
      closeMenu();
    }
  });

  // Закрываем меню при клике на кнопку внутри меню (например, при вызове модалки)
  menu.querySelectorAll('.widget__menu-item').forEach(item => {
    item.addEventListener('click', closeMenu);
  });
}
