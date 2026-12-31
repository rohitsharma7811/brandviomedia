import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

// Every .html file in public/code/ is listed automatically: add a page there and the
// next build (each deploy) puts it in the sitemap. Nothing to update here.
function codePages(): string[] {
  return readdirSync(join(process.cwd(), "public", "code"))
    .filter((file) => file.endsWith(".html"))
    .map((file) => file.slice(0, -".html".length))
    .sort();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    { url: `${SITE.url}/privacy` },
    ...codePages().map((page) => ({ url: `${SITE.url}/code/${page}` })),
  ];
}
