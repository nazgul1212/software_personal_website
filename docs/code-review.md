# Agentic code review

Date: 05.12.2026 · Reviewer: AI coding assistant (Claude Opus 5.5) · Decisions: Nazgul Khurshitova (owner)
Scope: all HTML pages, `assets/css/style.css`, `assets/js/main.js`, `assets/js/i18n.js`,
`i18n/*.js`, `.htaccess`, at commit `863a88a`.

Inputs the reviewer used: the source files, the browser console and server log
from the automated test run (docs/testing.md), axe-core results, and the
privacy rules in AGENTS.md.

## Summary

| ID | Suggestion | Decision | Commit |
|---|---|---|---|
| CR-01 | Add a favicon; every page load requests `/favicon.ico` and gets a 404 | **Accepted** | `de3cae4` |
| CR-02 | Add a cookie consent banner, because the privacy statement talks about stored data | **Corrected** — no banner; fix the statement instead | `1aaf141` |
| CR-03 | The sound button is named "Play the bear's song" even while the song plays | **Accepted** | `efe8b48` |
| CR-04 | The song and the animation loop keep running when the tab is hidden | **Accepted** | `df562fd` |
| CR-05 | Respect `prefers-reduced-motion` and show a still bear | **Rejected** | — |

## Details

### CR-01 — Missing favicon (accepted)
**Finding:** the test run's server log showed `GET /favicon.ico 404` on every page,
and the browser console reported one error per page.
**Change:** added `assets/img/favicon.svg` (burgundy NK monogram) and a
`<link rel="icon">` on all six pages (`/assets/...` absolute path on 404.html).
**Check:** console errors on all pages are now 0 (test T12).

### CR-02 — Cookie banner (corrected)
**Suggestion as given:** add a cookie consent banner.
**Why corrected:** the site itself sets no cookies. It stores only the visitor's
language and theme in `localStorage`, which is strictly necessary for a feature
the visitor chose, so no consent banner is needed. A banner would add JavaScript
and clutter for no benefit.
**What was really wrong:** the privacy statement said the site uses no cookies
at all, but the free host (InfinityFree) keeps server logs and can show a
security check that sets its own cookie. The statement was inaccurate.
**Change:** one sentence added to the privacy statement in en, kk, ru and tr;
docs/privacy.md section 2 updated.

### CR-03 — Sound toggle name (accepted)
**Finding:** the button uses `aria-pressed` to show on/off, but its name was
"Play the bear's song", so a screen reader announced "Play the bear's song,
toggle button, pressed" while the song was playing.
**Change:** neutral name "Bear's song" (Аюдың әні / Песня медвежонка /
Ayıcığın şarkısı); `aria-pressed` now carries the state, which is the
WAI-ARIA toggle button pattern.

### CR-04 — Hidden tab (accepted)
**Finding:** `IntersectionObserver` does not fire when the visitor switches
tabs, so the song kept playing in a background tab and the frame loop kept
being scheduled.
**Change:** `visibilitychange` handler pauses the song and the loop when the
tab is hidden and resumes them only if the footer is still on screen and the
visitor had not muted it.

### CR-05 — Reduced motion for the bear (rejected)
**Suggestion:** when the visitor's system has "Reduce motion" turned on, show a
still image instead of the dancing bear (the earlier behaviour).
**Why rejected:** the owner tested on a Mac with Reduce motion on, saw a frozen
bear, and asked for it to move. The animation is small (160 px), sits only in
the footer, has no flashing, and stops when the footer is off screen or the tab
is hidden, so it does not affect reading the content. All other motion on the
site (page reveal effects, transitions, the button pulse) still respects
`prefers-reduced-motion`.
**Risk accepted:** documented here and in docs/design.md. Revisit if a user
test reports discomfort.
