# Open items

When an answer arrives, update `src/config/site.ts` or `content/`, then delete the row.

## Blocks launch

| Item | Until we have it |
|---|---|
| Domain settings access. The domain exists; Maye to add the name | Use the Netlify preview URL |
| Email that receives form messages | Send to a test inbox chosen by Maye. Do not launch |
| Privacy notice approval | Draft it from what the site really does. Mark it as a draft in the preview |

## Missing, but we can launch without it

| Item | Default |
|---|---|
| Phone, public email | `null`, hidden |
| Social links ("to be provided") | `null`, hidden |
| Logo | Firm name set in the heading font |
| Team photos. They exist; Maye to add them to `public/images/team/`, named by slug, such as `mary-agaba.jpg` | Initials |
| Design inspiration links (form says "Yes" but lists none) | Follow `DESIGN.md` |
| News posts, gallery images | Hide from the menu |
| Detail text for Banking, Criminal Law, Receivership | Summary only |
| Will the firm publish news itself? Maye is asking | Posts are Markdown files added by us |
| Is an appointment request form enough? Maye is asking | Build the request form |
| Office hours for appointments | Monday to Friday, morning or afternoon |

## Suggestion for Victor

| Item | Suggestion |
|---|---|
| **How will the firm update the site?** They are not familiar with GitHub, and editing Markdown and JSON files is hard for non-technical staff | Offer a small CMS (content management system), such as Decap CMS. It is a page at `/admin` where the firm signs in, edits team, practice areas, news and gallery through simple forms, and presses Publish. Behind the scenes it saves to the same Markdown files and Netlify rebuilds the site, so there is still no database or server. It needs Maye's approval first (it is out of scope in `AGENTS.md`), a new dependency or script, and a login set up through Netlify. Until then the default is: we update the files, with a plain-language `content/README.md` for guidance. |

## Client to confirm

| Item | What the site does now |
|---|---|
| Address spelling, read from handwriting | Uses the version in `BRIEF.md` |
| **Team names, roles and postnominals differ between `PAGES.md` and the content files.** Roles: `PAGES.md` says "Associate Counsel" for Elaigwu, Attah and Adama, and "NYSC Associate" for Mary Agaba; `content/` says "Associate". Postnominals: `PAGES.md` has ESQ for Joseph Obla, Elaigwu, Adama and Agaba, "ESQ, AICMC" for Attah, and no KSC for Egwuagu; `content/` has none of these except Egwuagu's "FCIArb, KSC". Name order also differs (e.g. "Attah Gideon Agbese" vs "Gideon Agbese Attah") | Site shows `content/` as it is. Maye will confirm and update the frontmatter |
| **Joseph Obla's profile** still had template brackets, such as "[corporations, governments, individuals, etc.]" | Uses a tidied version with no new facts. The original is in `docs/source/` |
| **"Proven Track Record"** bullet under Fundamental Rights: "We have successfully secured favorable outcomes in fundamental rights enforcement claims across various forums, including national courts and tribunals." It may break the rule on success claims | Removed |
| Named cases and companies (Halliburton, Siemens, Shell, Julius Berger and others) in the Obla and Egwuagu profiles | Published as supplied |
| Recovered sums differ: "in excess of US$200 million" (Obla) and "exceeding US$250 million" (Egwuagu). They may describe different matters | Published as supplied |
| Anti-Money Laundering page says the team includes forensic accountants and investigators. None are listed on the team | Published as supplied |
| Same page: "(EFCC) Financial Action Task Force (FATF)" seems to be missing a comma or "and" | Published as supplied |
| Gideon Attah: Law School is dated 2024 in one place and 2025 in another | Published as supplied |
| Helen Adama's profile lists primary and secondary school | Published as supplied. We suggest removing them |

## Changes already made to the client's text

- Removed two repeated paragraphs from Litigation. The fuller version stays.
- The practice area list became the `summary` on each area.
- The Oil & Gas page keeps both versions the client sent, one after the other.
- Everything else is word for word, apart from the two bold items above.
