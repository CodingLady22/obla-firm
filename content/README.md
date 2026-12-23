# How to update the website text

You do not need to know how to code. Everything visitors read lives in this
`content` folder as simple text files. After you save a change, the website
rebuilds itself and shows it within a few minutes.

Ask Maye if anything here is unclear. Do not rename files or folders.

## Which file changes what

| I want to change... | Edit this |
|---|---|
| The "About Us" text | `content/about.md` |
| A practice area (title, short summary, or its full page) | `content/practice-areas/` and pick the file |
| A team member's profile or details | `content/team/` and pick the file |
| Phone, email, address, social media links | `src/config/site.ts` |
| A team photo | Put the new picture in `public/images/team/` using the same file name |
| Gallery pictures or videos | `content/gallery/gallery.json` (see below) |
| Publish a news post | Add a new file in `content/news/` (see below) |

## The top of each file

The lines between the two `---` marks at the top are the "details" of the
page (name, role, order). Everything under the second `---` is the text people
read. Lines starting with `#` inside the top part are notes for you. They do
not show on the site.

- Keep the quote marks "like this" around text.
- `order: 3` decides the position on the page. Lowest number comes first.
- For text, put a blank line between paragraphs. Start a section heading with `## `.
  A bullet list uses `- ` at the start of each line.
- Never put wording on the site that praises the firm or compares it with
  other lawyers (for example "the best" or "leading"). Nigerian rules for
  lawyers' advertising restrict this. Describe the work plainly.

## Add a news post

1. In `content/news/`, add a new file. Name it with the web address you want,
   using small letters and dashes, ending in `.md`. Example: `new-office-hours.md`.
2. Paste this at the top and fill it in:

```
---
title: "Title of the post"
slug: "new-office-hours"
date: 2027-01-15
summary: "One or two sentences shown on the news list."
author: "Name of the author"
---

Write the post here. Leave a blank line between paragraphs.
```

3. The "News" link appears in the menu once there is at least one post.
   To remove a post, delete its file. `slug` must match the file name without `.md`.

## Add gallery pictures or videos

1. Put each picture in `public/images/gallery/`.
2. Open `content/gallery/gallery.json`. It starts as `[]` (empty). Add one block
   per item, with a comma between blocks:

```
[
  {
    "type": "image",
    "src": "/images/gallery/event-2027.jpg",
    "alt": "Describe the picture for people who cannot see it",
    "caption": "Short caption shown under the picture"
  },
  {
    "type": "video",
    "src": "https://www.youtube.com/watch?v=VIDEO-ID",
    "alt": "Describe the video",
    "caption": "Short caption"
  }
]
```

3. The "Gallery" link appears in the menu once there is at least one item.

## Add a team member or practice area

Copy an existing file in the same folder, rename the copy, then change the
details and text. Use the next free `order` number. Add the person's photo to
`public/images/team/` with the same name as their `slug`, for example
`mary-agaba.jpg`.

## If you make a mistake

If the site fails to update, the most likely cause is a missing quote mark or
a missing comma. Undo your last change, or send the file to Maye.
