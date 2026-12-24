# Keerthan Poojary's portfolio

Personal portfolio built with Next.js App Router. Profile, project and experience content lives in `lib/data.json`.

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## SEO configuration

- `lib/site.ts`: production origin, search title and description. Update the origin here if the domain changes, and update the absolute links in `public/llms.txt`.
- `app/layout.tsx`: shared metadata, social preview metadata and optional Google verification.
- `app/page.tsx`: homepage canonical and JSON-LD describing the person, portfolio and projects. Keep structured data consistent with visible content.
- `app/opengraph-image.tsx`: generated social preview image.
- `app/robots.ts`: crawler access and sitemap discovery.
- `app/sitemap.ts`: canonical search landing pages. Add new pages as they are published. Only add `lastModified` when it tracks substantive content changes; do not use the build time.

The sitemap focuses on the portfolio homepage. The linked resume PDF remains crawlable. `llms.txt` remains available as a supplemental file; it is not an SEO prerequisite.

## Connect Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) and add a **URL prefix** property for `https://portfolio.keerthanpoojary.tech/`.
2. Choose **HTML tag** verification and copy only the `content` value from the supplied meta tag.
3. Set `GOOGLE_SITE_VERIFICATION` to that value in the hosting project's production environment variables. For local checks, use an untracked `.env.local` file. Deploy again so Next.js includes the token in the generated HTML.
4. Return to Search Console and click **Verify**.
5. Under **Sitemaps**, submit `https://portfolio.keerthanpoojary.tech/sitemap.xml`.
6. Inspect the homepage URL, run **Test live URL**, then **Request indexing**. Review the Pages and Performance reports as Google collects data.

If a Domain property for `keerthanpoojary.tech` is already verified using DNS, it covers this subdomain too; the HTML token is unnecessary. Verification and indexing requests require access to the owner's Google account. This repository does not verify ownership or submit the sitemap automatically.

After deployment, check `/robots.txt`, `/sitemap.xml`, the homepage canonical, and link previews. Validate the published homepage with [Google's Rich Results Test](https://search.google.com/test/rich-results) and the [Schema.org validator](https://validator.schema.org/). Use [PageSpeed Insights](https://pagespeed.web.dev/) for mobile performance; local builds do not establish real-user Core Web Vitals.

## Validation

```bash
pnpm lint
pnpm build
```
