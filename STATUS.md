# STATUS

## What was built

A local-first, beginner manual and static site for volunteer youth-sports coaches. It covers AI-assisted drill planning, roster and parent messages, injury-aware language, and verifying league rules against official handbooks.

Contents:

- `docs/` — seven Markdown guides, including four core guides over 3,000 words each.
- `templates/` — ten parent-email templates, four printable practice cards, and a one-page no-overclaim safety checklist.
- `site/` — generated static HTML site with print-friendly styles.
- `tools/build-site.mjs` — offline Markdown-to-HTML builder with no dependencies.
- `tests/site.test.mjs` — offline Node.js checks for links, word counts, required files, and content completeness.
- `README.md`, `LICENSE` (MIT, Asdale Dynamics, LLC), `package.json`, and this status file.

## How to run it

```bash
npm test
npm run build
python3 -m http.server 8000 --directory site
```

Then open `http://localhost:8000`. You can also read `docs/index.md` directly.

## Verification results

- `npm test` — 10 tests passed, 0 failed, offline.
- `npm run build` — completed and generated every guide and template page.
- Local HTTP check — `/`, `/docs/index.html`, `/docs/01-ai-drill-planning.html`, `/templates/practice-cards.html`, `/templates/safety-checklist.html`, `/LICENSE`, and `/style.css` all returned HTTP 200.
- Local link checks pass for both Markdown source and generated HTML.
- Core guide word counts: 3,228; 3,094; 3,060; 3,133.
- No unfinished markers or filler text detected by the test suite.
- No `.github/workflows` files, no secrets, no API keys, and no personal data.

## Known gaps

- The manual is educational. It is not medical, legal, or coaching-certification advice, and it does not replace league training or official handbooks.
- It does not include a real league handbook, because rules vary by league, age group, season, and tournament. Coaches must use their own official source.
- The parent-email and practice-card templates contain intentional fill-in fields for local details. They are complete examples, not finished messages for a specific team.
- The site is generated from Markdown. After editing `docs/` or `templates/`, run `npm run build` again to refresh `site/`.
- Printing uses the browser's print dialog; there is no separate PDF export.
- No remote repository was created and nothing was published.
