// ─── Универсальная модалка ────────────────────────────────────────────────────
let modal    = null;
let focusTrap = null;

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function openModal(source) {
  if (!modal) return;

  // Ставим источник в badge и скрытое поле формы
  const badge = modal.querySelector('.modal__source-badge');
  if (badge) badge.textContent = source ?? '';

  const form = modal.querySelector('.modal__form');
  if (form) form.dataset.source = source ?? 'modal';

  // Сбрасываем в состояние формы (если был экран успеха)
  const formView    = modal.querySelector('.modal__form-view');
  const successView = modal.querySelector('.modal__success');
  if (formView)    formView.hidden    = false;
  if (successView) successView.hidden = true;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Фокус на первое поле
  setTimeout(() => {
    const first = modal.querySelector(FOCUSABLE);
    first?.focus();
  }, 100);
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  // Возвращаем фокус на кнопку-триггер
  focusTrap?.focus();
}

function trapFocus(e) {
  if (!modal?.classList.contains('open')) return;
  const focusables = Array.from(modal.querySelectorAll(FOCUSABLE));
  if (!focusables.length) return;

  const first = focusables[0];
  const last  = focusables[focusables.length - 1];

  if (e.key === 'Tab') {
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

export function initModal() {
  modal = document.getElementById('modal');
  if (!modal) return;

  // Кнопки-триггеры
  document.addEventListener('click', e => {
    const trigger = e.target.closest('.js-open-modal');
    if (trigger) {
      e.preventDefault();
      focusTrap = trigger;
      openModal(trigger.dataset.source ?? 'modal');
    }
  });

  // Закрытие: оверлей и кнопка ×
  modal.addEventListener('click', e => {
    if (e.target.closest('.js-modal-close') || e.target === modal.querySelector('.modal__overlay')) {
      closeModal();
    }
  });

  // Закрытие: Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    trapFocus(e);
  });
}
