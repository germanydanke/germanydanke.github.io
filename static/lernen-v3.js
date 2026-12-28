'use strict';
/* Lektionsseite v3: Suche + Filter ohne Neuladen.
   Ohne JavaScript bleibt die Seite vollständig lesbar (alle 100 Karten stehen im HTML). */
(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.lz-card'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.lz-level'));
  var input = document.getElementById('q');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var levelBtns = Array.prototype.slice.call(document.querySelectorAll('[data-level-filter]'));
  var themeBtns = Array.prototype.slice.call(document.querySelectorAll('[data-theme-chip]'));
  var state = { q: '', level: 'all', theme: 'all' };

  function apply() {
    var needle = state.q.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var okLevel = state.level === 'all' || card.dataset.level === state.level;
      var okTheme = state.theme === 'all' || card.dataset.theme === state.theme;
      var okText = !needle || card.dataset.s.indexOf(needle) !== -1;
      var show = okLevel && okTheme && okText;
      card.hidden = !show;
      if (show) shown++;
    });
    sections.forEach(function (section) {
      var any = section.querySelector('.lz-card:not([hidden])');
      section.hidden = !any;
    });
    count.innerHTML = shown === cards.length
      ? '<strong>' + shown + '</strong> Lektionen'
      : '<strong>' + shown + '</strong> von ' + cards.length + ' Lektionen';
    empty.hidden = shown !== 0;
  }

  if (input) {
    input.addEventListener('input', function () { state.q = input.value; apply(); });
  }
  levelBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.level = btn.dataset.levelFilter;
      levelBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      apply();
    });
  });
  themeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.dataset.themeChip;
      if (value === 'all' || state.theme === value) { value = 'all'; }
      state.theme = value;
      themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeChip === value)); });
      apply();
    });
  });

  function reset() {
    state = { q: '', level: 'all', theme: 'all' };
    if (input) input.value = '';
    levelBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.levelFilter === 'all')); });
    themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.themeChip === 'all')); });
    apply();
  }
  var resetBtn = document.getElementById('reset-empty');
  if (resetBtn) resetBtn.addEventListener('click', reset);

  /* Niveau-Karten oben springen zum Bereich und filtern mit */
  document.querySelectorAll('[data-jump]').forEach(function (link) {
    link.addEventListener('click', function () {
      var lv = link.dataset.jump;
      state.level = lv;
      levelBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.levelFilter === lv)); });
      apply();
    });
  });

  var random = document.getElementById('random');
  if (random) random.addEventListener('click', function (event) {
    event.preventDefault();
    var visible = cards.filter(function (c) { return !c.hidden; });
    var pool = visible.length ? visible : cards;
    var pick = pool[Math.floor(Math.random() * pool.length)];
    var link = pick.querySelector('a');
    if (link) window.location.href = link.getAttribute('href');
  });

  apply();

  /* Alte Links wie /lernen/#cafe direkt zur Lektion schicken */
  var hash = decodeURIComponent(location.hash.slice(1));
  if (hash) {
    var target = document.querySelector('.lz-card a[href="' + hash.replace(/[^a-z0-9-]/gi, '') + '/"]');
    if (target) { location.replace(target.getAttribute('href')); }
  }
})();
