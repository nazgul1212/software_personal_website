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

    /* ---- Thanks bear + song ----
       The bear is a 70-frame sprite sheet stepped by script (Safari pauses
       videos and animated images when macOS "Reduce motion" is on, and the
       owner wants it to keep moving). The song starts when the footer scrolls
       into view if the browser allows it; browsers block sound until the
       visitor has tapped or clicked, so then the first tap starts it, and the
       speaker button turns it on or off. While the song plays, the frame is
       taken from the song's clock so the dance stays in sync. */
    var thanks = document.querySelector(".thanks");
    var bear = thanks && thanks.querySelector(".thanks-bear");
    var soundBtn = thanks && thanks.querySelector(".thanks-sound");
    var COLS = 10, ROWS = 7, FRAMES = 70;
    var BEAT = 0.804, BEAT_OFFSET = 0.21, LOOP = 8 * BEAT; /* 8 beats = one dance loop */
    var audio = null, visible = false, muted = false, rafId = null, startedAt = 0;
    function show(frame) {
      var c = frame % COLS, r = Math.floor(frame / COLS);
      bear.style.backgroundPosition = (c * 100 / (COLS - 1)) + "% " + (r * 100 / (ROWS - 1)) + "%";
    }
    function tick(now) {
      var t = (audio && !audio.paused) ? audio.currentTime - BEAT_OFFSET : (now - startedAt) / 1000;
      var pos = ((t % LOOP) + LOOP) % LOOP;
      show(Math.floor(pos / LOOP * FRAMES) % FRAMES);
      rafId = requestAnimationFrame(tick);
    }
    function animate(on) {
      if (on && rafId === null) { startedAt = performance.now(); rafId = requestAnimationFrame(tick); }
      if (!on && rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    }
    function setPressed(on) { if (soundBtn) soundBtn.setAttribute("aria-pressed", on ? "true" : "false"); }
    function playSong() {
      if (!audio) { audio = new Audio("assets/audio/thanks-bear.mp3"); audio.preload = "auto";
        audio.addEventListener("ended", function () { setPressed(false); startedAt = performance.now() - (audio.duration - BEAT_OFFSET) * 1000; }); }
      var p = audio.play();
      setPressed(true);
      if (p && p.catch) p.catch(function () { setPressed(false); if (soundBtn) soundBtn.classList.add("nudge"); });
    }
    function pauseSong() { if (audio) audio.pause(); setPressed(false); }
    /* the first tap or key press anywhere unlocks sound while the bear is on screen */
    function unlock(e) {
      if (soundBtn && soundBtn.contains(e.target)) return;
      if (visible && !muted && (!audio || audio.paused)) playSong();
    }
    if (soundBtn) {
      soundBtn.hidden = false;
      soundBtn.addEventListener("click", function () {
        soundBtn.classList.remove("nudge");
        if (audio && !audio.paused) { muted = true; pauseSong(); } else { muted = false; playSong(); }
      });
      document.addEventListener("pointerdown", unlock);
      document.addEventListener("keydown", unlock);
    }
    /* stop the song and the frame loop when the tab is hidden */
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { animate(false); if (audio) audio.pause(); }
      else if (visible) { animate(true); if (!muted && audio && audio.currentTime > 0 && !audio.ended) playSong(); }
    });
    if (thanks && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible) {
            thanks.classList.add("is-visible");
            animate(true);
            if (soundBtn && !muted) playSong();
          } else {
            animate(false);
            if (audio) { audio.pause(); if (audio.currentTime > audio.duration - 1.5) audio.currentTime = 0; }
          }
        });
      }, { threshold: 0.3 }).observe(thanks);
    } else if (thanks) {
      thanks.classList.add("is-visible"); animate(true);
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
