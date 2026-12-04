/* Альфа-Бизнес — прототип раздела «Дела» */

const ico = {
  sign:  '<span class="ic" data-icon="doc"></span>',
  pay:   '<span class="ic" data-icon="card"></span>',
  send:  '<span class="ic" data-icon="upload"></span>',
  draft: '<span class="ic" data-icon="doc"></span>',
  star:  '<span class="ic" data-icon="grid"></span>',
  arrow: '<span class="ic">›</span>',
  check: '<span class="ic" data-icon="check"></span>'
};

const STATES = {
  default: {
    tasks: [
      { id: 't1', kind: 'op', type: 'sign', urgent: true,
        title: 'Подписать платёж №1247', counterparty: 'ООО «Стройбаза»',
        sum: '1 240 000 ₽', note: 'счёт 40702···1417', due: 'до 16:00', left: 'Осталась 1 ч 14 мин',
        action: 'Подписать' },
      { id: 't2', kind: 'op', type: 'pay',
        title: 'Оплатить счёт №89', counterparty: 'ООО «Прайд»',
        sum: '45 000 ₽', note: 'срок сегодня', action: 'Оплатить' },
      { id: 't3', kind: 'op', type: 'send',
        title: 'Отправить платёж в ФНС', counterparty: 'УСН за 3 квартал',
        sum: '78 400 ₽', note: 'срок 28 ноября', action: 'Отправить' },
      { id: 't4', kind: 'op', type: 'draft',
        title: 'Черновик: аренда офиса', counterparty: 'ООО «Сити-Плаза»',
        sum: '120 000 ₽', note: 'не отправлен', action: 'Открыть' },
      { id: 't5', kind: 'op', type: 'sign',
        title: 'Подписать платёж №1248', counterparty: 'ООО «Разрушайбаза»',
        sum: '78 400 ₽', note: 'счёт 40702···1417', action: 'Подписать' },
      { id: 't6', kind: 'op', type: 'draft',
        title: 'Черновик: аренда офиса', counterparty: 'ООО «Сити-Плаза»',
        sum: '120 000 ₽', note: 'не отправлен', action: 'Открыть' },
      { id: 't7', kind: 'op', type: 'pay',
        title: 'Оплатить интернет и связь', counterparty: 'ПАО «Ростелеком»',
        sum: '6 300 ₽', note: 'срок 1 декабря', action: 'Оплатить' },
      { id: 't8', kind: 'op', type: 'sign',
        title: 'Подписать платёж №1249', counterparty: 'ООО «Вектор»',
        sum: '56 000 ₽', note: 'срок завтра', action: 'Подписать' }
    ],
    onboarding: { done: 2, total: 7, points: '1 000',
      next: { title: 'Защитите бизнес от блокировок', min: '1 мин', points: '500' } }
  },

  nourgent: {
    tasks: [
      { id: 'n1', kind: 'op', type: 'pay',
        title: 'Оплатить счёт №89', counterparty: 'ООО «Прайд»',
        sum: '45 000 ₽', note: 'срок сегодня', action: 'Оплатить' },
      { id: 'n2', kind: 'op', type: 'send',
        title: 'Отправить платёж в ФНС', counterparty: 'УСН за 3 квартал',
        sum: '78 400 ₽', note: 'срок 28 ноября', action: 'Отправить' },
      { id: 'n3', kind: 'op', type: 'draft',
        title: 'Черновик: аренда офиса', counterparty: 'ООО «Сити-Плаза»',
        sum: '120 000 ₽', note: 'не отправлен', action: 'Открыть' },
      { id: 'n4', kind: 'op', type: 'pay',
        title: 'Оплатить интернет и связь', counterparty: 'ПАО «Ростелеком»',
        sum: '6 300 ₽', note: 'срок 1 декабря', action: 'Оплатить' }
    ],
    focusGrowth: { id: 'g1', kind: 'growth', type: 'star',
      title: 'Защитите бизнес от блокировок',
      counterparty: 'Проверка по 115-ФЗ занимает минуту',
      sum: '+ 500 баллов', note: '1 мин', action: 'Выполнить' },
    onboarding: { done: 2, total: 7, points: '1 000',
      next: { title: 'Пополнить счёт', min: '1 мин', points: '500' } }
  },

  empty: {
    tasks: [],
    empty: { title: 'На сегодня дел нет',
      sub: 'Все платежи и поручения закрыты. Следующая проверка — завтра в 9:00.' },
    onboarding: { done: 7, total: 7, points: '3 500', next: null }
  },

  overload: {
    tasks: [
      { id: 'o1', kind: 'op', type: 'sign', urgent: true,
        title: 'Подписать платёж №1251', counterparty: 'ООО «Металл-Торг»',
        sum: '2 480 000 ₽', note: 'счёт 40702···8814', due: 'до 18:00', left: 'осталось 4 ч 02 мин',
        action: 'Подписать' },
      { id: 'o2', kind: 'op', type: 'sign',
        title: 'Подписать платёж №1252', counterparty: 'ООО «Северный лес»',
        sum: '310 000 ₽', note: 'счёт 40702···3390', action: 'Подписать' },
      { id: 'o3', kind: 'op', type: 'pay',
        title: 'Оплатить счёт №112', counterparty: 'ООО «Дизайн-Студия»',
        sum: '88 000 ₽', note: 'срок сегодня', action: 'Оплатить' },
      { id: 'o4', kind: 'op', type: 'send',
        title: 'Отправить платёж в ФНС', counterparty: 'УСН за 3 квартал',
        sum: '78 400 ₽', note: 'срок 28 ноября', action: 'Отправить' },
      { id: 'o5', kind: 'op', type: 'send',
        title: 'Отправить зарплатный реестр', counterparty: '12 сотрудников',
        sum: '420 000 ₽', note: 'срок 5 декабря', action: 'Отправить' },
      { id: 'o6', kind: 'op', type: 'draft',
        title: 'Черновик: аренда офиса', counterparty: 'ООО «Сити-Плаза»',
        sum: '120 000 ₽', note: 'не отправлен', action: 'Открыть' },
      { id: 'o7', kind: 'op', type: 'draft',
        title: 'Черновик: частичная оплата', counterparty: 'ООО «Темп»',
        sum: '150 000 ₽', note: 'не отправлен', action: 'Открыть' },
      { id: 'o8', kind: 'op', type: 'pay',
        title: 'Платёж вернулся: неверный БИК', counterparty: 'ИП Савельев А. Н.',
        sum: '12 000 ₽', note: 'нужно исправить', action: 'Исправить' },
      { id: 'o9', kind: 'op', type: 'pay',
        title: 'Оплатить интернет и связь', counterparty: 'ПАО «Ростелеком»',
        sum: '6 300 ₽', note: 'срок 1 декабря', action: 'Оплатить' },
      { id: 'o10', kind: 'op', type: 'pay',
        title: 'Оплатить охрану офиса', counterparty: 'ООО «Гарант»',
        sum: '34 000 ₽', note: 'срок 3 декабря', action: 'Оплатить' }
    ],
    onboarding: { done: 6, total: 7, points: '3 000',
      next: { title: 'Перевести без комиссии с подпиской', min: '1 мин', points: '500' } }
  },

  new: {
    tasks: [],
    empty: { title: 'Пока дел нет',
      sub: 'Как только появится платёж или счёт — он будет здесь.' },
    onboarding: { done: 0, total: 7, points: '0',
      next: { title: 'Изучите условия тарифа', min: '2 мин', points: '500' } },
    focusGrowth: { id: 'g0', kind: 'growth', type: 'star',
      title: 'Настройте безопасность платежей',
      counterparty: 'Это займёт 1 минуту, а платежи перестанут блокироваться',
      sum: '+ 500 баллов', note: '1 мин', action: 'Начать' }
  }
};

const VISIBLE_QUEUE = 5;

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

let current = 'default';
let state = null;

function fmtTask(t){
  const meta = [];
  if (t.counterparty) meta.push(`<span>${t.counterparty}</span>`);
  if (t.note) meta.push(`<span>${t.note}</span>`);
  return meta.join('<span class="sep"></span>');
}

function renderFocus(t){
  const growth = t.kind === 'growth';
  const plate = `<span class="focus__plate">${growth ? 'Рекомендуем' : 'Срочно'}${t.due ? ' · ' + t.due : ''}</span>`;
  const timer = (!growth && t.left) ? `<span class="focus__left-time">${t.left}</span>` : '';
  return `
  <article class="focus ${growth ? 'focus--growth' : 'focus--dark'}" data-task="${t.id}">
    <div class="focus__row">
      <div class="focus__main">
        <span class="focus__timer-line">${plate}</span>
        <span class="focus__title">${t.title}</span>
        <span class="focus__sub">${growth ? t.counterparty : [t.counterparty, t.note].filter(Boolean).join('<span class="sep"></span>')}</span>
      </div>
      <div class="focus__right">
        ${timer}
        <span class="focus__sum ${growth ? 'focus__sum--points' : ''}">${t.sum}</span>
      </div>
    </div>
    <div class="focus__actions">
      <button class="btn ${growth ? 'btn--soft' : 'btn--primary'}" data-act="${t.action}">${t.action}</button>
      ${growth ? '' : '<button class="btn btn--ghost" data-snooze>Отложить</button>'}
    </div>
  </article>`;
}

function renderTask(t){
  return `
  <li class="task" data-task="${t.id}">
    <span class="task__mark">${ico[t.type] || ico.pay}</span>
    <span class="task__main">
      <span class="task__title">${t.title}</span>
      <span class="task__meta">${fmtTask(t)}</span>
    </span>
    <span class="task__sum">${t.sum}</span>
    <span class="task__chev" aria-hidden="true">${ico.arrow}</span>
  </li>`;
}

function renderList(){
  const list = $('[data-list]');
  const { tasks, focusGrowth, empty } = state;

  const urgent = tasks.find(t => t.urgent);
  const focus = focusGrowth || urgent;
  const priority = document.querySelector('.priority');
  if (priority) priority.style.display = (focus || tasks.length) ? '' : 'none';
  const rest = tasks.filter(t => t !== focus);

  if (current === 'new'){
    list.innerHTML = `
      <div class="empty">
        <span class="empty__ico"><span class="ic" data-icon="check"></span></span>
        <span class="empty__text">
          <span class="empty__title">В январе дел нет</span>
          <span class="empty__sub">Как только появятся платежи или поручения, они окажутся здесь.</span>
        </span>
        <button class="btn btn--outline">Создать платёж</button>
      </div>`;
    return;
  }

  if (!focus && !tasks.length){
    list.innerHTML = `
      <div class="empty">
        <span class="empty__ico">${ico.check}</span>
        <span class="empty__text">
          <span class="empty__title">${empty.title}</span>
          <span class="empty__sub">${empty.sub}</span>
        </span>
        <button class="btn btn--outline">Создать платёж</button>
      </div>`;
    return;
  }

  const shown = rest.slice(0, VISIBLE_QUEUE);
  const hidden = rest.length - shown.length;

  list.innerHTML = `
    ${focus ? renderFocus(focus) : ''}
    ${shown.length ? `<ul class="queue">${shown.map(renderTask).join('')}</ul>` : `
      <div class="queue-empty">
        <span>Здесь появятся ваши платежи, счёта и поручения</span>
        <a class="link" href="#">Создать платёж ${ico.arrow}</a>
      </div>`}
    `;
}

function plural(n){
  const mod10 = n % 10, mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'дело';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'дела';
  return 'дел';
}

function renderProgress(compactNext){
  const box = $('[data-progress]');
  const body = box.closest('.deals__body');
  const oldStrip = document.querySelector('[data-deals-done]');
  if (oldStrip) oldStrip.remove();
  box.hidden = false;
  if (body) body.classList.remove('is-wide');
  const o = state.onboarding;
  const done = o.done === o.total;
  const hideNext = compactNext;
  const r = 24, c = 2 * Math.PI * r;
  const dash = c * (o.done / o.total);
  const goal = 3500;
  const earned = Number(String(o.points).replace(/\s/g, ''));
  const pill = document.querySelector('.balance__points');
  if (pill){
    const zero = !earned;
    pill.classList.toggle('balance__points--zero', zero);
    const sum = pill.querySelector('.balance__points-text b');
    const cap = pill.querySelector('.balance__points-text span');
    if (sum) sum.textContent = zero ? '0 баллов' : earned.toLocaleString('ru-RU') + ' баллов';
    if (cap) cap.textContent = zero ? 'пока не начислено' : (done ? 'всего накоплено' : 'накоплено · награды');
  }

  const ring = `
    <div class="ring">
      <svg width="56" height="56" viewBox="0 0 56 56">
        <circle class="ring__track" cx="28" cy="28" r="${r}"></circle>
        <circle class="ring__value" cx="28" cy="28" r="${r}" stroke-dasharray="${dash} ${c}"></circle>
      </svg>
      <span class="ring__num">${o.done}/${o.total}</span>
    </div>`;

  if (done){
    box.hidden = true;
    if (body) body.classList.add('is-wide');
    const list = $('[data-list]');
    if (list && !list.querySelector('[data-deals-done]')){
      const strip = document.createElement('a');
      strip.className = 'deals__done';
      strip.href = '#';
      strip.setAttribute('data-deals-done', '');
      strip.innerHTML = '<span class="deals__done-text">Онбординг пройден · начислено ' +
        earned.toLocaleString('ru-RU') + ' баллов</span>' +
        '<span class="deals__done-link">Награды' + ico.arrow + '</span>';
      list.appendChild(strip);
    }
    box.className = 'progress progress--done';
    box.innerHTML = `
      <div class="progress__head">
        <span class="progress__title">Онбординг</span>
        <a class="progress__all" href="#">Все задания</a>
      </div>
      <div class="progress__top">
        ${ring}
        <div class="progress__facts">
          <span class="progress__count">Все задания закрыты</span>
          <span class="progress__hint">Начислено ${earned.toLocaleString('ru-RU')} баллов</span>
        </div>
      </div>
      <a class="btn btn--outline btn--wide" href="#">Смотреть награды</a>
      <a class="progress__help" href="#">Как начисляются баллы ${ico.arrow}</a>`;
    return;
  }

  const leftHint = o.done === 0
    ? 'Начните с первого шага'
    : 'Осталось ' + (o.total - o.done) + ' ' + plural(o.total - o.done) + ' · ' + earned.toLocaleString('ru-RU') + ' баллов';

  box.className = 'progress';
  box.innerHTML = `
    <div class="progress__head">
      <span class="progress__title">Онбординг</span>
      <a class="progress__all" href="#">Все задания</a>
    </div>

    <div class="progress__top">
      ${ring}
      <div class="progress__facts">
        <span class="progress__count">Выполнено ${o.done} из ${o.total}</span>
        <span class="progress__hint">${leftHint}</span>
      </div>
    </div>

    <div class="progress__steps" aria-hidden="true">
      ${Array.from({length:o.total},(_,i)=>`<span class="step ${i < o.done ? 'step--done' : ''}"></span>`).join('')}
    </div>

    ${hideNext ? '' : `<div class="progress__next">
      <span class="progress__next-label">Следующий шаг<span class="progress__points">+${o.next.points}<i class="progress__points-badge">А</i></span></span>
      <span class="progress__next-title">${o.next.title}</span>
      <span class="progress__next-meta">${o.next.min}${nextHint(o.next)}</span>
    </div>
    <button class="btn btn--dark btn--wide" data-next>Выполнить за 1 минуту</button>`}

    <div class="progress__divider"></div>

    <div class="progress__reward">
      <div class="progress__reward-head">
        <span>До награды</span>
        <b>${Math.max(0, goal - earned).toLocaleString('ru-RU')} баллов</b>
      </div>
      <div class="bar"><i style="width:${Math.min(100, (earned / goal) * 100).toFixed(1)}%"></i></div>
      <span class="progress__reward-note">Месяц «Бухгалтерии» за 3 500 баллов</span>
    </div>`;
}

function nextHint(n){
  const map = {
    'Защитите бизнес от блокировок': ' · проверка по 115-ФЗ',
    'Пополнить счёт': ' · без комиссии',
    'Изучите условия тарифа': ' · сравнение тарифов',
    'Перевести без комиссии с подпиской': ' · до 5 переводов',
    'Подключить налоговую копилку': ' · автоплатежи в бюджет'
  };
  return map[n.title] || '';
}

function renderCount(){ /* счётчик убран: вкладка без числа, как в макете */ }

function render(){
  syncStateTabs();
  renderList();
  if (window.paintIcons) requestAnimationFrame(window.paintIcons);
  renderProgress(state.onboarding.done === state.onboarding.total);
  renderCount();
}

/* --- взаимодействия --- */

let toastTimer;
function toast(html){
  const el = $('[data-toast]');
  el.innerHTML = html;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}

function completeTask(id){
  const el = $(`[data-task="${id}"]`);
  if (!el) return;
  const task = state.tasks.find(t => t.id === id);
  el.classList.add('task--leaving');
  el.style.maxHeight = el.offsetHeight + 'px';

  setTimeout(() => {
    state.tasks = state.tasks.filter(t => t.id !== id);
    render();
    toast(`<b>Готово.</b> ${task ? task.title : 'Дело закрыто'}`);
  }, 210);
}

function bumpProgress(){
  const o = state.onboarding;
  if (o.done >= o.total || !o.next) return;

  const gained = Number(String(o.next.points).replace(/\s/g, '')) || 500;
  o.used = o.used || [o.next.title];
  o.done += 1;
  o.points = String(Number(String(o.points).replace(/\s/g, '')) + gained);

  if (o.done >= o.total){
    o.next = null;
  } else {
    const pool = POOL.filter(t => t !== o.next.title && !o.used.includes(t));
    const title = pool[0] || o.next.title;
    o.used.push(title);
    o.next = { title, min: '1 мин', points: '500' };
  }

  renderProgress();
  toast(`<b>+${gained} баллов</b> зачислено за шаг`);
}

const POOL = [
  'Изучите условия тарифа',
  'Пополнить счёт',
  'Защитите бизнес от блокировок',
  'Перевести без комиссии с подпиской',
  'Подключить налоговую копилку',
  'Настроить шаблоны платежей',
  'Добавить второго пользователя'
];

document.addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]');
  if (act){
    const card = act.closest('[data-task]');
    if (card) completeTask(card.dataset.task);
    else toast(`<b>Готово.</b> Действие выполнено`);
    return;
  }

  if (e.target.closest('[data-snooze]')){
    const card = e.target.closest('[data-task]');
    const t = state.tasks.find(x => x.id === card.dataset.task);
    completeTask(card.dataset.task);
    toast(`<b>Отложено</b> до завтра · <span style="opacity:.7">Вернуть</span>`);
    return;
  }

  if (e.target.closest('[data-next]')){
    bumpProgress();
    return;
  }

  const st = e.target.closest('[data-state]');
  if (st){
    current = st.dataset.state;
    state = structuredClone(STATES[current]);
    $$('[data-state]').forEach(b => {
      const on = b === st;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    document.body.dataset.state = current;
    render();
    return;
  }
});

function syncStateTabs(){
  $$('[data-state]').forEach(b => {
    const on = b.dataset.state === current;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

state = structuredClone(STATES.default);
current = 'default';
document.body.dataset.state = 'default';
syncStateTabs();
render();

/* Состояние виджета «Впереди»: нехватка денег к дате */
function widgetGap(){
  const f = document.querySelector('.forecast');
  if (!f) return;
  f.classList.add('forecast--gap');

  const note = f.querySelector('.forecast__note');
  note.className = 'forecast__note forecast__note--warn';
  note.innerHTML = '<span class="forecast__dot"></span>Не хватает 68 400 ₽ к 15 декабря';

  const link = f.querySelector('.forecast__link');
  if (link) link.outerHTML = '<button class="btn btn--primary btn--wide" data-act="Пополнить">Пополнить счёт</button>';
}

if (location.hash === '#gap') widgetGap();
