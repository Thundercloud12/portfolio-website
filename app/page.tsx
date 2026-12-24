import ReadingSection from "@/components/ReadingSection";
import type { Metadata } from "next";
import PortfolioContent from "@/components/PortfolioComponent";
import portfolioData from "@/lib/data.json";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const { profile, socials, projects, achievements, stack } = portfolioData;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${profile.name} — Portfolio`,
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      alternateName: ["Keerthan Umesh Poojary", "Thundercloud12"],
      jobTitle: profile.title,
      description: profile.bio,
      url: SITE_URL,
      image: `${SITE_URL}${profile.photo}`,
      email: `mailto:${profile.contactEmail}`,
      homeLocation: { "@type": "Place", name: profile.location },
      award: achievements.map((a) => `${a.title} — ${a.org}`),
      sameAs: socials.map((s) => s.href),
      knowsAbout: stack.map((tech) => tech.name),
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Featured Engineering Projects",
      itemListElement: projects.map((proj, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: proj.name,
          description: proj.desc,
          codeRepository: proj.github || undefined,
          url: proj.link || proj.github || SITE_URL,
          author: { "@id": `${SITE_URL}/#person` },
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PortfolioContent>
        <ReadingSection />
      </PortfolioContent>
    </>
  );
}
