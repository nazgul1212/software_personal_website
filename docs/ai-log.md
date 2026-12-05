# AI usage log

Owner: Nazgul Khurshitova · Tool: Claude (Anthropic), model Claude Opus 5.5, used as a coding
assistant in a project chat · Period: 04.12.2026 – 05.12.2026

This log records what the AI did, what the owner decided, and what was
checked by a person. Screenshots of the conversation go in 03_AI_Evidence.pdf.

## 1. Rules the AI worked under
- `AGENTS.md`: no invented achievements; no phone, address, grades, ID numbers or documents; vanilla HTML/CSS/JS only.
- Small separate commits pushed in stages, with real commit times (no back-dating, no squashing).
- The owner signs in to GitHub and InfinityFree and uploads files herself; the AI never handled passwords.

## 2. Log

| # | Date | Task given to AI | AI output | Owner decision / human check |
|---|---|---|---|---|
| 1 | 04.12 | Summarise TSIS #01 requirements from the PDF and plan the work | Requirements baseline, user stories, AC-01…AC-10, backlog (docs/requirements.md) | Owner reviewed the plan |
| 2 | 04.12 | Propose design options | Offered style, page structure, colour and logo choices | Owner chose: minimal academic, 5 pages, burgundy, NK monogram; asked to add Turkish |
| 3 | 04.12 | Design docs | Sitemap, wireframes, architecture, Mermaid UML (docs/design.md, docs/uml/) | Accepted |
| 4 | 04.12 | Build the site skeleton, CSS, i18n engine | HTML for 6 pages, CSS, `i18n.js`, `main.js` | — |
| 5 | 04.12 | Write content from the owner's facts | English text from the owner's message; kk, ru, tr translations | Owner gave all facts (name, KBTU, major, school, hobbies, projects, plans, e-mail, GitHub, courses, volunteering, US job). Owner corrected Cyrillic name to "Назгул" |
| 6 | 04.12 | Testing | Found dictionaries loading before engine (pages stayed English) and a heading-order a11y error; fixed | Fixes are separate commits |
| 7 | 04.12 | Free domain and hosting | Steps for InfinityFree, `.htaccess`, deployment guide, release zip | Owner created the account and subdomain and uploaded the files |
| 8 | 04.12 | Owner's updates: languages, favourite book, "currently learning", photo instead of NK | Implemented in 4 languages; photo cropped and metadata removed | Owner supplied photo and facts |
| 9 | 04.12 | "Thanks for visiting" bear animation at the end | Removed text and background from a short video a friend made for the owner, built footer animation; fixed Safari problems in 4 rounds | Owner tested each round in Safari and gave feedback ("doesn't look good", "not animated", "remove background") |
| 10 | 04.12 | Add the song, synced with the bear; then 9 s and a bigger footer | Song plays when the footer is visible, synced by beat analysis (the AI cannot hear audio, so the owner checked the timing by ear) | Owner approved ("very nice") |
| 11 | 05.12 | Privacy and risk assessment | docs/privacy.md | Pending owner review |
| 12 | 05.12 | Agentic code review | 5 suggestions: 3 accepted, 1 corrected, 1 rejected (docs/code-review.md), 4 fix commits | CR-05 rejected because of the owner's explicit request |
| 13 | 05.12 | Testing report | 16 automated tests, 8 deployed checks, traceability (docs/testing.md) | Owner did Safari checks |

## 3. Where the AI was wrong or needed correcting
- Loaded the language files in the wrong order, so the first build showed only English. Found by testing, fixed in `1947f6d`.
- Wrote a sentence about the school ("where my interest in languages and exact sciences began") that the owner did not say. **Open:** owner to confirm or remove.
- The first three bear versions did not work in Safari (video autoplay, WebP, Reduce motion). Each was found by the owner on her Mac, not by the AI's tests, because the AI could only test in Chrome.
- The privacy statement said "no cookies" without considering the host's security cookie (CR-02).

## 4. Open items for the owner
- [ ] Confirm what each project actually does (one sentence each) and what PP1/PP2 covered.
- [ ] Confirm or remove the school sentence (section 3).
- [x] Bear video source confirmed: made by a friend for the owner (05.12). Song remains a TikTok sound (risk R5).
- [ ] Re-upload the site after these content changes (deployment changes are not automatic).
- [ ] Run the user test with one other person (docs/testing.md §5) and write the reflection.
