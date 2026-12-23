// Loads the site text from the content/ folder, in the right order.
// Each entry's `id` is its page address (the `slug` line in the file).
// Pages should use these helpers instead of calling getCollection directly.
import { getCollection, getEntry } from "astro:content";

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) =>
  a.data.order - b.data.order;

export async function getAbout() {
  const entries = await getCollection("about");
  if (entries.length !== 1) throw new Error("content/about.md is missing");
  return entries[0];
}

export async function getPracticeAreas() {
  return (await getCollection("practiceAreas")).sort(byOrder);
}

/** Only the areas that have their own page (hasDetail: true). */
export async function getPracticeAreasWithDetail() {
  return (await getPracticeAreas()).filter((a) => a.data.hasDetail);
}

export async function getTeam() {
  return (await getCollection("team")).sort(byOrder);
}

export async function getManagingPartner() {
  const entry = await getEntry("team", "godwin-obla");
  if (!entry) throw new Error("content/team: godwin-obla is missing");
  return entry;
}

/** Newest first. Empty until the firm publishes a post. */
export async function getNews() {
  return (await getCollection("news")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

// ---- Gallery (content/gallery/gallery.json) ------------------------------
import { z } from "astro/zod";
import galleryJson from "../../content/gallery/gallery.json";

const galleryItem = z.object({
  type: z.enum(["image", "video"]),
  src: z.string().min(1),
  alt: z.string().min(1),
  caption: z.string(),
});

/** A mistake in gallery.json stops the build, so it never reaches the site. */
export function getGallery() {
  return z.array(galleryItem).parse(galleryJson);
}
