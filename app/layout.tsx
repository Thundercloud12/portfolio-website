import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Playfair_Display, Inter, Space_Mono } from "next/font/google";
import portfolioData from "@/lib/data.json";

const SITE_URL = "https://portfolio.keerthanpoojary.tech";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const { profile, socials, experience, ossContributions, projects, achievements } = portfolioData;

const title = `${profile.name} — Backend, Distributed Systems & LLM Inference Engineer`;
const description =
  "Keerthan Poojary is a Backend & Distributed Systems Engineer specializing in Go, Kubernetes, and LLM inference infrastructure (vLLM AIBrix, llm-d). Explore open-source contributions, projects, and backend engineering experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Keerthan Poojary",
    "Keerthan Umesh Poojary",
    "Backend Engineer",
    "Distributed Systems Engineer",
    "LLM Inference Engineer",
    "vLLM AIBrix",
    "llm-d",
    "KV-Cache Routing",
    "Golang Developer",
    "Go Developer",
    "Kubernetes",
    "Apache DevLake",
    "Apache Camel K",
    "Buildah",
    "Cloud Engineer",
    "ClickHouse",
    "Software Engineer Portfolio",
    "Backend Developer India",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    locale: "en_US",
    type: "profile",
    firstName: "Keerthan",
    lastName: "Poojary",
    username: "Thundercloud12",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${profile.name} — Portfolio`,
      description,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: title,
      description,
      inLanguage: "en-US",
      dateModified: "2026-12-04",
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
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Thadomal Shahani Engineering College (TSEC)",
      },
      memberOf: experience.map((exp) => ({
        "@type": "Organization",
        name: exp.company,
      })),
      award: achievements.map((a) => `${a.title} — ${a.org}`),
      sameAs: socials.map((s) => s.href),
      knowsAbout: [
        "Go (Golang)",
        "Distributed Systems",
        "LLM Inference Infrastructure",
        "vLLM",
        "AIBrix",
        "llm-d",
        "KV-Cache Prefix Routing",
        "Kubernetes",
        "OCI Containers",
        "Buildah",
        "Apache DevLake",
        "Apache Camel K",
        "Backend Engineering",
        "FastAPI",
        "PostgreSQL",
        "ClickHouse",
        "DuckDB",
        "LangChain",
        "LangGraph",
        "AWS",
      ],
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
          programmingLanguage: proj.tags.map((t) => t.name),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Keerthan Poojary?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Keerthan Poojary (GitHub: Thundercloud12) is a Backend, Distributed Systems, and LLM Inference Engineer based in Mumbai, India. He leads the web team at TSEC Developers Club and previously worked as a Backend Intern at Jarnox, where he migrated 140M+ rows from PostgreSQL to ClickHouse and built low-latency trading systems.",
          },
        },
        {
          "@type": "Question",
          name: "What open-source projects has Keerthan Poojary contributed to?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Keerthan Poojary has merged contributions across ${ossContributions.map((o) => o.org).join(", ")}, including LLM inference gateway and simulator tooling in vLLM AIBrix and llm-d, OCI container fixes in Buildah, the full-stack Grafana IRM plugin in Apache DevLake, Kubernetes traits in Apache Camel K, and Go storage/security fixes in Arc.`,
          },
        },
        {
          "@type": "Question",
          name: "What are Keerthan Poojary's core technical and LLM inference skills?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "His core stack includes Go (Golang), Python, TypeScript, C++, Kubernetes, vLLM / AIBrix, llm-d, KV-cache prefix routing, FastAPI, PostgreSQL, ClickHouse, DuckDB, Docker, AWS, Next.js, LangChain, and LangGraph.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${spaceMono.variable} scroll-smooth`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-on-background min-h-screen relative overflow-x-hidden font-body selection:bg-secondary selection:text-on-secondary antialiased">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}