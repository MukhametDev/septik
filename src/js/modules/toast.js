// ─── Toast уведомления ────────────────────────────────────────────────────────
let container = null;

function getContainer() {
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

/**
 * @param {object} opts
 * @param {'success'|'error'} opts.type
 * @param {string} opts.title
 * @param {string} [opts.text]
 * @param {number} [opts.duration=5000]
 */
export function showToast({ type = 'success', title, text = '', duration = 5000 }) {
  const c = getContainer();

  const svgSuccess = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>`;
  const svgError   = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"/></svg>`;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <div class="toast__icon">${type === 'success' ? svgSuccess : svgError}</div>
    <div class="toast__body">
      <div class="toast__title">${title}</div>
      ${text ? `<div class="toast__text">${text}</div>` : ''}
    </div>
    <button class="toast__close" aria-label="Закрыть">×</button>
  `;

  c.appendChild(toast);

  // Анимация появления
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  const remove = () => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  };

  toast.querySelector('.toast__close').addEventListener('click', remove);

  if (duration > 0) setTimeout(remove, duration);

  return { remove };
}
