import { notes } from "@/lib/notes";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // List search landing pages. Add lastModified only when a reliable content
  // modification date is available; a build date does not indicate an edit.
  return [
    { url: SITE_URL },
    { url: SITE_URL + "/blog" },
    ...notes.map(({ slug }) => ({ url: SITE_URL + "/blog/" + slug })),
  ];
}
