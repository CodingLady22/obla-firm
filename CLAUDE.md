@AGENTS.md

# Memory: project state

Last updated: 2026-12-24 (after the home step)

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
- Step 3 Layout, branch `layout`, confirmed by Maye: `src/layouts/Layout.astro` (head tags, skip link, `noindex` prop), `src/components/Header.astro` (mobile menu with button, Escape closes and returns focus; menu stays open without JS), `src/components/Footer.astro`, `src/pages/404.astro`. News and Gallery links show only when there is a post or a gallery item. `getGallery()` in `src/lib/content.ts` validates `gallery.json` with zod, so a bad file fails the build.
- Footer layout (Maye's request): two sections, stacked on phones, side by side from 768px, firm details at the left edge and links at the right edge on desktop. Page links fill down in stacks of 3 (`grid-flow-col grid-rows-3`). Social links sit next to the Pages links once added.
- Step 4 Text pages, branch `text-pages`, confirmed by Maye, merged (PR #4): `/about`, `/practice-areas`, `/practice-areas/[slug]` (10 detail areas), `/team`, `/team/[slug]`. New files: `src/lib/markdown.ts` (`renderSections` splits a team profile at each `##` using Astro's experimental `AstroContainer`, with no new dependency; a `<!--start-->` marker handles profiles that begin with `##`, such as Joseph Obla), `src/components/PageHeading.astro` (navy title band), `src/components/TeamCard.astro` (4:5 photo or initials on navy), and a `.prose-content` style in `global.css` for text from `content/`. Checked: `astro check` 0 errors, build passes (22 pages), no `[`/`]` text on the pages, `<details>` counts match the `##` counts, one open per profile. Seen at 1280px and 500px only.
- Step 5 Home, branch `home`, confirmed by Maye, PR opened: `src/pages/index.astro` replaces the temporary swatch page. Sections: hero (name, tagline, two buttons; Maye asked to drop the repeated about sentence, so `docs/PAGES.md` was updated to match), "About the firm" with "Established 1985" and the first paragraph of `about.md`, all 13 practice-area titles (10 linked), Managing Partner (name, role, photo, first paragraph, profile link), latest 3 news (hidden when empty; tested with a temporary post, then deleted), contact strip (address; phone and email only when set in `site.ts`). Checked: `astro check` 0 errors, build passes, no `[`/`]` text. Seen at 1280px and 500px only; 375px and 768px need a real browser. The hero was not re-screenshotted after the sentence was removed.

## Decisions

- `astro.config.mjs` reads `url` from `site.ts`, else Netlify's `URL`, else localhost. `trailingSlash: "always"`. The sitemap excludes `/thank-you/` and `/request-received/`.
- Where `content/` frontmatter and `docs/PAGES.md` disagree on team roles and postnominals (e.g. "Associate" vs "Associate Counsel", missing ESQ/AICMC, Egwuagu's KSC), render `content/` and add the differences to `docs/OPEN-ITEMS.md`. Maye will confirm and fix later.
- Team photos are in `public/images/team/<slug>.jpg`. Maye approved setting each team file's `photo` to `"/images/team/<slug>.jpg"` (the only frontmatter line to touch) in the `content` step.
- The glob loader uses the frontmatter `slug` as the entry id (verified). Do not loosen the schema.
- Do not put `.md` files other than posts inside `content/news/`, `content/team/` or `content/practice-areas/`, because they would be loaded as entries. Guides go in `content/README.md`.

## Gotchas

- Astro 7 needs Node 22.23.4 or newer. The machine now has Node 26.15.1. Set the Node version in `netlify.toml` in the preview step.
- `npm audit` flags `svgo` and its dependencies via Astro. The suggested fix would downgrade Astro to 5, so it was left alone. It is build-time only.
- Headless Chrome will not go narrower than about 500px, so check 375px in a real browser (`npm run dev`). Real interaction tests can be driven with Chrome's DevTools protocol (`--remote-debugging-port`) from a Node script in the scratchpad, with no new dependency. Synthetic Enter keypresses do not click buttons there; click or test by hand.
- The build warns "No files found" for `content/news`. That is expected until there is a post.
- `MESSAGE-FOR-VICTOR.md` was deleted by Maye. It was not part of this project.

## Git notes

- After a PR is merged, run `git pull` on `main` before branching. A local commit on `main` caused a merge conflict in `.gitignore` after PR #1.
- Commit trailer: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Next

After the `home` PR is merged: `git pull` on `main`, then Step 6, Forms, on a new branch `forms`. Contact (`/contact`) and appointment (`/book`) forms, plus `/thank-you` and `/request-received` (both `noindex`, already excluded from the sitemap). Plain HTML posting to Netlify Forms (`data-netlify="true"`, a different `name` per form, `netlify-honeypot`), working without JavaScript. The email field is named `email`. Required fields and a past-date block via HTML validation plus a small script for the date limits (Africa/Lagos, warn about weekends). Fields and wording are in `docs/PAGES.md` (never say "booked" or "confirmed"; the confidentiality notice is our draft and needs client approval). Check: required fields and past dates are blocked. Sending can only be tested on Netlify, in step 9. The `/contact` page also needs the map, which belongs to step 7, so build the details and form first. The home page and header already link to `/book/` and `/contact/`, which 404 until this step is done.

## Open questions

See `docs/OPEN-ITEMS.md`. Still waiting on the firm's domain, the form-notification email, privacy notice approval, and the name/role/postnominal confirmations (team files differ from `docs/PAGES.md`).
