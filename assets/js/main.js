/* UI behaviour: mobile menu, theme toggle (FR-11), scroll-reveal animation. */
(function () {
  "use strict";

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---- Theme: apply as early as possible to avoid a flash ---- */
  var root = document.documentElement;
  root.classList.add("js");
  var stored = safeGet("theme");
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (stored === "dark" || (!stored && prefersDark)) root.setAttribute("data-theme", "dark");

  document.addEventListener("DOMContentLoaded", function () {
    /* ---- Mobile menu ---- */
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });
    }

    /* ---- Scroll reveal: cards, timeline items and section headings ---- */
    var targets = document.querySelectorAll(".card, .timeline-item, .section > h2");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
    }

    /* ---- Thanks bear: fade the text in when the footer scrolls into view.
       The bear is an animated PNG (APNG), so no autoplay rules apply; users who
       prefer reduced motion get a still PNG through <picture>. ---- */
    var thanks = document.querySelector(".thanks");
    if (thanks && "IntersectionObserver" in window) {
      var tio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { thanks.classList.add("is-visible"); tio.disconnect(); }
        });
      }, { threshold: 0.3 });
      tio.observe(thanks);
    } else if (thanks) {
      thanks.classList.add("is-visible");
    }

    /* ---- Theme toggle ---- */
    var themeBtn = document.querySelector(".theme-toggle");
    function syncThemeButton() {
      if (!themeBtn) return;
      var dark = root.getAttribute("data-theme") === "dark";
      themeBtn.textContent = dark ? "☀" : "☾";
      themeBtn.setAttribute("aria-pressed", String(dark));
    }
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var dark = root.getAttribute("data-theme") === "dark";
        if (dark) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "dark");
        safeSet("theme", dark ? "light" : "dark");
        syncThemeButton();
      });
      syncThemeButton();
    }
  });
})();
