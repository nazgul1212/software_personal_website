# T6 — Testing and quality evidence

Date: 05.12.2026 · Commit under test: `394ddc3` (local) and the deployed release v7
Tester: AI assistant ran the automated and deployed checks; Nazgul Khurshitova ran the manual Safari checks.

## 1. How to run

```bash
python3 -m http.server 8765            # repository root
AXE=path/to/axe.min.js python3 tests/run_tests.py http://localhost:8765 /usr/bin/google-chrome
```
`tests/run_tests.py` uses Playwright + Chrome and axe-core 4.x. It writes
`tests/last-run.json` and exits with code 1 if any test fails.

## 2. Automated tests (local, Chrome 1280 px and 375 px)

| ID | Acceptance criterion | What is checked | Result |
|---|---|---|---|
| T01 | AC-01 | Education shows KBTU, "Information Systems" and School No. 99 | ✅ Pass |
| T02 | AC-02 | Clicking ҚАЗ changes every `data-i18n` text, `<html lang>` and `<title>` on all 5 pages | ✅ Pass |
| T03 | AC-03 | Turkish stays selected on another page and after reload | ✅ Pass |
| T04 | AC-04 | 375 px: no horizontal scroll on 5 pages × 4 languages; menu opens, closes with Escape | ✅ Pass |
| T05 | AC-05 | Each project card has title, description, tags; external links use `noopener` | ✅ Pass (2 cards) |
| T06 | AC-06 | Contact has `mailto:` e-mail, GitHub link with `noopener`, privacy statement | ✅ Pass |
| T07 | AC-07 | First Tab focuses "Skip to content"; next 14 focus stops show an outline | ✅ Pass |
| T08 | AC-08 | Every `<img>` has translated alt text (4 languages); decorative bear is `aria-hidden` | ✅ Pass |
| T09 | AC-09 | Dark theme carries to another page and survives reload | ✅ Pass |
| T10 | AC-10 | 404 page links back to Home and uses absolute asset paths | ✅ Pass |
| T11 | NFR i18n | All 96 keys used in HTML exist in en/kk/ru/tr; the 4 dictionaries have identical key sets | ✅ Pass |
| T12 | NFR quality | No console errors on 6 pages × 4 languages | ✅ Pass (after CR-01 favicon fix) |
| T13 | NFR accessibility | axe-core: 0 violations on 6 pages in light and dark theme | ✅ Pass |
| T14 | Footer feature | Bear moves with Reduce motion on; the frame shown matches the song clock (±1 frame) | ✅ Pass (drift 0) |
| T15 | Privacy | No student ID, phone number or personal Gmail in published files | ✅ Pass |
| T16 | NFR performance | Home page incl. bear sprite and song loads under 1.5 MB | ✅ Pass (656 KB) |

**Result: 16 / 16 passed.**

### Failures found and fixed during testing (evidence that tests work)
| When | Test | Failure | Fix |
|---|---|---|---|
| 04.12 | manual | Pages stayed English: dictionaries loaded before `i18n.js` | Script order fixed (`1947f6d`) |
| 04.12 | axe | `heading-order` on Projects (h1 → h3) | Project titles changed to h2 (`99ab99b`) |
| 04.12 | manual, phone | "Currently learning" badge broke into columns in Russian | `inline-block` badge (`af77f50`) |
| 04.12 | manual, Safari | Bear video showed one still frame; later a broken image; later frozen with Reduce motion on | Moved to a script-driven sprite (`1155427`, `68825eb`, `fcd47e0`) |
| 05.12 | T12 | Console 404 for `/favicon.ico` on every page | CR-01 favicon |
| 05.12 | T13 | First run reported colour-contrast errors | Not a site bug: axe ran while fade-in animations were mid-way; test now waits 2.5 s. Final colours pass |

## 3. Deployed-site checks (https://nazgul-khurshitova.free.nf/, release v7)

Run on 05.12.2026 in the Claude desktop app's built-in browser (Chromium) and by the owner in Safari on macOS.

| ID | Check | Result |
|---|---|---|
| D1 | `http://…/education.html` redirects to `https://` | ✅ Pass |
| D2 | ҚАЗ on Education: title "Білім · Назгул Хуршитова", h1 "Білім" | ✅ Pass |
| D3 | Kazakh stays selected on Projects | ✅ Pass |
| D4 | `/no-such-page-xyz` returns status 404 with the custom page in Kazakh and a Home button (`/index.html`) | ✅ Pass (AC-10 on the real server) |
| D5 | Contact at 375 px: no horizontal scroll | ✅ Pass |
| D6 | Photo, bear sprite and song served with correct types (`image/jpeg`, `image/png`, `audio/mpeg`) | ✅ Pass |
| D7 | Bear dances and song plays in Safari (owner, macOS, Reduce motion on) | ✅ Pass (owner confirmed 04.12) |
| D8 | Release v8 live: all 5 pages load the new files (`?v=7`), favicon 200, updated privacy text, `main.js` with CR-04, no console errors | ✅ Pass (05.12, after uploading the 12 changed files) |

Note: the built-in browser first showed an old cached copy (NK monogram). The
`?v=` version tags on CSS/JS were added for this reason; after a fresh load the
live site matched release v7.

## 4. Traceability

| Requirement | Acceptance criterion | Tests |
|---|---|---|
| FR Education page | AC-01 | T01 |
| FR Four languages | AC-02, AC-03 | T02, T03, T11, D2, D3 |
| NFR Responsive | AC-04 | T04, D5 |
| FR Projects page | AC-05 | T05 |
| FR Contact + privacy | AC-06 | T06, T15 |
| NFR Accessibility | AC-07, AC-08 | T07, T08, T13 |
| FR Dark theme | AC-09 | T09 |
| FR Error page | AC-10 | T10, D4 |
| NFR Performance / quality | — | T12, T16 |
| Footer animation and song (change request 04.12) | — | T14, D7 |

## 5. User test

To be done by the owner with one other person (task: "find Nazgul's projects,
switch to Russian, and find how to contact her"). Record observations here.
