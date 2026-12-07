# AI for Volunteer Youth-Sports Coaches

A warm, plain-English manual for the parent or relative who volunteered to coach and now has to plan a practice, email fourteen families, and learn the league rules late at night.

This is not a coaching certification course and it is not medical advice. It is a practical starter kit for using AI as a brainstorming and drafting assistant while keeping the league handbook, the referee, and medical professionals as the real authorities.

Created by **Asdale Dynamics, LLC**.

## What is inside

- **Four core guides** covering AI-assisted drill planning, parent messages and roster privacy, injury-aware language, and verifying league rules against official handbooks.
- **Printable practice cards** for soccer, basketball, baseball, and a blank format.
- **Ten parent-email templates** for welcome notes, weather changes, volunteer asks, injury check-ins, and more.
- **A one-page no-overclaim safety checklist** for before practice, during practice, and after an incident.
- **A static HTML site** built from the Markdown guides, with print-friendly pages.

## Usage

You need Node.js 20 or newer for the build and tests, and Python 3 only if you want to serve the site locally. Everything runs offline. There are no API keys, accounts, or network calls.

```bash
# 1. Run the automated checks
npm test

# 2. Build the static site into site/
npm run build

# 3. Serve the site locally, then open http://localhost:8000
python3 -m http.server 8000 --directory site
```

You can also read the Markdown directly, starting with [docs/index.md](docs/index.md).

To print the practice cards, build the site and open `http://localhost:8000/templates/practice-cards.html`, then use your browser's print command. The page hides navigation and footer when printed.

## Start here

- [Start here: AI for Volunteer Youth-Sports Coaches](docs/index.md)
- [AI-assisted drill planning](docs/01-ai-drill-planning.md)
- [Roster and parent messages](docs/02-parent-messages-and-roster.md)
- [Injury-aware language](docs/03-injury-aware-language.md)
- [Verifying league rules with official handbooks](docs/04-verifying-league-rules.md)
- [How to use the no-overclaim safety checklist](docs/05-safety-checklist.md)
- [Printable practice cards guide](docs/06-printable-practice-cards.md)

## Printable tools

- [Printable practice cards](templates/practice-cards.md)
- [Parent-email templates](templates/parent-emails.md)
- [No-overclaim safety checklist](templates/safety-checklist.md)

## Who this is for

Volunteer youth-sports coaches in rec soccer, basketball, baseball, flag football, and similar sports. You may be a parent, an aunt, a former player, or someone who simply said yes. You do not need to be technical or a coaching expert. You need a phone or laptop, a browser, and about twenty minutes.

## Safety and scope

This project is educational. It does not provide medical advice, diagnosis, treatment, legal advice, or a substitute for league training. Injury-related content teaches calm, factual communication and handoff to medical professionals. Rule-related content teaches a verification workflow; the official league handbook and league officials are the authority.

Never paste a child's name, medical details, contact information, or a private roster into an AI tool. The guides explain safer alternatives.

## Project layout

```text
docs/         Markdown guides (the manual)
templates/    Printable cards, parent emails, safety checklist
site/         Generated static HTML site (built by tools/build-site.mjs)
tools/        Offline static-site builder
tests/        Offline Node.js tests for links, content, and required files
```

## Verification

`npm test` runs offline checks for:

- Required files and the exact MIT copyright line.
- Working local links in every Markdown file and generated HTML page.
- Word counts for the four core guides.
- Absence of unfinished markers or filler text.
- Generated site pages for every guide and template.

The test suite uses only Node.js built-in modules.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.
