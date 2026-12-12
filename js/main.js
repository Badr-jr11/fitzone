
(function () {
  var STORAGE_KEY = 'fitzone-theme';

  function readSaved() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (error) { return null; }
  }

  function save(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (error) { /* storage can be blocked */ }
  }

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function updateButtons() {
    var dark = currentTheme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.textContent = dark ? 'Light mode' : 'Dark mode';
    });
  }

  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateButtons();
  }

  // Switches between the light and the dark theme and saves the choice.
  window.toggleTheme = function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    apply(next);
    save(next);
  };


  document.documentElement.setAttribute('data-theme', readSaved() === 'dark' ? 'dark' : 'light');

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', window.toggleTheme);
    });
    updateButtons();
  });
})();


document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('registerForm');
  if (!form) { return; }

  var range = document.getElementById('days');
  var label = document.getElementById('daysLabel');

  function showDays() {
    label.textContent = range.value + (range.value === '1' ? ' day / week' : ' days / week');
  }

  range.addEventListener('input', showDays);


  form.addEventListener('reset', function () {
    setTimeout(showDays, 0);
  });

  showDays();
});


document.addEventListener('DOMContentLoaded', function () {
  var summary = document.getElementById('summary');
  if (!summary) { return; }

  var params = new URLSearchParamsje  (window.location.search);
  var name = params.get('fullName');

  if (name) {
    document.getElementById('memberName').textContent = name;
  }

  [['Sport', params.get('sport')], ['E-mail', params.get('email')]].forEach(function (row) {
    if (!row[1]) { return; }
    var item = document.createElement('li');
    item.textContent = row[0] + ': ' + row[1];
    summary.appendChild(item);
  });

  summary.hidden = summary.children.length === 0;
});


document.addEventListener('DOMContentLoaded', function () {
  var button = document.getElementById('printBtn');
  if (button) {
    button.addEventListener('click', function () { window.print(); });
  }
});
