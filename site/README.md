# dipriva.com (Astro)

The live site, https://www.dipriva.com, as a static Astro project. A merge to `main` that touches
`site/` or `content/blog/` deploys it. The React app in the repo root is only the rollback copy.

## Run it

```bash
cd site
npm install
npm run build          # QA build: noindex, closed robots.txt, review banner
npm run preview        # serves dist/ at http://localhost:4321
PUBLIC_DEPLOY_ENV=production npm run build   # indexable production build
npm run check:copy     # brand gate: em dashes and banned terms in built pages
npm run check:agent-files  # every address in llms.txt and agents.txt has a page (also part of the build)
npm run check:a11y     # accessibility, WCAG 2.2 A and AA, every page in Chrome (runs in the required `build` check)
```

Node 22.12 or newer.

## What is in it

| Area | Where |
|---|---|
| Homepage, header, footer, chat and blog words, English and Spanish (tú) | `src/lib/copy.ts` |
| The offer in the approved words: button, five answers, three ways, reply promise | `src/lib/offer.ts` |
| One words file per page: Tools Check, Solutions and Services, Workshop, About, West Michigan | `src/lib/toolsCheck.ts`, `help.ts`, `workshop.ts`, `about.ts`, `westMichigan.ts` |
| Free worksheets: pages, downloads and the lead Worker's addresses | `src/lib/magnets.ts` |
| Addresses, organization, founder, service and page JSON-LD, link helpers | `src/lib/site.ts` |
| Pages that moved: one list for redirects, links in posts and the blog gate | `src/lib/internalLinks.mjs` |
| Palette tokens, light and dark themes, form and motion styles | `src/styles/global.css` |
| Homepage sections | `src/components/home/` |
| Blocks every inside page shares (hero, buttons, questions, closing) | `src/components/parts/` |
| Hero flow field (canvas, starts after load, pauses offscreen) | `src/scripts/flowfield.ts` |
| Theme toggle, reveal, language switch, Lea | `src/scripts/core.ts` |
| Download form and Owner Workshop form, both sent to the `dipriva-leads` Worker | `src/scripts/lead-form.ts`, `workshop-form.ts` |
| Blog loader for `../content/blog/*.md` (lenient frontmatter, published gate) | `src/content.config.ts` |
| Blog index and post template (TOC, BlogPosting and breadcrumb schema) | `src/pages/blog/` |
| robots.txt per environment | `src/pages/robots.txt.ts` |
| Site map for AI assistants (llms.txt) | `src/pages/llms.txt.ts` |
| What AI agents can do here (agents.txt, also at `/.well-known/`) | `src/pages/agents.txt.ts` |

## Rules this build keeps

- One URL form: every canonical, sitemap entry, hreflang and internal link ends in a slash.
- Blog posts are Markdown files in `content/blog/` on `main`, written in Claude Code sessions (Make.com stopped on 2026-09-04). The loader reads them as is. See `docs/HANDOFF.md` for the publishing plan.
- Lead magnet URLs (`/startup/`, `/strategy/`, `/ai-automation/`) and `/schedule/` stay where
  social posts link to them.
- No em dashes and no banned terms (`dipriva-social/config/brand-rules.json`).
- No prices, no promised results, no client figures and no company size anywhere, structured data included.
- One main button on every page: Book a free Tools Check, to `/schedule/` or `/es/agendar/`.
- When one language changes, the other changes in the same pull request.
- Lea always says it is an AI assistant.
- `llms.txt` and `agents.txt` say what the pages say. Change them in the same pull request as the page.
