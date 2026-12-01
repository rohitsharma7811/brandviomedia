// Fill these in when ready; empty values are simply not rendered.
export const SITE = {
  name: "Brandvio Media",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.brandviomedia.com").replace(/\/$/, ""),
  description:
    "Independent designer & developer with 13+ years of experience and 50+ websites delivered. Landing pages, Figma UI/UX design and end-to-end websites for clients worldwide.",
  email: "brandviom@gmail.com", // switch to hello@yourdomain.com once the domain is live
  whatsapp: "919803841676", // international format, digits only (used for the wa.me link)
  linkedin: "", // full profile URL
};

// Same free Web3Forms key as the marketing-agency site: enquiries are emailed to brandviom@gmail.com.
// Web3Forms keys are public by design (they only allow sending to the registered inbox).
export const WEB3FORMS_ACCESS_KEY = "87d9f628-1a8d-48db-b393-f037194fe498";
