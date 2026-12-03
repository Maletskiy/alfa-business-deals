/* Виджет «Дела в месяце»: переключение месяца, состояния и пустой месяц */
(function () {
  var card = document.querySelector('[data-month-card]');
  if (!card) return;
  var btn = card.querySelector('[data-month-toggle]');
  var menu = card.querySelector('[data-month-menu]');
  var label = card.querySelector('[data-month-label]');
  var list = card.querySelector('[data-month-list]');
  var totalEl = card.querySelector('[data-month-total]');
  var totalLabel = card.querySelector('[data-month-total-label]');
  var note = card.querySelector('[data-month-note]');
  var title = card.querySelector('.forecast__title');

  var MONTHS = {
    ноябрь: { deals: [], next: '5 декабря, 420 000 ₽' },
    декабрь: {
      deals: [
        ['Зарплата', 'Сб • 5 декабря', '420 000 ₽'],
        ['Налог по УСН', 'Чт • 10 декабря', '78 400 ₽'],
        ['Аренда офиса', 'Вт • 15 декабря', '120 000 ₽']
      ],
      total: ['Всего до 15 декабря', '618 400 ₽'],
      note: ['Денег хватает с запасом', false]
    },
    январь: {
      deals: [
        ['Зарплата', 'Ср • 5 января', '420 000 ₽'],
        ['Налог по УСН', 'Пн • 12 января', '78 400 ₽']
      ],
      total: ['Всего до 12 января', '498 400 ₽'],
      note: ['Хватает, но запас меньше обычного', true]
    }
  };
  var order = ['ноябрь', 'декабрь', 'январь'];
  var IN = { ноябрь: 'ноябре', декабрь: 'декабре', январь: 'январе' };
  var current = 'декабрь';

  function render(month) {
    var data = MONTHS[month];
    current = month;
    label.textContent = month;
    label.textContent = IN[month];
    card.classList.toggle('forecast--empty', !data.deals.length);

    list.innerHTML = data.deals.map(function (d) {
      return '<li class="forecast__row">' +
        '<span class="forecast__row-main">' +
        '<span class="forecast__row-name">' + d[0] + '</span>' +
        '<span class="forecast__row-date">' + d[1] + '</span>' +
        '</span>' +
        '<span class="forecast__row-sum">' + d[2] + '</span>' +
        '</li>';
    }).join('');

    if (!data.deals.length) {
      list.innerHTML = '<li class="forecast__empty">' +
        '<span class="forecast__empty-title">В ' + IN[month] + ' дел нет</span>' +
        '<span class="forecast__empty-sub">Ближайший платёж — ' + data.next + '</span>' +
        '</li>';
      totalLabel.textContent = 'Всего';
      totalEl.textContent = '0 ₽';
      note.className = 'forecast__note forecast__note--calm';
      note.innerHTML = '<span class="forecast__dot"></span>Платить в этом месяце нечего';
    } else {
      totalLabel.textContent = data.total[0];
      totalEl.textContent = data.total[1];
      note.className = 'forecast__note' + (data.note[1] ? ' forecast__note--warn' : '');
      note.innerHTML = '<span class="forecast__dot"></span>' + data.note[0];
    }
  }

  menu.innerHTML = order.map(function (m) {
    return '<button class="forecast__option' + (m === current ? ' forecast__option--on' : '') +
      '" role="option" data-month="' + m + '">' + m + '</button>';
  }).join('');

  var closing = null;
  function openMenu() {
    if (closing) { clearTimeout(closing); closing = null; }
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { menu.classList.add('is-open'); });
  }
  function closeMenu() {
    if (menu.hidden) return;
    btn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closing = setTimeout(function () { menu.hidden = true; closing = null; }, reduce ? 0 : 180);
  }
  btn.addEventListener('click', function () {
    if (menu.hidden) openMenu(); else closeMenu();
  });

  menu.addEventListener('click', function (e) {
    var opt = e.target.closest('[data-month]');
    if (!opt) return;
    menu.querySelectorAll('.forecast__option').forEach(function (o) {
      o.classList.toggle('forecast__option--on', o === opt);
    });
    render(opt.getAttribute('data-month'));
    closeMenu();
  });

  document.addEventListener('click', function (e) {
    if (!card.contains(e.target)) closeMenu();
  });

  render('декабрь');
})();
