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
    январь: {
      deals: [
        ['Зарплата', 'Ср • 5 января', '420 000 ₽'],
        ['Налог по УСН', 'Пн • 12 января', '78 400 ₽'],
        ['Аренда офиса', 'Пт • 16 января', '120 000 ₽']
      ],
      total: ['Всего до 16 января', '618 400 ₽'],
      note: ['Денег хватает с запасом', false]
    },
    февраль: {
      deals: [
        ['Зарплата', 'Чт • 5 февраля', '420 000 ₽'],
        ['Налог по УСН', 'Пт • 13 февраля', '78 400 ₽']
      ],
      total: ['Всего до 13 февраля', '498 400 ₽'],
      note: ['Хватает, но запас меньше обычного', true]
    },
    март: { deals: [], next: '5 апреля, 420 000 ₽' }
  };
  var order = ['январь', 'февраль', 'март'];
  var IN = { январь: 'январе', февраль: 'феврале', март: 'марте' };
  var current = 'январь';

  function stateName() { return document.body.dataset.state || 'default'; }

  function render(month) {
    var data = MONTHS[month];
    var st = stateName();
    if (month === 'январь' && st === 'overload') {
      data = Object.assign({}, data, { note: ['Не хватает 68 400 ₽ к 16 января', true], topup: true, hideLink: true });
    }
    if (month === 'январь' && st === 'new') {
      data = { deals: [], next: '5 февраля, 420 000 ₽' };
    }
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
      var prevTop = card.querySelector('[data-topup]');
      if (prevTop) prevTop.remove();
      note.className = 'forecast__note forecast__note--calm';
      note.innerHTML = '<span class="forecast__dot"></span>Платить в этом месяце нечего';
    } else {
      totalLabel.textContent = data.total[0];
      totalEl.textContent = data.total[1];
      var linkEl2 = card.querySelector('.forecast__link');
      if (linkEl2) linkEl2.style.display = data.hideLink ? 'none' : '';
      note.className = 'forecast__note' + (data.note[1] ? ' forecast__note--warn' : '');
      note.innerHTML = '<span class="forecast__dot"></span>' + data.note[0];
      var oldTop = card.querySelector('[data-topup]');
      if (oldTop) oldTop.remove();
      if (data.topup) {
        var btnTop = document.createElement('button');
        btnTop.className = 'forecast__topup';
        btnTop.setAttribute('data-topup', '');
        btnTop.textContent = 'Пополнить счёт';
        note.after(btnTop);
      }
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

  render('январь');

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-state]')) setTimeout(function () { render(current); }, 30);
  });
})();
