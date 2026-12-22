# Obla & Co. website

Marketing website for Obla & Co., a law firm in Abuja, Nigeria, founded in 1985.
The client wants it finished **before 27 December 2026**, so aim to be live by 26 December.

## Read first

| File | Use it for |
|---|---|
| `docs/BRIEF.md` | What the client asked for, and known facts |
| `docs/PAGES.md` | Routes, page contents, forms |
| `docs/DESIGN.md` | Colours, type, layout rules |
| `docs/PLAN.md` | Build order. Work through it one step at a time |
| `docs/OPEN-ITEMS.md` | Missing or unconfirmed information, with the default to use |
| `content/` | The site text, taken from the client's document |

If files disagree: `OPEN-ITEMS.md` wins on facts, `PAGES.md` wins on scope.

## Rules that matter most

1. **Never invent facts.** No made-up phone numbers, emails, statistics, awards, testimonials, client names, cases, news posts or legal claims. If something is missing, use the default in `OPEN-ITEMS.md`.
2. **Do not rewrite `content/`.** It is the client's approved wording. Render it as it is. If you spot a problem, add it to `OPEN-ITEMS.md` and tell Maye.
3. **No claims about success or rank.** Do not add phrases such as "leading", "best", "top-rated", "proven track record" or "we win". Nigerian lawyers' advertising is restricted (see `BRIEF.md`).
4. **Business details live in one file:** `src/config/site.ts`. Unknown values are `null`, and the UI hides anything that is `null`. Never show placeholder text to visitors.
5. **Stay in scope.** No CMS, database, login, WhatsApp button, FAQ, portfolio page, chatbot or analytics unless Maye asks. The firm may later want to publish news itself. If so, a small CMS can be added on top of the same Markdown files.
6. **Ask before** adding a dependency not listed below, changing a route, or deploying to production.

## Stack

Chosen because it is simple to set up and look after: a static site, with no server code, database or API keys.

- **Astro 7** (static output) with TypeScript in strict mode
- **Tailwind CSS v4** through `@tailwindcss/vite`
- **Astro content collections** for everything in `content/`. The schema is already written and tested in `src/content.config.ts`
- **Netlify** for hosting, with **Netlify Forms** for both forms
- `@astrojs/sitemap`, `@astrojs/check`, and `@fontsource` packages for fonts

Do not add React, Next.js or an email library. The small bits of interactivity need only plain JavaScript.

Tested together on 22 Dec 2026: astro 7.5.3, tailwindcss 4.3.5, `typescript@6`. Do not use TypeScript 7 yet, because `@astrojs/check` does not support it. Astro needs Node 22.23.4 or newer. Your training data may be older than these versions, so check https://docs.astro.build before using an API you are unsure of.

## Code conventions

- Everything is an `.astro` component. Use small `<script>` blocks only for the mobile menu, gallery lightbox, map loader and form date limits.
- Load content with `getCollection()`. The entry `id` is already the page slug.
- A bad content file must fail the build. Do not loosen the schema to get past an error.
- Forms are plain HTML that posts to Netlify. They must work with JavaScript turned off.

## Folder layout

```
content/               about.md, practice-areas/, team/, news/, gallery/
public/images/         logo, team/, gallery/
src/pages/             routes
src/components/        shared UI
src/layouts/           page shell
src/config/site.ts     business details
src/content.config.ts  content schema
```

## Before saying a step is done

Run `npx astro check` and `npm run build`. Then open the page at 375px and 1280px wide. Report what you checked and what you could not check.
