/* Local-only theme selection. Loaded before CSS to avoid a flash of the wrong palette. */
(function () {
  'use strict';
  var config = window.SITE_CONFIG;
  var key = config.themeStorageKey;
  var current = config.defaultTheme || 'abyss';
  try { current = localStorage.getItem(key) || current; } catch (_) {}
  function apply(theme, persist) {
    if (!Object.prototype.hasOwnProperty.call(config.themes, theme)) theme = config.defaultTheme;
    current = theme;
    document.documentElement.dataset.theme = theme;
    var accent = config.themes[theme].accent;
    if (/^#[0-9a-f]{6}$/i.test(accent)) document.documentElement.style.setProperty('--mint', accent);
    var select = document.getElementById('theme-select');
    if (select) select.value = theme;
    document.querySelectorAll('[data-theme-choice]').forEach(function (button) { button.setAttribute('aria-pressed', button.dataset.themeChoice === theme); });
    var colorScheme = document.querySelector('meta[name="color-scheme"]');
    if (colorScheme) colorScheme.content = theme === 'abyss' ? 'dark' : 'light';
    var seal = document.querySelector('.hero-seal');
    if (seal) seal.innerHTML = theme === 'ink' ? '观<br>澜' : '溟<br>海';
    if (persist) { try { localStorage.setItem(key, theme); } catch (_) {} }
    window.dispatchEvent(new CustomEvent('radar-theme-change', { detail: { theme: theme } }));
  }
  apply(current, false);
  window.RadarTheme = { apply: apply };
  document.addEventListener('DOMContentLoaded', function () {
    apply(current, false);
    var select = document.getElementById('theme-select');
    if (select) select.addEventListener('change', function (event) { apply(event.target.value, true); });
    document.querySelectorAll('[data-theme-choice]').forEach(function (button) { button.addEventListener('click', function () { apply(button.dataset.themeChoice, true); }); });
  });
  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    var stored = config.defaultTheme;
    try { stored = localStorage.getItem(key) || stored; } catch (_) { stored = current; }
    apply(stored, false);
  });
  window.addEventListener('storage', function (event) { if (event.key === key || event.key === null) { apply(event.newValue || config.defaultTheme, false); } });
})();
