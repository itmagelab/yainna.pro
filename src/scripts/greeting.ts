/**
 * Поздравление на первом экране.
 *
 * Показывается только в своём окне дат (с data-greeting-start по
 * data-greeting-end включительно) и запоминает закрытие в localStorage —
 * ключ свой у каждого сезона, поэтому в следующий Новый год плашка вернётся.
 * Разметка приходит с сервера видимой: без JS поздравление просто остаётся.
 */
export function initGreeting() {
  const items = document.querySelectorAll<HTMLElement>('[data-greeting]');
  if (!items.length) return;

  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  items.forEach((item) => {
    const start = item.dataset.greetingStart ?? '';
    const end = item.dataset.greetingEnd ?? '';

    /* Даты в формате ГГГГ-ММ-ДД сравниваются как строки — это и есть дни. */
    if (today < start || today > end) {
      item.remove();
      return;
    }

    const key = `greeting:${start}`;
    try {
      if (window.localStorage.getItem(key) === '1') {
        item.remove();
        return;
      }
    } catch {
      /* Хранилище недоступно (приватный режим): просто не запоминаем закрытие. */
    }

    const close = item.querySelector<HTMLButtonElement>('[data-greeting-close]');
    close?.addEventListener('click', () => {
      try {
        window.localStorage.setItem(key, '1');
      } catch {
        /* см. выше */
      }
      item.remove();
    });
  });
}
