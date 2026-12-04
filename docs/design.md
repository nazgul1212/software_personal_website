# T3 — Software design

## 1. Sitemap
```mermaid
flowchart TD
    Home["Home (index.html)"] --> Edu["Education"]
    Home --> Act["Activities"]
    Home --> Proj["Projects"]
    Home --> Con["Contact"]
    Edu & Act & Proj & Con -.shared nav.-> Home
    NF["404 page"] --> Home
```
Every page carries the same header: logo/name → Home, 5 nav links,
language selector (ҚАЗ · РУС · ENG · TÜR) and a theme toggle.

| Page | Content | Requirements |
|---|---|---|
| Home | Name, one-paragraph intro, photo/illustration, quick links | FR-01 |
| Education | KBTU + major, previous high school, timeline, completed subjects | FR-02, FR-03 |
| Activities | Hobbies, achievements, extracurriculars | FR-04 |
| Projects | Project cards with tech tags and safe links; future plans | FR-05, FR-06 |
| Contact | Public e-mail/profile links, privacy statement | FR-07 |
| 404 | Friendly message + link Home | FR-12 |

## 2. Low-fidelity wireframes

### Desktop (≥ 900 px)
```
+--------------------------------------------------------------------+
| Name          Home  Education  Activities  Projects  Contact       |
|                                     [ҚАЗ|РУС|ENG|TÜR]  [☾]        |
+--------------------------------------------------------------------+
|                                                                    |
|   H1  Hello, I'm <Name>                     +-----------+          |
|   Short intro paragraph (2–3 lines)         |  photo /  |          |
|   [Education →]  [Projects →]               |  avatar   |          |
|                                             +-----------+          |
|--------------------------------------------------------------------|
|   +-------------+  +-------------+  +-------------+                |
|   | card        |  | card        |  | card        |   (sections)   |
|   +-------------+  +-------------+  +-------------+                |
+--------------------------------------------------------------------+
| © 2026 Name · privacy statement link                               |
+--------------------------------------------------------------------+
```

### Mobile (≤ 600 px)
```
+------------------------+
| Name             [☰]   |
+------------------------+
| (menu opens as a list) |
|  Home                  |
|  Education ...         |
|  [ҚАЗ|РУС|ENG|TÜR] [☾] |
+------------------------+
|  +------------------+  |
|  |  photo / avatar  |  |
|  +------------------+  |
|  H1 Hello, I'm Name    |
|  intro paragraph       |
|  [Education →]         |
|  +------------------+  |
|  | card (stacked)   |  |
|  +------------------+  |
+------------------------+
| © 2026 Name            |
+------------------------+
```

## 3. UML (editable Mermaid source)
- Sequence diagram — language switching: [`uml/sequence-language-switch.mmd`](uml/sequence-language-switch.mmd)
- Component diagram — architecture: [`uml/component-diagram.mmd`](uml/component-diagram.mmd)

## 4. Architecture
- **Type:** static multi-page site; no server code, no database.
- **Structure:** each page is a standalone HTML file using semantic landmarks
  (`header > nav`, `main`, `footer`). Shared header/footer markup is repeated
  in each file (5 pages, cheap to maintain) rather than injected by JS, so the
  site still has navigation if JavaScript fails.
- **Presentation:** one stylesheet `assets/css/style.css`, mobile-first, CSS
  custom properties for colors (burgundy accent `#9f1239`) and spacing;
  `[data-theme="dark"]` overrides the variables.
- **Behaviour:** `assets/js/main.js` (mobile menu, theme toggle, scroll reveal)
  and `assets/js/i18n.js` (language engine).
- **Content:** `i18n/en.js`, `kk.js`, `ru.js`, `tr.js` each register one
  dictionary object `{ key: "text" }`. HTML elements reference keys with
  `data-i18n="edu.kbtu.title"`; attributes with `data-i18n-attr="alt:key"`.

### Language-switching mechanism
1. On load `i18n.js` reads `localStorage.lang`; if missing it uses the first
   supported browser language, else English.
2. It replaces text of every `[data-i18n]` element, the `<title>`, the meta
   description, and sets `<html lang="kk|ru|en|tr">`.
3. Clicking a language button saves the choice and re-renders without reload,
   so the visitor stays on the same page and scroll position.
4. English text is also written directly into the HTML as a no-JS fallback.

### Storage approach
Only `localStorage` keys `lang` and `theme`. No cookies, no personal data,
no server-side storage.

## 5. Design decisions and trade-offs
| # | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Client-side JS dictionaries for translation | 4 copies of every page (`/kk/`, `/ru/` …); PHP | One HTML per page and one place per language is easy to maintain. Cost: search engines mostly index the English fallback, and text flashes briefly before translation. Acceptable for a personal site. |
| DD-02 | Vanilla CSS, no framework | Bootstrap / Tailwind | Smaller pages (NFR-06), full control of the minimal look, no licence tracking. Cost: more hand-written responsive CSS. |
| DD-03 | Repeat header/footer in each HTML file | JS includes, PHP `include` | Works without JS and without server code. Cost: a nav change must be made in 6 files. |
| DD-04 | No contact form; `mailto:` + profile links | PHP mail form | No spam handling or input validation surface, no server mail config on InfinityFree. Cost: visitor needs a mail client. |

## 6. Reused components and licences
| Component | Source | Licence |
|---|---|---|
| System font stack | OS fonts | n/a |
| Inline SVG icons (written by hand) | own work | MIT (this repo) |
| Portrait photo `assets/img/nazgul.jpg` | owner's own photo; cropped, EXIF/GPS stripped | all rights reserved |
| Bear animation `assets/img/thanks-bear-sprite.png` (70-frame sprite sheet) | TikTok clip saved by the owner (creator handle: _to be added_); original text and white background removed frame by frame, packed into a transparent sprite sheet (~350 KB) stepped by main.js, because Safari pauses videos and animated images when macOS Reduce Motion is on | Not licensed to us — used as a small non-commercial decorative element with attribution; **copyright risk noted in docs/privacy.md**, replace with own animation if the creator objects |
| Bear song `assets/audio/thanks-bear.mp3` | TikTok sound "lil burger – original sound", saved by the owner; trimmed to a 9-second clip with a 1 s fade-out, mono 64 kbps (~73 KB), metadata stripped; plays once per visit to the footer | Not licensed to us — decorative, non-commercial, plays only in the footer with an on/off button; **copyright risk noted in docs/privacy.md**, remove if the rights holder objects |
_Any further reused asset must be added here before it is committed._
