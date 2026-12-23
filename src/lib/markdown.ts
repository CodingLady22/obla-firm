// Turns a content entry into ready-made HTML, split at each "##" heading.
// Used for team profiles (opening text, then one collapsible block per section).
// The text itself is rendered exactly as written in content/.
import { render, type CollectionEntry } from "astro:content";
import { experimental_AstroContainer as AstroContainer } from "astro/container";

const stripTags = (s: string) => s.replace(/<[^>]*>/g, "").trim();

export async function renderSections(entry: CollectionEntry<"team">) {
  const { Content } = await render(entry);
  const container = await AstroContainer.create();
  // The marker keeps a profile that starts straight with "##" from being read as opening text.
  const html = "<!--start-->" + (await container.renderToString(Content));
  // Each "## Heading" in the Markdown becomes an <h2>. Split before each one.
  const [intro, ...parts] = html.split(/(?=<h2[\s>])/);
  const sections = parts.map((part) => {
    const end = part.indexOf("</h2>") + "</h2>".length;
    return { title: stripTags(part.slice(0, end)), html: part.slice(end) };
  });
  return { intro: intro.replace("<!--start-->", "").trim(), sections };
}
