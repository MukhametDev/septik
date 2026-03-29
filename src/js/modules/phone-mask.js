// ─── Маска телефона +7 (XXX) XXX-XX-XX ───────────────────────────────────────

function applyMask(input) {
  let value = input.value.replace(/\D/g, ''); // оставляем только цифры

  // Нормализуем: убираем ведущую 7 или 8
  if (value.startsWith('8') || value.startsWith('7')) {
    value = value.slice(1);
  }

  // Ограничиваем до 10 цифр
  value = value.slice(0, 10);

  // Форматируем
  let formatted = '+7';
  if (value.length > 0) formatted += ' (' + value.slice(0, 3);
  if (value.length >= 3) formatted += ') ' + value.slice(3, 6);
  if (value.length >= 6) formatted += '-' + value.slice(6, 8);
  if (value.length >= 8) formatted += '-' + value.slice(8, 10);

  input.value = formatted;
}

function onKeydown(e) {
  // Разрешаем служебные клавиши
  const allow = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
  if (allow.includes(e.key)) return;

  // Разрешаем Ctrl/Cmd + A/C/V/X
  if ((e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) return;

  // Блокируем нецифровые символы
  if (!/\d/.test(e.key)) e.preventDefault();
}

function onInput(e) {
  const input = e.target;
  const pos   = input.selectionStart;
  applyMask(input);

  // Восстанавливаем позицию курсора (приблизительно)
  const diff = input.value.length - (e.target._prevLen ?? input.value.length);
  input.setSelectionRange(pos + diff, pos + diff);
  e.target._prevLen = input.value.length;
}

function onFocus(e) {
  const input = e.target;
  if (!input.value) {
    input.value = '+7 (';
    // Ставим курсор в конец
    setTimeout(() => input.setSelectionRange(input.value.length, input.value.length), 0);
  }
}

function onBlur(e) {
  const input = e.target;
  // Если только шаблон — очищаем
  if (input.value === '+7 (' || input.value === '+7') {
    input.value = '';
  }
}

export function initPhoneMasks() {
  document.querySelectorAll('input[type="tel"]').forEach(attachMask);
}

export function attachMask(input) {
  input.addEventListener('keydown', onKeydown);
  input.addEventListener('input',   onInput);
  input.addEventListener('focus',   onFocus);
  input.addEventListener('blur',    onBlur);
  input.setAttribute('autocomplete', 'tel');
  input.setAttribute('inputmode', 'tel');
}
