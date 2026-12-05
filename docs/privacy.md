# T2 — Content inventory, privacy and risk assessment

Owner: Nazgul Khurshitova · Reviewed: 05.12.2026 · Site: https://nazgul-khurshitova.free.nf/

The site is public and indexed by search engines, and its source is in a
public GitHub repository. Anything below marked **Published** should be
treated as permanently public, because copies can survive in caches and
forks after deletion.

## 1. Content inventory

| # | Item | Where | Decision | Reason / safeguard |
|---|---|---|---|---|
| C1 | Full name (Latin and Cyrillic) | all pages | Published | Needed to identify the owner; already on KBTU lists and GitHub |
| C2 | Portrait photo `nazgul.jpg` | Home | Published | Cropped to 480×480; EXIF/GPS metadata stripped before commit |
| C3 | University, major, year of study | Home, Education | Published | Low risk, assignment requirement |
| C4 | Previous school ("School-Gymnasium No. 99") | Education | Published | School only, no city district, class or years |
| C5 | Completed courses (PP1, PP2, OOP, Maya, Sociology, History) | Education | Published | Course names only |
| C6 | Hobbies, favourite book, languages spoken/learning | Activities, Home | Published | Low risk |
| C7 | Volunteering (Almaty Marathon 2025) | Activities | Published | Event is public; no bib number or photos |
| C8 | Summer job as sales associate in the USA | Activities | Published | No employer name, city or dates, so the owner can't be located |
| C9 | Projects (KBTU University System, Health Rates analysis) | Projects | Published | No dataset with personal data is published |
| C10 | University e-mail `n_khurshitova@kbtu.kz` | Contact | Published | Institutional address; spam risk accepted (see R3) |
| C11 | GitHub profile `nazgul1212` | Contact | Published | Already public |
| C12 | Student ID number | — | **Excluded** | Used for university services; identity risk |
| C13 | Phone number, home address, date of birth | — | **Excluded** | Enables contact/location by strangers |
| C14 | Grades, GPA, transcripts, certificates, passport/visa scans | — | **Excluded** | Sensitive; not needed for the assignment |
| C15 | Personal Gmail address | — | Not on the site | **Note:** visible in the public git history as the author e-mail of some commits (see R6) |
| C16 | Bear animation and song (TikTok) | footer | Published | Third-party content, see R5 |

## 2. Data processed about visitors

- The site has no forms, analytics, trackers, ads or third-party scripts and loads no fonts or files from other domains.
- The browser stores two `localStorage` values on the visitor's own device: `lang` and `theme`. They are never sent anywhere.
- **Hosting:** InfinityFree keeps standard server logs (IP address, time, URL) and may show a browser security check that sets a cookie. This is outside the site's code; the privacy statement on the Contact page names it (see the code review, item CR-02).

## 3. Risk assessment

Likelihood and impact: L = low, M = medium, H = high.

| ID | Risk | L | I | Mitigation | Residual |
|---|---|---|---|---|---|
| R1 | Personal data leads to identity theft or stalking | L | H | Only C1–C11 published; ID, phone, address, birth date and documents excluded | Low |
| R2 | Photo reveals location via metadata | L | M | EXIF/GPS stripped; checked with Pillow on 05.12.2026: no EXIF or GPS tags in the file | Low |
| R3 | Spam or phishing to the published e-mail | M | L | University address with spam filtering; no personal address | Accepted |
| R4 | Secrets committed to the public repo (hosting password, FTP details) | L | H | No credentials in the repo; `.gitignore`; hosting login is done by the owner only | Low |
| R5 | Copyright: TikTok bear clip and "lil burger – original sound" used without a licence | M | M | Non-commercial student page, small decorative use, creator credit to be added, song is 9 s and only plays in the footer with an off button. Will be removed at once if the rights holder objects, or replaced with an own animation | Medium, accepted by owner |
| R6 | Personal Gmail visible as commit author e-mail on GitHub | M | L | Owner may enable GitHub "Keep my email address private" for future commits; past commits cannot be changed without rewriting history, which the assignment forbids | Accepted |
| R7 | Free host goes down or deletes inactive account | M | M | Source and release zip kept in GitHub; can be redeployed to any static host | Low |
| R8 | Content becomes outdated (e.g. "currently learning") | M | L | Update with each semester; change log in docs/requirements.md | Low |
| R9 | Invented or inaccurate statements about the owner | L | M | All factual content comes from the owner; text drafted with AI was checked by the owner (open items listed in docs/ai-log.md) | Low |

## 4. Review rule

Before each upload, the owner re-reads every page against this table. Any new
item is added to section 1 with a decision before it goes live.
