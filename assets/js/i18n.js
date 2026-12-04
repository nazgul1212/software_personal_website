/* Language engine (FR-08, FR-09). See docs/design.md §4.
 * Dictionaries in /i18n/<lang>.js call I18N.register(lang, {...}).
 * Elements:  data-i18n="key"                 → textContent
 *            data-i18n-html="key"            → innerHTML (trusted, own dictionaries only)
 *            data-i18n-attr="attr:key;attr2:key2" → attributes
 */
(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en", "tr"];
  var FALLBACK = "en";
  var STORAGE_KEY = "lang";
  var dictionaries = {};

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* private mode: ignore */ }
  }

  function detect() {
    var saved = safeGet(STORAGE_KEY);
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    var prefs = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < prefs.length; i++) {
      var code = String(prefs[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return FALLBACK;
  }

  function t(lang, key) {
    var dict = dictionaries[lang] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var fb = dictionaries[FALLBACK] || {};
    if (Object.prototype.hasOwnProperty.call(fb, key)) {
      if (window.console) console.warn("[i18n] missing '" + key + "' in " + lang);
      return fb[key];
    }
    return null; // leave the HTML fallback text untouched
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(lang, el.getAttribute("data-i18n"));
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = t(lang, el.getAttribute("data-i18n-html"));
      if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length !== 2) return;
        var v = t(lang, parts[1].trim());
        if (v !== null) el.setAttribute(parts[0].trim(), v);
      });
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = FALLBACK;
    safeSet(STORAGE_KEY, lang);
    apply(lang);
  }

  window.I18N = {
    supported: SUPPORTED.slice(),
    register: function (lang, dict) { dictionaries[lang] = dict; },
    setLang: setLang,
    current: function () { return document.documentElement.lang || FALLBACK; },
    t: function (key) { return t(document.documentElement.lang || FALLBACK, key); }
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
    });
    apply(detect());
  });
})();
