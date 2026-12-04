# AGENTS.md — instructions for AI coding assistants

## Scope
A static personal website for one KBTU student. Pages: Home, Education,
Activities, Projects, Contact. Must work in kk, ru, en, tr on desktop and mobile.
Out of scope: login/authentication, databases, analytics, paid services.

## Commands
- Local preview: `python3 -m http.server 8000`
- HTML validation: `npx html-validate "*.html"` (optional)
- No build step. Do not add bundlers or npm runtime dependencies.

## Conventions
- Semantic HTML5 landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page.
- All user-visible text comes from `i18n/<lang>.js` via `data-i18n` keys.
  Never hard-code visible text in HTML except as the English fallback.
- CSS custom properties in `assets/css/style.css` for colors and spacing;
  mobile-first media queries.
- Vanilla JS only, ES modules not required; keep scripts in `assets/js/`.
- Small, meaningful commits using the prefix style `feat:`, `docs:`, `fix:`,
  `style:`, `test:`, `chore:`.

## Privacy rules
Never add phone numbers, home address, grades, ID numbers, documents, or
photos of other people without permission. Do not invent achievements.

## Acceptance criteria
Every change must keep the acceptance criteria in `docs/requirements.md`
passing. Run the checks in `docs/testing.md` before tagging a release.
