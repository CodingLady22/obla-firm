# Build plan

Do one step at a time. Create a new branch, commit and create a pull request after each step. Tick the box when its check passes.

- [ ] **1. Setup.** Create the Astro project in this folder without overwriting `AGENTS.md`, `CLAUDE.md`, `docs/`, `content/` or `src/content.config.ts`. Add Tailwind, design tokens, fonts and `src/config/site.ts`.
  *Check: build passes and the tokens show on a blank page.*
- [ ] **2. Content.** Load all collections. The schema already exists.
  *Check: 13 practice areas (10 with detail) and 7 team members load. A broken file fails the build.*
- [ ] **3. Layout.** Header, mobile menu, footer, 404.
  *Check: the menu works by keyboard, and `null` values leave no empty gaps.*
- [ ] **4. Text pages.** About, practice areas, team.
  *Check: every page renders, and no `[` or `]` placeholder text shows on the site.*
- [ ] **5. Home.**
  *Check: looks right at 375px, 768px and 1280px.*
- [ ] **6. Forms.** Contact and appointment.
  *Check: required fields and past dates are blocked. Sending can be tested only on Netlify, in step 9.*
- [ ] **7. News, gallery, map, privacy.**
  *Check: empty news and gallery stay out of the menu.*
- [ ] **8. Quality pass.** SEO, accessibility, speed, broken links.
  *Check: Lighthouse mobile is 90 or higher in all four categories.*
- [ ] **9. Preview.** Turn on form detection in Netlify **before** deploying, or the forms will not work. Set the notification email, then deploy a preview.
  *Check: one test per form arrives by email and shows in the dashboard. Then Maye shares the link with Victor.*
- [ ] **10. Launch.** Only after Maye says yes. Connect the domain, set the firm's notification email, send one test through each form, then delete the test entries.

## Needs a person, so start early

- Domain settings (DNS) access, to point the domain at Netlify. Keep any existing email (MX) records untouched, or the firm's email will stop working.
- Client approval. 25 and 26 December are public holidays in Nigeria, so aim for answers by 24 December.

## Netlify costs

The free plan gives 300 credits a month, and each production deploy uses 15. Traffic uses credits too. When they run out, the site is paused until the next month. So:

- Review on deploy previews, which are free. Group changes into few production deploys.
- Put the site in the firm's own Netlify account, or one just for client sites, so other projects cannot use up its credits.
- Check current prices before launch: https://www.netlify.com/pricing/
