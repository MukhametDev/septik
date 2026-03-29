// ─── Отправка форм в Telegram ─────────────────────────────────────────────────
//
// КАК НАСТРОИТЬ:
// 1. Создайте бота: напишите @BotFather → /newbot → скопируйте токен в BOT_TOKEN
// 2. Узнайте свой chat_id: напишите @userinfobot → скопируйте id в CHAT_ID
//    Для группы: добавьте бота в группу, напишите что-нибудь, откройте:
//    https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
//    и найдите "chat":{"id":... — это и есть CHAT_ID (для групп начинается с -)
//
import { showToast } from "./toast.js";

// ↓↓↓ ВСТАВЬТЕ СВОИ ДАННЫЕ ↓↓↓
const BOT_TOKEN = "8662257365:AAEWRyjKwEGVNdZ8HSU33aETBofU-Fb10fc"; // Пример: 7123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
const CHAT_ID = "912027310"; // Пример: 123456789  или -1001234567890 (группа)
// ↑↑↑ ВСТАВЬТЕ СВОИ ДАННЫЕ ↑↑↑

const METRIKA_ID = "XXXXXXXX"; // ID счётчика Яндекс.Метрики (совпадает с layout.pug)

/**
 * Форматирует дату и время по Екатеринбургу (UTC+5)
 */
function getDateTimeEkb() {
  return new Date().toLocaleString("ru-RU", {
    timeZone: "Asia/Yekaterinburg",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Отправляет сообщение через Telegram Bot API
 */
async function sendToTelegram(text) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text,
      parse_mode: "HTML",
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.description ?? `HTTP ${response.status}`);
  }

  return response.json();
}

/**
 * Собирает данные формы и строит HTML-сообщение для Telegram
 */
function buildMessage(data) {
  const { name, phone, object, comment, source } = data;

  const objectLabels = {
    dacha: "Дача",
    dom: "Частный дом",
    kottedzh: "Коттедж",
    "": "Не указано",
  };

  const sourceLabels = {
    header: "📌 Кнопка в шапке",
    "hero-cta": "🏠 Hero — кнопка CTA",
    "hero-form": "📋 Форма в Hero",
    "catalog-klassik": "🛒 Каталог — Классик 3000",
    "catalog-standart": "🛒 Каталог — Стандарт 5000",
    "catalog-bio": "🛒 Каталог — Биостанция Актив",
    "catalog-topas": "🛒 Каталог — Топас 8",
    "cta-banner": "📢 CTA-баннер",
    modal: "💬 Модальное окно",
  };

  const lines = [
    `🆕 <b>Новая заявка с сайта!</b>`,
    ``,
    `👤 <b>Имя:</b> ${name || "Не указано"}`,
    `📞 <b>Телефон:</b> ${phone}`,
    `🏠 <b>Тип объекта:</b> ${(objectLabels[object] ?? object) || "Не указано"}`,
    comment ? `💬 <b>Комментарий:</b> ${comment}` : null,
    ``,
    `📍 <b>Источник:</b> ${sourceLabels[source] ?? source}`,
    `🕐 <b>Время:</b> ${getDateTimeEkb()} (Екатеринбург)`,
  ].filter((l) => l !== null);

  return lines.join("\n");
}

/**
 * Обрабатывает отправку одной формы
 */
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = form.querySelector('[type="submit"]');
  const source = form.dataset.source ?? "unknown";

  // Блокируем кнопку
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Отправка...";

  const data = {
    name: form.elements.name?.value.trim() ?? "",
    phone: form.elements.phone?.value.trim() ?? "",
    object: form.elements.object?.value ?? "",
    comment: form.elements.comment?.value.trim() ?? "",
    source,
  };

  try {
    await sendToTelegram(buildMessage(data));

    // Яндекс.Метрика — цель lead
    if (typeof ym !== "undefined") {
      ym(METRIKA_ID, "reachGoal", "lead");
    }

    // Toast
    showToast({
      type: "success",
      title: "Заявка принята!",
      text: "Перезвоним за 15 минут.",
    });

    // Успех в модалке
    const modal = form.closest(".modal");
    if (modal) {
      modal.querySelector(".modal__form-view").hidden = true;
      modal.querySelector(".modal__success").hidden = false;
      // Автозакрытие через 3 сек
      setTimeout(() => {
        modal.classList.remove("open");
        document.body.style.overflow = "";
        // Сбрасываем форму и состояние при следующем открытии
        setTimeout(() => {
          modal.querySelector(".modal__form-view").hidden = false;
          modal.querySelector(".modal__success").hidden = true;
          form.reset();
        }, 400);
      }, 3000);
    } else {
      // Обычная форма — просто сбрасываем
      form.reset();
    }
  } catch (err) {
    console.error("Telegram send error:", err);
    showToast({
      type: "error",
      title: "Ошибка отправки",
      text: "Пожалуйста, позвоните нам напрямую: +7 (345) 200-12-34",
      duration: 8000,
    });
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

export function initForms() {
  document.querySelectorAll(".js-form").forEach((form) => {
    form.addEventListener("submit", handleSubmit);
  });
}
