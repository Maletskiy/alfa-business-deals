/* Экран «Все дела»: фильтры, поиск, массовый выбор */

const groups = [...document.querySelectorAll('[data-group]')];
const chips = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('.search input');
const emptyBox = document.querySelector('[data-empty]');
const bulk = document.querySelector('[data-bulk]');

let filter = 'all';
let query = '';

function apply(){
  let visible = 0;

  groups.forEach((g) => {
    const key = g.dataset.group;
    const rows = [...g.querySelectorAll('.row')];
    let shown = 0;

    rows.forEach((r) => {
      const text = r.innerText.toLowerCase();
      const byFilter = filter === 'all' || filter === key;
      const byQuery = !query || text.includes(query);
      const ok = byFilter && byQuery;
      r.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });

    g.style.display = shown ? '' : 'none';
    visible += shown;
  });

  emptyBox.hidden = visible > 0;
}

chips.forEach((c) => c.addEventListener('click', () => {
  chips.forEach((x) => x.classList.toggle('fchip--on', x === c));
  filter = c.dataset.filter;
  apply();
}));

search.addEventListener('input', () => {
  query = search.value.trim().toLowerCase();
  apply();
});

/* массовое выделение */
const boxes = [...document.querySelectorAll('.row__check input')];
boxes.forEach((b) => b.addEventListener('change', syncBulk));

function syncBulk(){
  const n = boxes.filter((b) => b.checked).length;
  bulk.classList.toggle('is-on', n > 0);
  bulk.querySelector('b').textContent = n;
}

document.querySelector('.bulkbar .btn--ghost').addEventListener('click', () => {
  boxes.forEach((b) => { b.checked = false; });
  syncBulk();
});

apply();
