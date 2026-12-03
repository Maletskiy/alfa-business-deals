/* Мобильная версия: рендер раздела «Дела» */

const MICO = {
  pay:  '<span class="ic" data-icon="card"></span>',
  send: '<span class="ic" data-icon="upload"></span>',
  draft:'<span class="ic" data-icon="doc"></span>',
  star: '<span class="ic" data-icon="grid"></span>'
};

const empty = new URLSearchParams(location.search).get('state') === 'empty';
const body = document.querySelector('[data-body]');

const rows = [
  { type:'pay',  title:'Оплатить счёт №89', meta:'ООО «Прайд» · сегодня', sum:'45 000 ₽' },
  { type:'send', title:'Отправить в ФНС',   meta:'УСН · до 28 ноября',   sum:'78 400 ₽' },
  { type:'draft',title:'Черновик: аренда',  meta:'Сити-Плаза',           sum:'120 000 ₽' }
];

function ring(p){
  const r = 19, c = 2 * Math.PI * r;
  return `<div class="m-progress__ring">
    <svg width="46" height="46" viewBox="0 0 46 46">
      <circle class="track" cx="23" cy="23" r="${r}"></circle>
      <circle class="val" cx="23" cy="23" r="${r}" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}"></circle>
    </svg><b>${Math.round(p*7)}/7</b></div>`;
}

if (empty){
  document.querySelector('[data-count]').textContent = '0';
  document.querySelector('.m-tab__badge').style.display = 'none';
  body.innerHTML = `
    <div class="m-progress">
      <div class="m-progress__top">
        ${ring(1)}
        <div class="m-progress__facts">
          <span class="m-progress__title">Все дела закрыты</span>
          <span class="m-progress__sub">Начислено 3 500 баллов</span>
        </div>
      </div>
      <div class="m-progress__next">
        <span class="m-progress__next-text"><span class="m-progress__name">Следующая проверка — завтра в 9:00</span></span>
      </div>
    </div>`;
} else {
  body.innerHTML = `
    <article class="m-focus">
      <div class="m-focus__eyebrow"><span class="m-focus__dot"></span>Срочно · до 16:00</div>
      <div class="m-focus__title">Подписать платёж №1247</div>
      <div class="m-focus__sub">ООО «Стройбаза» · счёт 40702···1417</div>
      <div class="m-focus__foot">
        <span class="m-focus__sum">1 240 000 ₽</span>
        <span class="m-focus__timer">2 ч 14 мин</span>
      </div>
      <div class="m-focus__actions">
        <button class="m-btn m-btn--light">Подписать</button>
        <button class="m-btn m-btn--ghost">Отложить</button>
      </div>
    </article>

    <div class="m-rows">
      ${rows.map(r => `
        <div class="m-row">
          <span class="m-row__mark">${MICO[r.type]}</span>
          <span class="m-row__main">
            <span class="m-row__title">${r.title}</span>
            <span class="m-row__meta">${r.meta}</span>
          </span>
          <span class="m-row__sum">${r.sum}</span>
        </div>`).join('')}
    </div>

    <a class="m-more" href="all.html">Ещё 3 дела <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6 6 6-6 6"/></svg></a>

    <div class="m-progress">
      <div class="m-progress__top">
        ${ring(2/7)}
        <div class="m-progress__facts">
          <span class="m-progress__title">Онбординг · 2 из 7</span>
          <span class="m-progress__sub">1 000 баллов · осталось 5 шагов</span>
        </div>
      </div>
      <div class="m-progress__next">
        <span class="m-progress__next-text">
          <span class="m-progress__label">Следующий шаг · +500</span>
          <span class="m-progress__name">Защитите бизнес от блокировок</span>
        </span>
        <button class="m-progress__btn">1 мин</button>
      </div>
    </div>`;
}

if (window.paintIcons) window.paintIcons();
