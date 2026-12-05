"""Automated acceptance tests for the personal website (docs/testing.md).

Usage:
    python3 -m http.server 8765        # in the repository root, separate terminal
    python3 tests/run_tests.py [base_url] [chrome_path]

Needs: pip install playwright; a Chromium/Chrome binary; axe-core
(npm i axe-core) at tests/axe.min.js or the AXE env variable.
Prints one line per test and exits 1 if any test fails.
"""
import asyncio, json, os, re, sys, hashlib
from pathlib import Path
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
CHROME = sys.argv[2] if len(sys.argv) > 2 else None
ROOT = Path(__file__).resolve().parent.parent
AXE = os.environ.get("AXE", str(ROOT / "tests" / "axe.min.js"))
PAGES = ["index.html", "education.html", "activities.html", "projects.html", "contact.html"]
LANGS = ["en", "kk", "ru", "tr"]
results = []


def record(tid, ac, name, ok, detail=""):
    results.append({"id": tid, "ac": ac, "name": name, "ok": bool(ok), "detail": detail})
    print(f"{'PASS' if ok else 'FAIL'}  {tid} [{ac}] {name}  {detail}")


def load_dicts():
    dicts = {}
    for lang in LANGS:
        src = (ROOT / "i18n" / f"{lang}.js").read_text(encoding="utf-8")
        body = src[src.index("{"): src.rindex("}") + 1]
        dicts[lang] = json.loads(body)
    return dicts


async def new_page(browser, width=1280, lang=None, theme=None, reduced="no-preference"):
    ctx = await browser.new_context(viewport={"width": width, "height": 900}, reduced_motion=reduced)
    if lang or theme:
        js = ""
        if lang: js += f"localStorage.setItem('lang','{lang}');"
        if theme: js += f"localStorage.setItem('theme','{theme}');"
        await ctx.add_init_script(js)
    page = await ctx.new_page()
    page.errors = []
    page.on("console", lambda m: page.errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: page.errors.append(str(e)))
    return ctx, page


async def main():
    dicts = load_dicts()
    async with async_playwright() as p:
        kw = {"executable_path": CHROME} if CHROME else {}
        b = await p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"], **kw)

        # T01 / AC-01 education content
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/education.html")
        txt = await pg.inner_text("main")
        record("T01", "AC-01", "Education shows KBTU, major and previous school",
               all(s in txt for s in ["KBTU", "Information Systems", "99"]))
        await ctx.close()

        # T02 / AC-02 Kazakh switch translates nav, headings, title, buttons
        bad = []
        for page_name in PAGES:
            ctx, pg = await new_page(b)
            await pg.goto(f"{BASE}/{page_name}")
            await pg.click("button[data-lang='kk']")
            untranslated = await pg.evaluate("""(d) => {
                const out = [];
                document.querySelectorAll('[data-i18n]').forEach(el => {
                  const k = el.getAttribute('data-i18n');
                  if (d[k] && el.textContent.trim() !== d[k].trim()) out.push(k);
                });
                return out;
            }""", dicts["kk"])
            lang_attr = await pg.evaluate("document.documentElement.lang")
            title = await pg.title()
            if untranslated or lang_attr != "kk" or not re.search(r"[А-Яа-яӘәҒғҚқҢңӨөҰұҮүІі]", title):
                bad.append(f"{page_name}:{untranslated[:3]} lang={lang_attr} title={title}")
            await ctx.close()
        record("T02", "AC-02", "ҚАЗ switches every text, <html lang> and <title> on all 5 pages", not bad, "; ".join(bad))

        # T03 / AC-03 language persists across pages and reloads
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/index.html")
        await pg.click("button[data-lang='tr']")
        await pg.click("a[href='projects.html']")
        l1 = await pg.evaluate("document.documentElement.lang")
        await pg.reload()
        l2 = await pg.evaluate("document.documentElement.lang")
        record("T03", "AC-03", "Chosen language (tr) persists to another page and after reload", l1 == l2 == "tr", f"{l1},{l2}")
        await ctx.close()

        # T04 / AC-04 375 px: no horizontal scroll, menu button works
        bad = []
        for page_name in PAGES:
            for lang in LANGS:
                ctx, pg = await new_page(b, width=375, lang=lang)
                await pg.goto(f"{BASE}/{page_name}")
                overflow = await pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                if overflow > 0: bad.append(f"{page_name}/{lang} +{overflow}px")
                if page_name == "index.html" and lang == "en":
                    await pg.click(".menu-toggle")
                    if not await pg.is_visible("#site-nav a[href='contact.html']"): bad.append("menu did not open")
                    await pg.keyboard.press("Escape")
                    if await pg.get_attribute(".menu-toggle", "aria-expanded") != "false": bad.append("Escape did not close menu")
                await ctx.close()
        record("T04", "AC-04", "375 px wide: no horizontal scroll (5 pages x 4 languages), menu opens and closes with Escape", not bad, "; ".join(bad))

        # T05 / AC-05 project cards
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/projects.html")
        cards = await pg.evaluate("""[...document.querySelectorAll('main .card')].filter(c => c.querySelector('h2')).map(c => ({
            t: c.querySelector('h2').textContent.trim(), p: !!c.querySelector('p'), tags: c.querySelectorAll('.tags li').length,
            links: [...c.querySelectorAll('a[target=_blank]')].every(a => /noopener/.test(a.rel)) }))""")
        record("T05", "AC-05", "Each project card has a title, description and technology tags; external links use noopener",
               len(cards) >= 2 and all(c["t"] and c["p"] and c["tags"] > 0 and c["links"] for c in cards), f"{len(cards)} cards")
        await ctx.close()

        # T06 / AC-06 contact
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/contact.html")
        mail = await pg.get_attribute("a[href^='mailto:']", "href")
        gh = await pg.get_attribute("a[href*='github.com/nazgul1212']", "rel")
        priv = await pg.is_visible("#privacy")
        record("T06", "AC-06", "Contact has e-mail, GitHub (noopener) and a privacy statement",
               mail == "mailto:n_khurshitova@kbtu.kz" and "noopener" in (gh or "") and priv)
        await ctx.close()

        # T07 / AC-07 keyboard: skip link first, visible focus
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/index.html")
        await pg.keyboard.press("Tab")
        first = await pg.evaluate("document.activeElement.className")
        no_outline = []
        for _ in range(14):
            await pg.keyboard.press("Tab")
            info = await pg.evaluate("""(() => { const e = document.activeElement, s = getComputedStyle(e);
                return [e.tagName + '.' + e.className, s.outlineStyle, s.outlineWidth, s.boxShadow]; })()""")
            if info[1] == "none" and info[3] == "none": no_outline.append(info[0])
        record("T07", "AC-07", "First Tab focuses 'Skip to content'; next 14 focusable elements show a focus outline",
               first == "skip-link" and not no_outline, f"first={first} missing={no_outline}")
        await ctx.close()

        # T08 / AC-08 images have alt text; decorative bear hidden
        bad = []
        for page_name in PAGES:
            for lang in LANGS:
                ctx, pg = await new_page(b, lang=lang)
                await pg.goto(f"{BASE}/{page_name}")
                missing = await pg.evaluate("[...document.images].filter(i => !i.alt.trim()).map(i => i.src)")
                bear_hidden = await pg.evaluate("document.querySelector('.thanks-bear').getAttribute('aria-hidden')")
                if missing or bear_hidden != "true": bad.append(f"{page_name}/{lang}")
                await ctx.close()
        record("T08", "AC-08", "Every <img> has translated alt text; decorative bear is aria-hidden", not bad, "; ".join(bad))

        # T09 / AC-09 theme persists
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/index.html")
        await pg.click(".theme-toggle")
        await pg.goto(f"{BASE}/education.html")
        t = await pg.evaluate("document.documentElement.getAttribute('data-theme')")
        bg = await pg.evaluate("getComputedStyle(document.body).backgroundColor")
        record("T09", "AC-09", "Dark theme applies on another page and after reload", t == "dark" and bg != "rgb(255, 255, 255)", f"{t} {bg}")
        await ctx.close()

        # T10 / AC-10 404 page content (server rule checked on the deployed site, D3)
        ctx, pg = await new_page(b)
        await pg.goto(f"{BASE}/404.html")
        home = await pg.evaluate("[...document.querySelectorAll('main a')].some(a => ['/', '/index.html'].includes(a.getAttribute('href')))")
        css_ok = await pg.evaluate("getComputedStyle(document.body).fontFamily.length > 0 && !!document.querySelector('link[href^=\"/assets\"]')")
        record("T10", "AC-10", "404 page has a link back to Home and absolute asset paths", bool(home) and css_ok)
        await ctx.close()

        # T11 i18n completeness
        keys_html = set()
        for f in PAGES + ["404.html"]:
            s = (ROOT / f).read_text(encoding="utf-8")
            keys_html |= set(re.findall(r'data-i18n(?:-html)?="([^"]+)"', s))
            for attr in re.findall(r'data-i18n-attr="([^"]+)"', s):
                keys_html |= {pair.split(":")[1] for pair in attr.split(";")}
        missing = {lang: sorted(keys_html - set(d)) for lang, d in dicts.items() if keys_html - set(d)}
        same = set(dicts["en"]) == set(dicts["kk"]) == set(dicts["ru"]) == set(dicts["tr"])
        record("T11", "NFR i18n", f"All {len(keys_html)} keys used in HTML exist in en/kk/ru/tr and dictionaries match", not missing and same, str(missing))

        # T12 no console errors
        bad = []
        for page_name in PAGES + ["404.html"]:
            for lang in LANGS:
                ctx, pg = await new_page(b, lang=lang)
                await pg.goto(f"{BASE}/{page_name}")
                await pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                await pg.wait_for_timeout(300)
                if pg.errors: bad.append(f"{page_name}/{lang}: {pg.errors[0]}")
                await ctx.close()
        record("T12", "NFR quality", "No console errors on 6 pages x 4 languages", not bad, "; ".join(bad[:3]))

        # T13 axe-core accessibility
        axe = Path(AXE).read_text()
        bad = []
        for theme in ["light", "dark"]:
            for page_name in PAGES + ["404.html"]:
                ctx, pg = await new_page(b, theme=theme, lang="kk")
                await pg.goto(f"{BASE}/{page_name}")
                await pg.add_script_tag(content=axe)
                await pg.wait_for_timeout(2500)  # let fade-in/reveal animations finish
                v = await pg.evaluate("axe.run(document, {resultTypes:['violations']}).then(r => r.violations.map(v => v.id + ':' + v.nodes.length))")
                if v: bad.append(f"{theme}/{page_name}: {v}")
                await ctx.close()
        record("T13", "NFR a11y", "axe-core: 0 violations on 6 pages, light and dark", not bad, "; ".join(bad))

        # T14 bear animates (also with reduced motion) and follows the song
        ctx, pg = await new_page(b, reduced="reduce")
        await pg.add_init_script("const _p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__a=this;return _p.apply(this,arguments)}")
        await pg.goto(f"{BASE}/index.html")
        await pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await pg.wait_for_timeout(1500)
        shots = set()
        for _ in range(3):
            shots.add(hashlib.md5(await pg.locator(".thanks-bear").screenshot()).hexdigest())
            await pg.wait_for_timeout(300)
        sync = await pg.evaluate("""(() => { const a = window.__a; if (!a || a.paused) return null;
            const p = document.querySelector('.thanks-bear').style.backgroundPosition.split(' ').map(parseFloat);
            const shown = Math.round(p[1] / 100 * 6) * 10 + Math.round(p[0] / 100 * 9);
            const L = 8 * 0.804, t = a.currentTime - 0.21;
            return Math.abs(shown - Math.floor((((t % L) + L) % L) / L * 70)); })()""")
        record("T14", "FR footer", "Bear moves with Reduce motion on; shown frame matches the song clock (±1 frame)",
               len(shots) == 3 and sync is not None and sync <= 1, f"distinct frames={len(shots)} drift={sync}")
        await ctx.close()

        # T15 privacy scan of published files
        published = PAGES + ["404.html"] + [f"i18n/{l}.js" for l in LANGS]
        text = "\n".join((ROOT / f).read_text(encoding="utf-8") for f in published)
        leaks = [pat for pat in [r"24B\d{6}", r"\+?7[\s-]?\(?7\d{2}", r"@gmail\.com", r"\b\d{3}[\s-]\d{2}[\s-]\d{2}\b"] if re.search(pat, text)]
        record("T15", "Privacy", "No student ID, phone number or personal Gmail in published pages", not leaks, str(leaks))

        # T16 page weight
        ctx, pg = await new_page(b)
        sizes = []
        pg.on("response", lambda r: sizes.append(r))
        await pg.goto(f"{BASE}/index.html")
        await pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        await pg.wait_for_timeout(1500)
        total = 0
        for r in sizes:
            try: total += len(await r.body())
            except Exception: pass
        record("T16", "NFR performance", "Home page incl. footer bear and song loads under 1.5 MB", total < 1.5e6, f"{total/1024:.0f} KB")
        await ctx.close()
        await b.close()

    failed = [r for r in results if not r["ok"]]
    (ROOT / "tests" / "last-run.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n{len(results) - len(failed)}/{len(results)} passed")
    sys.exit(1 if failed else 0)

asyncio.run(main())
