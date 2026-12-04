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

    /* ---- Thanks bear: a 70-frame sprite sheet stepped by script at 10 fps.
       A sprite is used instead of a video or animated image because Safari
       pauses those when macOS "Reduce motion" is on, and the owner wants the
       bear to keep moving. It only runs while the footer is on screen. ---- */
    var thanks = document.querySelector(".thanks");
    var bear = thanks && thanks.querySelector(".thanks-bear");
    var COLS = 10, ROWS = 7, FRAMES = 70, frame = 0, timer = null;
    function step() {
      var c = frame % COLS, r = Math.floor(frame / COLS);
      bear.style.backgroundPosition = (c * 100 / (COLS - 1)) + "% " + (r * 100 / (ROWS - 1)) + "%";
      frame = (frame + 1) % FRAMES;
    }
    function play() { if (bear && !timer) timer = setInterval(step, 100); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if (thanks && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { thanks.classList.add("is-visible"); play(); } else { stop(); }
        });
      }, { threshold: 0.1 }).observe(thanks);
    } else if (thanks) {
      thanks.classList.add("is-visible"); play();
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
