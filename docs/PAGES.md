# Pages and features

Header menu: About, Practice Areas, Team, News, Gallery, Contact, and a "Book an appointment" button.
Footer: logo, address, contact details, social links, main links, privacy link, copyright line.

| Route | Content |
|---|---|
| `/` | See below |
| `/about` | `content/about.md` |
| `/practice-areas` | All 13 areas, in `order` |
| `/practice-areas/[slug]` | Only the 10 areas with `hasDetail: true` |
| `/team` | All 7 people, in `order` |
| `/team/[slug]` | Full profile |
| `/news`, `/news/[slug]` | Markdown posts from `content/news/` |
| `/gallery` | Items from `content/gallery/gallery.json` |
| `/contact` | Details, form, map |
| `/book` | Appointment request form |
| `/privacy` | Privacy notice, needs client approval |
| `/thank-you`, `/request-received` | Messages after each form |
| 404 | Short message and a link home |

## Home, in this order

1. Hero: firm name, tagline, first sentence of `about.md`, buttons "Book an appointment" and "Practice areas".
2. Short introduction from `about.md`, with "Established 1985".
3. Practice areas: titles of all 13. Do not pick favourites, because the client did not name any.
4. Managing Partner: name, role, photo, first paragraph, link to profile.
5. Latest 3 news posts. Hide the section if there are none.
6. Contact strip: address and link to contact page.

## Practice areas

The three areas with `hasDetail: false` (Banking, Criminal Law, Receivership) show title and summary on the index page. They have no link and no page of their own. Do not write text to fill them.

## Team

- Card: photo, name, postnominals, role. No photo means initials on a navy background, never a stock photo.
- The team photos are found in public/images. Each ima is named after each of the staff with their details below
    - Chief Godwin Obla, SAN FCIArb | Managing Partner
    - Joseph Elagbaje Obla, ESQ | Junior Partner
    - Egwuagu Emmanuel Chukwunonso, FCIArb | Associate/Head of Chambers
    - Godwin Odumu Elaigwu, ESQ | Associate Counsel
    - Attah Gideon Agbese, ESQ, AICMC | Associate Counsel
    - Helen Ojima Adama, ESQ | Associate Counsel
    - Mary Agaba, ESQ | NYSC Associate
- Profile: opening paragraphs are always visible. Each `##` section after them is a native `<details>` block, with the first one open. Some profiles run to 1,400 words, so this keeps them readable without cutting text.

## News

Frontmatter: `title`, `slug`, `date`, `summary`, `author`, optional `image`. No posts have been supplied. Build the pages, but hide the menu link until one real post exists. Test with a temporary post and delete it.

## Gallery

`gallery.json` is an array of `{ "type": "image" | "video", "src", "alt", "caption" }`. Videos are YouTube or Vimeo links that load only on click. Use an accessible lightbox (Escape closes it, arrow keys move, focus returns). Hide the menu link while the array is empty.

## Contact form

Fields: name, email, phone (optional), subject, message, privacy checkbox.

## Appointment form

This is a **request**, not a live calendar. The firm replies to confirm the time.
Fields: name, email, phone, practice area (from the 13), preferred date, preferred time (morning or afternoon), in person or online, short note, privacy checkbox.
Block past dates and warn about weekends, using the Africa/Lagos time zone. Success message: "We have received your request. The firm will contact you to confirm a time." Never say "booked" or "confirmed".

## Both forms

- Use Netlify Forms: plain `<form method="POST" data-netlify="true">`, a different `name` for each form, and a hidden honeypot field set with `netlify-honeypot`.
- Name the email field `email`, so replies should go to the visitor. Check this with a test.
- `action` points to `/thank-you/` for contact and `/request-received/` for appointments. Keep both pages out of search engines and the sitemap.
- Use HTML validation (`required`, `type="email"`, `min` date). This runs only in the browser, which is fine because the firm confirms every request by hand.
- Notice above the submit button: "Please do not send confidential information through this form. Sending it does not create a lawyer-client relationship." (Our draft, needs client approval.)
- Netlify emails each message to the firm **and keeps a copy in its dashboard**. The privacy notice must say so.
- If spam shows up later, suggest a CAPTCHA to Maye.

## Map

Show the address and an "Open in Google Maps" link. The embedded map loads only after the visitor clicks "Show map", so Google sets no cookies before that.

## SEO

Unique title and description per page, Open Graph image, `sitemap.xml`, `robots.txt`, canonical URLs from `site` in `astro.config.mjs`. Add `LegalService` JSON-LD using only known values from `site.ts`. No ratings. Block indexing on preview deployments.
