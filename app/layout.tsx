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

const { profile, socials } = portfolioData;

const title = `${profile.name} — Backend & Distributed Systems Engineer`;
const description =
  "Keerthan Poojary is a Backend & Distributed Systems Engineer specializing in Go, distributed systems, and cloud-scale backend infrastructure — with hands-on GenAI/ML tooling. View projects, open source contributions, and experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Keerthan Poojary",
    "Backend Engineer",
    "Distributed Systems Engineer",
    "Golang Developer",
    "Go Developer",
    "Cloud Engineer",
    "AWS",
    "Software Engineer Portfolio",
    "Backend Developer India",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    locale: "en_US",
    type: "website",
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
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.bio,
  url: SITE_URL,
  email: `mailto:${profile.contactEmail}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  sameAs: socials.map((s) => s.href),
  knowsAbout: [
    "Go (Golang)",
    "Distributed Systems",
    "Backend Engineering",
    "Cloud Computing",
    "AWS",
    "PostgreSQL",
    "ClickHouse",
    "GenAI",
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