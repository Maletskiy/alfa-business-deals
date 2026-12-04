/* Мобильные состояния прототипа */
(function () {
  var body = document.body;
  var modal = document.querySelector('[data-mstates]');
  var openBtn = document.querySelector('[data-mstates-open]');

  function closeModal() { modal.classList.remove('is-open'); }
  openBtn.addEventListener('click', function () { modal.classList.add('is-open'); });
  document.addEventListener('click', function (e) {
    if (!modal.contains(e.target) && !e.target.closest('[data-mstates-open]')) closeModal();
  });

  var LIST = {
    default: [['doc', 'Оплатить счёт №89', 'ООО «Прайд» · срок сегодня', '45 000 ₽'],
              ['upload', 'Отправить платёж в ФНС', 'УСН за 3 квартал · 28 ноября', '78 400 ₽'],
              ['doc', 'Черновик: аренда офиса', 'ООО «Сити-Плаза» · не отправлен', '120 000 ₽'],
              ['card', 'Подписать платёж №1248', 'ООО «Разрушайбаза» · счёт 40702···1417', '78 400 ₽']],
    nourgent: [['doc', 'Оплатить счёт №89', 'ООО «Прайд» · срок сегодня', '45 000 ₽'],
               ['upload', 'Отправить платёж в ФНС', 'УСН за 3 квартал · 28 ноября', '78 400 ₽']],
    overload: [['card', 'Подписать платёж №1251', 'ООО «Металл-Торг» · до 18:00', '2 480 000 ₽'],
               ['doc', 'Оплатить счёт №89', 'ООО «Прайд» · срок сегодня', '45 000 ₽'],
               ['upload', 'Отправить платёж в ФНС', 'УСН за 3 квартал · 28 ноября', '78 400 ₽'],
               ['doc', 'Черновик: аренда офиса', 'ООО «Сити-Плаза» · не отправлен', '120 000 ₽']],
    new: [],
    empty: []
  };

  var BANNER = {
    default: { kind: 'urgent', plate: 'Срочно · до 16:00', timer: 'Остался 1 ч 14 мин', title: 'Подписать платёж №1247', sub: 'ООО «Стройбаза» · счёт 40702···1417', sum: '1 240 000 ₽' },
    overload: { kind: 'urgent', plate: 'Срочно · до 18:00', timer: 'Осталось 4 ч 02 мин', title: 'Подписать платёж №1251', sub: 'ООО «Металл-Торг» · счёт 40702···8814', sum: '2 480 000 ₽' },
    nourgent: { kind: 'growth', plate: 'Рекомендуем', timer: '', title: 'Защитите бизнес от блокировок', sub: 'Проверка по 115-ФЗ занимает минуту', sum: '+500 баллов' },
    new: { kind: 'growth', plate: 'Рекомендуем', timer: '', title: 'Настройте безопасность платежей', sub: 'Это займёт 1 минуту', sum: '+500 баллов' }
  };

  var ONB = { default: [2, 7, 'Выполнено 2 из 7', 'Осталось 5 дел · 1 000 баллов'],
              nourgent: [3, 7, 'Выполнено 3 из 7', 'Осталось 4 дела · 1 500 баллов'],
              overload: [1, 7, 'Выполнено 1 из 7', 'Осталось 6 дел · 500 баллов'],
              new: [0, 7, 'Выполнено 0 из 7', 'Начните с первого шага'],
              empty: [7, 7, 'Все задания закрыты', 'Начислено 3 500 баллов'] };

  function bannerHTML(b) {
    var growth = b.kind === 'growth';
    return '<article class="m-focus ' + (growth ? 'm-focus--growth' : '') + '">' +
      '<div class="m-focus__top"><span class="m-plate ' + (growth ? 'm-plate--purple' : '') + '">' + b.plate + '</span>' +
      (b.timer ? '<span class="m-left">' + b.timer + '</span>' : '') + '</div>' +
      '<h3 class="m-focus__title">' + b.title + '</h3>' +
      '<p class="m-focus__sub">' + b.sub + '</p>' +
      '<div class="m-focus__sum">' + b.sum + '</div>' +
      '<div class="m-focus__actions">' +
      (growth ? '<button class="m-btn m-btn--dark">Выполнить</button>'
              : '<button class="m-btn m-btn--light">Подписать</button><button class="m-btn m-btn--dark">Отложить</button>') +
      '</div></article>';
  }

  function listHTML(rows) {
    if (!rows.length) {
      return '<div class="m-empty"><span class="m-empty__title">В январе дел нет</span>' +
        '<span class="m-empty__sub">Как только появятся платежи или поручения, они окажутся здесь.</span>' +
        '<button class="m-btn m-btn--dark m-btn--full">Создать платёж</button></div>';
    }
    return '<ul class="m-list">' + rows.map(function (r) {
      return '<li class="m-row"><span class="m-row__ico" data-icon="' + r[0] + '"></span>' +
        '<span class="m-row__main"><b>' + r[1] + '</b><span>' + r[2] + '</span></span>' +
        '<span class="m-row__sum">' + r[3] + '</span></li>';
    }).join('') + '</ul>';
  }

  var NEXT = {
    default: ['Защитите бизнес от блокировок', 'Выполнить за 1 минуту'],
    nourgent: ['Пополните счёт до пятницы', 'Пополнить счёт'],
    overload: ['Подпишите платёж №1251', 'Подписать'],
    new: ['Изучите условия тарифа', 'Выполнить за 1 минуту']
  };

  function onbHTML(st) {
    var d = ONB[st] || ONB.default;
    var done = d[0], total = d[1];
    var segs = '';
    for (var i = 0; i < total; i++) segs += '<i class="' + (i < done ? 'on' : '') + '"></i>';
    var head = '<div class="m-onb__head"><b>Онбординг</b><a class="m-onb__all" href="#">Все задания</a></div>';
    var top = '<div class="m-onb__top"><div class="m-ring m-ring--rich"><svg viewBox="0 0 56 56">' +
      '<circle cx="28" cy="28" r="24" fill="none" stroke="#E7E8EB" stroke-width="4"/>' +
      '<circle cx="28" cy="28" r="24" fill="none" stroke="#030306" stroke-width="4" stroke-linecap="round" stroke-dasharray="' +
      (150.8 * done / total).toFixed(1) + ' 150.8" transform="rotate(-90 28 28)"/></svg><span>' + done + '/' + total + '</span></div>' +
      '<div class="m-onb__facts"><b>' + d[2] + '</b><span>' + d[3] + '</span></div></div>' +
      '<div class="m-steps">' + segs + '</div>';

    var reward = '<div class="m-reward"><span>До награды</span><b>' +
      (done === total ? 'Начислено 3 500' : '2 500 баллов') + '</b><div class="m-bar"><i style="width:' +
      Math.round(100 * done / total) + '%"></i></div><small>Месяц «Бухгалтерии» за 3 500 баллов</small></div>';

    if (st === 'empty') {
      return head + top + '<div class="m-onb__done">Все задания закрыты — начислено 3 500 баллов</div>' + reward;
    }
    var nx = NEXT[st] || NEXT.default;
    return head + top +
      '<div class="m-onb__next"><span class="m-onb__label">Следующий шаг</span>' +
      '<span class="m-onb__points">+500 <i>А</i></span></div>' +
      '<h3 class="m-onb__title">' + nx[0] + '</h3>' +
      '<button class="m-btn m-btn--dark m-btn--full">' + nx[1] + '</button>' + reward;
  }

  var POINTS = { default: '1 000', nourgent: '1 500', overload: '500', new: '0', empty: '3 500' };

  function apply(st) {
    body.dataset.mstate = st;
    var pts = document.querySelector('.m-points');
    if (pts) {
      var val = POINTS[st] || '0';
      var zero = val === '0';
      pts.classList.toggle('m-points--zero', zero);
      pts.querySelector('b').textContent = val + ' баллов';
      pts.querySelector('.m-points__text span').textContent = zero ? 'Пока не начислено' : 'Накоплено';
    }
    var banner = document.querySelector('.m-focus');
    var list = document.querySelector('.m-list, .m-empty');
    var onb = document.querySelector('.m-onb');
    if (banner && BANNER[st]) banner.outerHTML = bannerHTML(BANNER[st]);
    else if (banner && !BANNER[st]) banner.style.display = 'none';
    if (list) list.outerHTML = listHTML(LIST[st] || []);
    if (onb) onb.innerHTML = onbHTML(st);
    if (window.paintIcons) window.paintIcons();
    var active = modal.querySelector('[data-mstate="' + st + '"]');
    modal.querySelectorAll('[data-mstate]').forEach(function (b) {
      b.classList.toggle('m-sheet__item--on', b === active);
    });
    closeModal();
  }

  modal.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mstate]');
    if (b) apply(b.getAttribute('data-mstate'));
  });
})();
