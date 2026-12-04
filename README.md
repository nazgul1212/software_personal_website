# Personal Website — Software Engineering TSIS #01

An original, multilingual personal website built as part of the KBTU
Software Engineering course (Teacher-Supervised Individual Study #01).

## Languages
Kazakh (kk), Russian (ru), English (en) and Turkish (tr).

## Tech stack
- Semantic HTML5, plain CSS, vanilla JavaScript (no build step, no frameworks)
- Static hosting on InfinityFree (free subdomain, HTTPS)

## Structure
```
/                 site root (uploaded to InfinityFree `htdocs/`)
├── index.html    Home
├── education.html
├── activities.html
├── projects.html
├── contact.html
├── assets/       CSS, JS, images
├── i18n/         one JSON-like dictionary per language
└── docs/         requirements, design, UML, tests, AI log
```

## Run locally
No build is required. Serve the folder with any static server, e.g.:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Upload everything except `docs/`, `.git/` and `README.md`/`AGENTS.md` to the
InfinityFree `htdocs/` folder via File Manager or FTP. See `docs/deployment.md`.

## AI assistance
This project is built through a documented vibe-coding workflow with
Claude Code (model: Claude Opus 5.5). See `docs/ai-log.md`.

## License
Code: MIT (see `LICENSE`). Personal text and photos: all rights reserved.
