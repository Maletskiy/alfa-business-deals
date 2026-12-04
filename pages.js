/* «Все дела»: фильтрация строк и счётчики */
(function () {
  var rows = Array.prototype.slice.call(document.querySelectorAll('.table__row[data-kind]'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filters] [data-filter]'));
  var counter = document.querySelector('.feed__count b');
  var search = document.querySelector('.page--all .feed__search input');
  var current = 'all';

  function apply() {
    var q = (search && search.value ? search.value : '').trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (row) {
      var okKind = current === 'all' || row.getAttribute('data-kind') === current;
      var okText = !q || row.textContent.toLowerCase().indexOf(q) >= 0;
      var visible = okKind && okText;
      row.hidden = !visible;
      if (visible) shown++;
    });
    if (counter) counter.textContent = shown;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      current = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      apply();
    });
  });

  if (search) search.addEventListener('input', apply);

  var ACT = { pay: 'Оплатить', send: 'Отправить', sign: 'Подписать', draft: 'Открыть', urgent: 'Подписать' };
  document.querySelectorAll('.table__row[data-kind]').forEach(function (row) {
    var cell = row.querySelector('.cell--menu');
    if (!cell) return;
    var label = ACT[row.getAttribute('data-kind')];
    if (!label) return;
    var btn = document.createElement('button');
    btn.className = 'row-act';
    btn.textContent = label;
    var wrap = document.createElement('span');
    wrap.className = 'cell cell--act';
    wrap.appendChild(btn);
    cell.replaceWith(wrap);
  });

  document.querySelectorAll('.table__row').forEach(function (row) {
    var box = row.querySelector('.checkbox');
    if (!box) return;
    box.addEventListener('click', function () {
      box.classList.toggle('checkbox--on');
    });
  });

  document.querySelectorAll('.table__head .cell--check .checkbox').forEach(function (box) {
    box.addEventListener('click', function () {
      var on = !box.classList.contains('checkbox--on');
      box.classList.toggle('checkbox--on', on);
      document.querySelectorAll('.table__row .checkbox').forEach(function (b) {
        b.classList.toggle('checkbox--on', on);
      });
    });
  });

  apply();
})();
