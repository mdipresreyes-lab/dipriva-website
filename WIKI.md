# dipriva-website wiki

## Protocol

Every AI working in this repo follows these steps before any task.

1. Read this whole wiki first.
2. Verify it against `git log` and the open PRs (`gh pr list --repo mdipresreyes-lab/dipriva-website`). Fix every disagreement before you start. The repo wins over the wiki.
3. Update this wiki before ending any session that changed code, config or state.
4. Sign and date-stamp every entry with agent name, machine, date and why. Format: `[2026-12-24, Claude Code on M5] Changed X because Y`. For a recorded fact, the why is its source.
5. Keep this file under 200 lines. Shorten old Session log entries first.
6. Never delete a locked decision or a dead end without Manny's word. Mark it SUPERSEDED, sign the mark, and leave the entry in place.
7. Mark anything you could not verify UNVERIFIED. Never put secrets, tokens, passwords or personal data in this file.

This repo is public. Write only what may be public here.

## What this is

[2026-12-24, Claude Code on M5] Section written from `site/README.md`, `docs/HANDOFF.md`, `docs/LAUNCH-RUNBOOK.md`, `.github/workflows/`, `site/wrangler.jsonc` and the last 30 commits at 740a290, because this wiki is new.

- **Purpose:** the website of Dipriva Consulting Group, https://www.dipriva.com, in English and Spanish, with the blog.
- **The live site:** the Astro project in `site/`. Blog posts are Markdown in `content/blog/` (English) and `content/blog/es/` (Spanish).
- **The old site:** the React app in the root (`client/`, `server/`, `drizzle/`, `shared/`). It is kept only as the rollback copy on GitHub Pages.
- **Runs at:** Cloudflare Workers static assets. Worker `dipriva-site` serves www.dipriva.com through a route, and `dipriva-site-qa` serves qa.dipriva.com behind a login.
- **Deployed by:** "Deploy production site" (`.github/workflows/site-production-deploy.yml`), on every merge to `main` that touches `site/` or `content/blog/`. "Deploy QA site" is started by hand.
- **Depends on:** Cloudflare, the `dipriva-leads` Worker for the lead forms, the `dipriva-chat` Worker for the assistant Lea, and Microsoft Bookings on the schedule page.
- **Depended on by:** the pages listed in section 8 of `docs/HANDOFF.md`, which other systems link to: `/strategy`, `/startup`, `/ai-automation`, `/schedule`, `/privacy`, `/unsubscribe/`, `/downloads/`.
- **Check before committing:** in `site/`, `npm ci && npm run build`. It runs the brand gate, the lead form check and the blog gate. Node 22.12 or newer.
- **Secret names:** `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `TEAMS_SOCIAL_WEBHOOK_URL`.
- **Read next:** `.claude/skills/publish-blog/SKILL.md` before touching a post, `docs/HANDOFF.md` for decisions.

## Direction: what the blog is about, since December 26, 2026

[2026-12-26, Claude in the claude.ai app, cloud workspace] Section written because Manny asked for blog posts to follow the new direction from here on. Source: the brand standards he approved in December 2026 (the `dipriva-brand` skill, and `design/voice.md` in DiprivaOps). If this section and the skill disagree, the skill wins. The social repo's wiki carries the same direction for posts.

- **One post answers one question an owner would ask about a tool they already pay for.** The owner usually has fewer than 50 people and is anywhere in the USA or its territories.
- **Four topics, the same as on social:** Turn this on. Leave this off. Say it in both languages. From the Tools Check.
- **The title is the question or the task, in the owner's words.** "How to check if your booking page answers in Spanish," not "Multilingual engagement strategy."
- **The outline:** the answer in the first two sentences. How to check it yourself. The steps. What to do if the tool can't do it. When you don't need us. One thing to do this week.
- **Every setting, price and figure from outside has a source**, read the same day. A setting comes from the tool's own help page.
- **Spanish the same day,** in "tú," written fresh and not translated line by line.
- **What we stopped writing:** frameworks, governance, "architecture," B2B scale, and news with nothing to do about it. The six posts in `NOT_RECOMMENDED` (`site/src/lib/blog.ts`) are the old kind. Never use one as a model.
- **Ideas to start with** (not assigned, not promised): how to test your booking page in 10 minutes; what to check before you turn on AI replies in your email; how to write an automatic reply in both languages; which alerts to turn off first; how to find duplicates in your customer list; what to ask before you pay for an add-on; how to tell if a reminder really goes out; what to cancel after you read your card statement.

## Locked decisions

- SUPERSEDED [2026-12-26, Claude in the claude.ai app, cloud workspace]: the new site speaks to owner-led businesses and names no company size. Source: the new homepage copy Manny reviewed on 2026-12-25. The original entry: [2026-12-24, Claude Code on M5] 2026-10-13: the audience is companies with 10 to 500 employees, larger ones welcome. Never write "10 to 50". Source: `docs/HANDOFF.md`, D1; `.claude/skills/publish-blog/SKILL.md`.
- [2026-12-24, Claude Code on M5] 2026-10-13: the public contact is support@dipriva.com. Source: `docs/HANDOFF.md`, D4; commit c310cd2.
- [2026-12-24, Claude Code on M5] 2026-10-13: Clarity and Google Ads stay in the privacy policy as "may use". Turning either on also means changing the consent banner. Source: `docs/HANDOFF.md`, D3.
- SUPERSEDED in part [2026-12-26, Claude in the claude.ai app, cloud workspace]: every post still has a Spanish version, now in "tú", like the rest of the site. Older posts keep "usted" until a whole page is changed. The privacy policy and the client intake form stay formal. Source: Manny, 2026-12-25; the voice standards in DiprivaOps `design/voice.md`. The original entry: [2026-12-24, Claude Code on M5] 2026-10-13: every blog post has a Spanish version, in formal "usted". Source: `docs/HANDOFF.md`, D6.
- [2026-12-24, Claude Code on M5] No em dashes and no banned terms. The build fails on both. Source: `site/README.md`.
- [2026-12-24, Claude Code on M5] Every outside figure in a post needs a source page with the exact sentence. Never weaken the gate or add a new slug to its baseline. Source: `.claude/skills/publish-blog/SKILL.md`.
- [2026-12-24, Claude Code on M5] Blog slugs are permanent. Source: `.claude/skills/publish-blog/SKILL.md`.
- [2026-12-24, Claude Code on M5] Lead page addresses and `/schedule/` stay where social posts link to them, and every internal link ends in a slash. Source: `site/README.md`.
- [2026-12-24, Claude Code on M5] Lea always says it is an AI assistant. Source: `site/README.md`.
- [2026-12-24, Claude Code on M5] 2026-10-21: the wording for social post review is automated checks, staff review, and hold or veto before publishing. Source: commits 62fe9d0 and 76a4da0.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The offer is the free Tools Check, then a 90-Day Plan, a Private Build Session, or Setup and Monthly Care, plus the Owner Workshop. Prices never appear on the site or in its data. Past work is told in words: the four old client figures are off every page. Source: the "Dipriva Site Copy" document Manny reviewed in December 2026.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The founder page is part of `/about/` and the three service pages are one `/services/` page. Old addresses redirect for good; `MOVED` in `site/src/lib/internalLinks.mjs` is the one list. Source: the same document.
- [2026-12-24, Claude Code on M5] Blog work goes on a `claude/blog-<slug>` branch with one pull request. Never push to `main`. Source: `.claude/skills/publish-blog/SKILL.md`.

## Current state

- [2026-12-24, Claude Code on M5] Live since 2026-10-13. A merge to `main` that touches the site or blog has deployed itself since 2026-11-01. The latest deploy succeeded on 2026-12-24. Source: `docs/HANDOFF.md`, commit 6006c4f, the workflow runs.
- [2026-12-24, Claude Code on M5] 16 posts in English and 16 in Spanish. The newest is the insurer AI checklist, merged 2026-12-24.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The new site is live since 2026-12-26, 9:37 a.m. Detroit time, through pull request 44, which also closed 36 and 43. The deploy and its live smoke test passed. 37 (one diagram per post) is still open and touches posts that 44 edited, so expect a small conflict there. Source: the run of "Deploy production site" on f4a0b5f.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Launch order, kept for the next change that spans repos: the `dipriva-leads` and `dipriva-chat` Workers first (Manny deployed both from his M5 at 9:34 a.m.), then this site. The Owner Workshop form needs the `/workshop` route on `dipriva-leads`; without it the form shows the email address instead. The chat greeting in `site/src/lib/copy.ts` must match the `dipriva-chat` Worker word for word.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Lea's own links can be tapped, through `site/src/scripts/chat-links.ts`: pages on dipriva.com, the two calendars and the support address. Any other address stays plain text on purpose, because the reply comes from a model. Before this, every address printed as plain text and the calendar address ran off the bubble. Source: a live test of the chat on 2026-12-26.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The twelve files in `site/public/downloads` were rebuilt in dipriva-social (`npm run downloads`): they point to the Tools Check, and the Spanish ones say "tú" and match the previews on the Spanish pages word for word. Rebuild there and copy here; never edit them here. Rebuilt a second time the same day for screen readers: the PDFs had the title "Remotion Bundle", the Spanish ones said they were English, and none had headings or tables. A test in dipriva-social now holds that.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Accessibility: all 70 pages pass the automatic WCAG 2.2 A and AA test, plus keyboard, 400% zoom, 320 px, contrast and motion checks. `npm run check:a11y` runs inside the required `build` check, so a page or post with a problem cannot merge. Three things look odd and are on purpose: the hero lines rest after 4.2 seconds (WCAG 2.2.2), the header and the Book bar stop floating on very short screens, and the privacy box comes right after the skip link. Not tested: someone who uses a screen reader every day, and the Microsoft calendar and form. Source: the tests of 2026-12-26.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] `/accessibility/` and `/es/accesibilidad/` say what was tested and when. Change the date only after a full new test, and never write "compliant". The page offers captions, an interpreter, large print or a step-free room on request, so a workshop needs a step-free room.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Privacy policy: Manny approved the Tools Check and workshop edits, and a third change the same day. The policy no longer says staff reviews each social post. It says staff can hold or veto it before it is published, because scheduled posts go out on automatic checks. Source: his messages of 2026-12-26 and the note at the top of `site/src/lib/legal.ts`.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The workshop form works from a phone: Manny signed up at 11:54 a.m. and the row is in the database. Waiting for Manny: a read of the Spanish by someone bilingual, and what to do with six older posts (`NOT_RECOMMENDED` in `site/src/lib/blog.ts`). They stay live and unlisted from the "read next" cards until the Search Console numbers are in.
- [2026-12-25, Claude Code on M5] Branch `claude/agents-txt` adds `/agents.txt` and `/.well-known/agents.txt`, generated by `site/src/pages/agents.txt.ts`, and redirects `/agent.txt`. It lists only pages and feeds that work with a plain GET, never the lead forms. The format is an Internet-Draft that expired 2026-12-14, and no AI provider is known to read it. Source: https://datatracker.ietf.org/doc/draft-car-agents-txt-wellknown/, read 2026-12-25.
- [2026-12-24, Claude Code on M5] The 30-day column of the search baseline table in `docs/HANDOFF.md` is still empty. The 90-day check is due 2027-01-11. SUPERSEDED [2026-12-26, Claude in the claude.ai app, cloud workspace]: the new site restarted the clock. See the next entry.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Search checks after the relaunch: January 2, January 25, February 24 and March 26, 2027. Bing received all 10 main pages at the launch, and Google has a "New site live" note on its chart. The starting numbers are in Manny's readiness document. Source: the two console reports he pasted, and `docs/HANDOFF.md`, Relaunch of 2026-12-26.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Listings outside the site still show an older street address, and AI tools repeat what listings say. Manny changed Dun & Bradstreet on 2026-12-26, and D&B takes time to show it, so look again on January 2, 2027. He writes to the Hispanic chamber after the holidays. Every listing uses the address in `ADDRESS` in `site/src/lib/site.ts`, word for word. Source: his messages of 2026-12-26 and a web search the same day.
- [2026-12-24, Claude Code on M5] Secret scanning and push protection are on since 2026-12-24.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] `/llms.txt` and `/agents.txt` describe the new pages, and `site/scripts/check-agent-files.mjs` fails the build when an address in them has no page. All of those pages are in this branch.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] The Dipriva Studio card moved from the homepage to the end of the Services page, for current clients, with a footer link on every page. It stays on the site because TikTok's app review was open on this date. The Studio section and its link stay in the privacy policy.

## Dead ends

- [2026-12-24, Claude Code on M5] Make.com for publishing posts: stopped on 2026-09-04, and its scenarios were deleted. Source: `.claude/skills/publish-blog/SKILL.md`; `docs/HANDOFF.md`, M4.
- [2026-12-24, Claude Code on M5] The React site: replaced by the Astro site because crawlers got an empty page shell and stale copies. Source: `docs/HANDOFF.md`, section 7.
- [2026-12-24, Claude Code on M5] Ranking for the bare word "dipriva": search engines rewrite it to a drug name. Success is measured on "dipriva consulting" and "dipriva consulting group". Source: `docs/HANDOFF.md`, Search Console and Bing check.
- [2026-12-24, Claude Code on M5] The post "Architect the Micro-Multinational": deleted because it was written for solo founders. Its address redirects. Source: `docs/HANDOFF.md`, D2.

## Gotchas

- [2026-12-24, Claude Code on M5] To roll back the site, delete the route `www.dipriva.com/*` from the Worker `dipriva-site`. The old GitHub Pages site answers again within seconds, without anything published since the launch. Source: `.github/workflows/site-production-deploy.yml`.
- [2026-12-24, Claude Code on M5] `main` is protected. Every change needs a pull request and a green `build` check, with no review required. Source: the repository ruleset, read 2026-12-24.
- FIXED [2026-12-26, Claude in the claude.ai app, cloud workspace]: `site/README.md` and the publishing skill now say that `main` deploys.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] When `dipriva-social` is cloned next to this repo with a changed `config/lead-form.json`, `npm run build` stops at the lead form check until both copies match. GitHub has no such neighbor, so the check there compares only the two copies in this repo.
- [2026-12-24, Claude Code on M5] `DEPLOYMENT.md`, `VERCEL_DOMAIN_CONFIG.md`, `REBRANDING_TODO.md` and `todo.md` describe the old React site.
- [2026-12-24, Claude Code on M5] `site/config/brand-rules.json` is a copy of the social repo's file. Keep both in sync. The build prints a note when they differ. Source: `site/scripts/check-copy.mjs`.
- [2026-12-24, Claude Code on M5] A new English post is also shared on LinkedIn by the social repo's publisher, so merging a post publishes in two places.
- [2026-12-24, Claude Code on M5] If a page blocks automated reading, do not work around it. Cite a readable page that quotes it and tell Manuel. Source: `.claude/skills/publish-blog/SKILL.md`.

## Session log

- [2026-12-26, Claude in the claude.ai app, cloud workspace] Added the Direction section and the same rules in the publishing skill, because Manny asked for blogs to follow the new direction. Checked this wiki against `git log` and the open PRs first. No page changed.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Tested the whole site for people with disabilities and fixed what failed (hero motion and contrast, form messages, keyboard focus under the Book bar, zoom, chat, downloads), added the accessibility page and the automatic test, because Manny asked if the site is ready for them. Checked this wiki against `git log` and the open PRs first. Published the same day with his yes, through pull request 48, which also carries the old booking link fix of 47.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Pointed the old booking link `/calendar` to the booking page and recorded the relaunch checks, because the search console reports came in and that link was a dead end. Checked 87 older addresses: the only others with nothing behind them are `/approach` and `/inquire`, on purpose.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Made the links in Lea's replies tappable, because the live test after the launch showed the calendar address cut off. Checked at phone width in both languages, light and dark.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Launched the new site after both Workers were live, kept Dipriva Studio on it, and corrected the privacy sentence about social posts, because Manny approved the launch and that change. Checked this wiki against `git log` and the open PRs.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Built the new site (Tools Check, Solutions, Services, Workshop, free worksheets, About, one-path booking, West Michigan) in English and Spanish, and took the old offer out of all 32 posts, because Manny said to build the copy he approved. Checked this wiki against `git log` and the open pull requests first. Nothing was deployed.
- [2026-12-26, Claude in the claude.ai app, cloud workspace] Rewrote `llms.txt` and `agents.txt` for the new site, added `site/scripts/check-agent-files.mjs` and four page addresses in `site/src/lib/site.ts`, because Manny asked for both files to match the new copy. Checked this wiki against `git log` and the open pull requests first: no disagreement found. Nothing was deployed.
- [2026-12-25, Claude Code on M5] Added agents.txt, its headers, its redirect and its smoke checks, because Manuel asked for it. Checked this wiki against `git log` and the open PRs first: no disagreement found.
- [2026-12-24, Claude Code on M5] Created this wiki, `CLAUDE.md` and `AGENTS.md` from a fresh read of the repo, because every AI working here needs the same context. No page changed and nothing was deployed.
