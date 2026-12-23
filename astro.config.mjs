// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site as firm } from "./src/config/site.ts";

// The public web address. It comes from `url` in src/config/site.ts.
// Until the firm's domain is known, Netlify supplies the preview address
// (the URL variable), and local work uses localhost.
const siteUrl = firm.url ?? process.env.URL ?? "http://localhost:4321";

export default defineConfig({
  site: siteUrl,
  output: "static",
  trailingSlash: "always",
  integrations: [
    sitemap({
      // Form confirmation pages must stay out of search engines.
      filter: (page) =>
        !page.includes("/thank-you/") && !page.includes("/request-received/"),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
