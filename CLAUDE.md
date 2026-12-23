@AGENTS.md

# Memory: project state

Last updated: 2026-12-24

## Workflow agreed with Maye

- One `docs/PLAN.md` step at a time. Each step gets its own branch, named after the step only, with no "step" or number: `setup`, `content`, `layout`, `text-pages`, `home`, `forms`, and so on.
- Commit on the branch. Push and open a PR only after Maye has checked the site by hand. Use `.github/pull_request_template.md`.
- Tick the step's box in `docs/PLAN.md` when its check passes.
- The firm is not familiar with GitHub and will maintain the content themselves. So put clear plain-language "CLIENT: edit here" comments in every file they will edit (`src/config/site.ts`, `content/`, `gallery.json`). Add a plain-language `content/README.md` in the `content` step (how to add a team member, practice area, news post or gallery item).
- No CMS unless Maye asks. A CMS suggestion (Decap CMS) is written in `docs/OPEN-ITEMS.md` for Victor.

## Done

- PR template: `.github/pull_request_template.md`.
- Step 1 Setup, merged (PR #1): Astro 7.5.3, Tailwind 4.3.5 (tokens in `src/styles/global.css`), TypeScript 6, sitemap, `@astrojs/check`, Source Serif 4 and Source Sans 3 via `@fontsource`, `astro.config.mjs`, `src/config/site.ts`.
- Step 2 Content, branch `content`, confirmed by Maye: all four collections load (13 practice areas, 10 with detail; 7 team members; 0 news). `src/lib/content.ts` has the helpers (`getAbout`, `getPracticeAreas`, `getPracticeAreasWithDetail`, `getTeam`, `getManagingPartner`, `getNews`); pages should use them. Team `photo` fields set. "CLIENT" comments added to the frontmatter of every team and practice-area file. `content/README.md` is the plain-language guide for the firm. A broken file fails the build (tested).
- The temporary `src/pages/index.astro` (swatches and content counts) is replaced in the `home` step.

## Decisions

- `astro.config.mjs` reads `url` from `site.ts`, else Netlify's `URL`, else localhost. `trailingSlash: "always"`. The sitemap excludes `/thank-you/` and `/request-received/`.
- Where `content/` frontmatter and `docs/PAGES.md` disagree on team roles and postnominals (e.g. "Associate" vs "Associate Counsel", missing ESQ/AICMC, Egwuagu's KSC), render `content/` and add the differences to `docs/OPEN-ITEMS.md`. Maye will confirm and fix later.
- Team photos are in `public/images/team/<slug>.jpg`. Maye approved setting each team file's `photo` to `"/images/team/<slug>.jpg"` (the only frontmatter line to touch) in the `content` step.
- The glob loader uses the frontmatter `slug` as the entry id (verified). Do not loosen the schema.
- Do not put `.md` files other than posts inside `content/news/`, `content/team/` or `content/practice-areas/`, because they would be loaded as entries. Guides go in `content/README.md`.

## Gotchas

- Astro 7 needs Node 22.23.4 or newer. The machine now has Node 26.15.1. Set the Node version in `netlify.toml` in the preview step.
- `npm audit` flags `svgo` and its dependencies via Astro. The suggested fix would downgrade Astro to 5, so it was left alone. It is build-time only.
- Headless Chrome will not go narrower than about 500px, so check 375px in a real browser (`npm run dev`).
- The build warns "No files found" for `content/news`. That is expected until there is a post.
- `MESSAGE-FOR-VICTOR.md` was deleted by Maye. It was not part of this project.

## Git notes

- After a PR is merged, run `git pull` on `main` before branching. A local commit on `main` caused a merge conflict in `.gitignore` after PR #1.
- Commit trailer: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Next

Step 3, Layout, on a new branch `layout`: header, mobile menu (keyboard accessible), footer, 404. Hide News and Gallery menu links while empty. `null` values in `site.ts` must leave no gaps. Add "CLIENT" comments where the firm edits anything new.

## Open questions

See `docs/OPEN-ITEMS.md`. Still waiting on the firm's domain, the form-notification email, privacy notice approval, and the name/role/postnominal confirmations (team files differ from `docs/PAGES.md`).
