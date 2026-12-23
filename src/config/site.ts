/**
 * ============================================================
 *  CLIENT: BUSINESS DETAILS LIVE IN THIS ONE FILE
 * ============================================================
 *  Change a value between the quotes and save. The whole site
 *  (header, footer, contact page, search-engine data) updates.
 *
 *  - Do not delete a line. To leave something out, write: null
 *    (no quotes). Anything that is null is hidden from visitors.
 *  - Keep the quote marks "like this" around text.
 *  - Phone numbers: include the country code, e.g. "+234 ...".
 */
export const site = {
  // ---- The firm -------------------------------------------------
  name: "Obla & Co.",
  businessType: "Law firm",
  tagline: "Strategic Counsel. Effective Advocacy. Practical Solutions.",
  established: 1985,
  managingPartner: "Chief Godwin Odumu Obla, SAN, FCIArb",

  // ---- Address (shown in the footer, on Contact, and on the map) --
  // CLIENT: the spelling was read from handwriting. Please confirm it.
  address: {
    street: "Plot 1293 Bamanga Tukur Crescent",
    area: "Apo",
    city: "Abuja",
    country: "Nigeria",
  },

  // ---- Contact details -------------------------------------------
  // CLIENT: add these when ready. null = hidden on the site.
  phone: null as string | null, // e.g. "+234 800 000 0000"
  email: null as string | null, // public email shown to visitors
  // Where form messages are sent is set in Netlify, not here.

  // ---- Social media ----------------------------------------------
  // CLIENT: paste the full web address of each page, or leave null.
  social: {
    linkedin: null as string | null, // e.g. "https://www.linkedin.com/company/..."
    facebook: null as string | null,
    x: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },

  // ---- Website address ---------------------------------------------
  // CLIENT / MAYE: the firm's domain, e.g. "https://www.example.ng".
  // While null, the Netlify preview address is used.
  url: null as string | null,

  // ---- Appointment hours --------------------------------------------
  // Shown on the appointment form. The firm confirms every request.
  hours: "Monday to Friday, morning or afternoon",
} as const;

export type Site = typeof site;
