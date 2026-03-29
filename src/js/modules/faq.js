// ─── FAQ Аккордеон ────────────────────────────────────────────────────────────
// Использует нативные <details>/<summary>
// Поведение: один открыт — остальные закрываются
export function initFaq() {
  const items = document.querySelectorAll('.faq__item');
  if (!items.length) return;

  items.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        // Закрываем все остальные
        items.forEach(other => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });
}
