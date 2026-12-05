# T1 — Requirements baseline and Agile plan

## 1. Context
| Item | Description |
|---|---|
| Target audience | Teachers and TAs at KBTU, classmates, potential internship recruiters, Turkish/Kazakh/Russian-speaking friends and family |
| User goals | Quickly learn who the owner is, what they study, what they have built, and how to contact them safely |
| Scope | Static 5-page personal site (Home, Education, Activities, Projects, Contact) in kk / ru / en / tr, light and dark theme |
| Constraints | Free InfinityFree hosting and subdomain only; no paid services; individual work; deadline 06.12.2026 23:59 |
| Exclusions | Authentication, private photo area, blog/CMS, database, analytics/trackers, comments |

### Risks
| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Inaccurate machine translation (kk/tr) | Owner reviews every translation; native-speaker check during user testing |
| R-02 | Oversharing personal data | Content classification in `docs/privacy.md`; no phone/address/grades |
| R-03 | AI-generated false claims | Every claim checked by owner before commit |
| R-04 | InfinityFree limits (no SSH, possible downtime, injected ads on free plan) | Pure static files, local backup in Git, test deployed site |
| R-05 | Deadline pressure | Two short iterations, prioritised backlog, MVP first |

## 2. Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The site shall have a Home page with a short introduction of the owner. |
| FR-02 | The site shall have an Education page showing KBTU, the major and the previous high school. |
| FR-03 | The site shall list completed subjects with short accurate descriptions. |
| FR-04 | The site shall have an Activities page with hobbies, achievements and extracurricular activities. |
| FR-05 | The site shall have a Projects page showing projects/evidence of skills with safe links only. |
| FR-06 | The site shall present future study and career plans. |
| FR-07 | The site shall provide a Contact page with professional links and a short privacy statement. |
| FR-08 | Every page shall have a language selector for kk, ru, en and tr that translates all visible text, page title and meta description. |
| FR-09 | The selected language shall be remembered across pages and visits. |
| FR-10 | Every page shall have the same navigation bar linking to all five pages, with the current page highlighted. |
| FR-11 | The user shall be able to toggle light/dark theme; the choice is remembered. |
| FR-12 | A custom 404 page shall guide the user back to Home in the selected language. |

## 3. Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Layout works without horizontal scrolling from 320 px to 1920 px wide. |
| NFR-02 | Usability | Any page is reachable from any other page in one click; language switch in one click. |
| NFR-03 | Accessibility | WCAG 2.1 AA: text contrast ≥ 4.5:1, keyboard navigable, visible focus, alt text, correct `lang` attribute, respects `prefers-reduced-motion`. |
| NFR-04 | Privacy | No phone number, home address, grades, ID numbers or documents are published; no third-party trackers. |
| NFR-05 | Security | Site served over HTTPS; no secrets in repository; external links use `rel="noopener noreferrer"`; no inline user input executed. |
| NFR-06 | Performance | Each page under 500 KB total transfer; Lighthouse performance ≥ 90 on desktop. |
| NFR-07 | Maintainability | Text separated from markup in `i18n/` dictionaries; CSS variables for theme; documented in README and AGENTS.md. |
| NFR-08 | Compatibility | Works in latest Chrome, Firefox, Safari and Edge, and on Android/iOS mobile browsers. |
| NFR-09 | Encoding | All files UTF-8; Kazakh (ә, ғ, қ, ң, ө, ұ, ү, һ, і) and Turkish (ç, ğ, ı, İ, ö, ş, ü) characters render correctly. |

## 4. User stories and acceptance criteria
**US-01** As a teacher, I want to see the owner's education at a glance so that I can confirm they are a KBTU student.
- AC-01 Given I open Education, When the page loads, Then I see KBTU, the major and the previous high school.

**US-02** As a Kazakh-speaking visitor, I want to read the site in Kazakh so that I understand everything.
- AC-02 Given I am on any page, When I choose "ҚАЗ", Then all navigation, headings, body text, buttons and the page title are in Kazakh.
- AC-03 Given I chose Kazakh, When I open another page, Then it is still displayed in Kazakh.

**US-03** As a mobile visitor, I want the site to fit my phone so that I can read without zooming.
- AC-04 Given a 375 px wide screen, When I open any page, Then there is no horizontal scroll and the menu is reachable via a menu button.

**US-04** As a recruiter, I want to see projects with links so that I can evaluate skills.
- AC-05 Given I open Projects, When the page loads, Then each project shows a title, description, technologies and (if safe) a link opening in a new tab.

**US-05** As a visitor, I want to contact the owner safely so that I can reach them without the owner exposing private data.
- AC-06 Given I open Contact, When the page loads, Then I see a public e-mail/profile links and a privacy statement, and no phone or address.

**US-06** As a keyboard or screen-reader user, I want accessible navigation so that I can use the site without a mouse.
- AC-07 Given I press Tab from the top of a page, When focus moves, Then a "Skip to content" link appears first and every interactive element has a visible focus outline.
- AC-08 Given a screen reader, When it reads an image, Then meaningful alt text is announced.

**US-07** As a visitor who prefers dark interfaces, I want a dark theme so that reading is comfortable at night.
- AC-09 Given I click the theme toggle, When the theme changes, Then all pages use the dark palette and keep it after reload.

**US-08** As a visitor who mistypes a URL, I want a helpful error page so that I do not get lost.
- AC-10 Given I open a non-existent URL, When the server responds, Then I see a 404 page with a link back to Home.

## 5. Prioritised backlog (MoSCoW)
| Priority | Item | Linked IDs | Iteration |
|---|---|---|---|
| Must | Page skeleton + shared navigation | FR-01..07, FR-10 | 1 |
| Must | Responsive CSS, burgundy minimal theme | NFR-01, NFR-02 | 1 |
| Must | i18n engine + EN content | FR-08, FR-09, NFR-07 | 1 |
| Must | KK, RU translations | FR-08, NFR-09 | 1 |
| Should | TR translation | FR-08, NFR-09 | 2 |
| Must | Contact + privacy statement | FR-07, NFR-04 | 1 |
| Should | Accessibility pass | NFR-03 | 2 |
| Could | Dark mode | FR-11 | 2 |
| Could | Animations (reduced-motion aware) | NFR-03 | 2 |
| Should | 404 page | FR-12 | 2 |
| Must | Tests, review fixes, deployment | NFR-05, NFR-06, NFR-08 | 2 |

## 6. Iterations and supervision checkpoints
| Iteration | Dates | Goal |
|---|---|---|
| 1 | 04.12.2026 | Requirements, design, working site in kk/ru/en |
| 2 | 05–06.12.2026 | Turkish, accessibility, dark mode, testing, review, deployment |

### Change log after checkpoints
| Checkpoint | Change |
|---|---|
| Planning (04.12) | Added Turkish as a fourth language (owner request). Chose minimal academic style with burgundy accent and 5 separate pages. |
| _CP-01 … CP-05_ | _to be filled after each teacher checkpoint_ |
| 04.12 (owner change request) | Footer animation and song added on request; NFR-06 page budget raised from 500 KB to 1.5 MB for the Home page with footer assets (measured 656 KB, test T16). Without the footer assets each page is under 150 KB. |
| 05.12 (code review) | Privacy statement updated for the host's logs and cookie (CR-02). |
