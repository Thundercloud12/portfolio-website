"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import portfolioData from "@/lib/data.json";

type TechItem = { name: string; simpleIcon?: string | null };
type ExperienceItem = {
  id: string;
  company: string;
  logo?: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  techStack?: TechItem[];
};
type ProjectItem = {
  name: string;
  desc: string;
  image: string | null;
  tags: TechItem[];
  link?: string | null;
  github?: string | null;
};
type OssContribution = {
  id: string;
  org: string;
  role: string;
  description: string;
  link: string;
};
type Achievement = {
  id: string;
  title: string;
  org: string;
};
type SocialItem = {
  label: string;
  simpleIcon?: string;
  href: string;
};

export default function PortfolioComponent({ children }: { children: React.ReactNode }) {
  const { profile, experience, projects, ossContributions, achievements, socials } = portfolioData as unknown as {
    profile: typeof portfolioData.profile;
    experience: ExperienceItem[];
    projects: ProjectItem[];
    ossContributions: OssContribution[];
    achievements: Achievement[];
    socials: SocialItem[];
  };

  const [time, setTime] = useState("");

  // Live time counter
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }) + ` ${profile.timezone || "IST"}`
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [profile.timezone]);

  // Subtle mouse parallax effect on background texture
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      const texture = document.querySelector(".bg-faint-texture") as HTMLElement | null;
      if (texture) {
        texture.style.transform = `translate(${x * 12}px, ${y * 12}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Six Paths Character Gallery Data
  const sixPaths = [
    {
      id: "deva",
      number: "01",
      name: "Deva Path",
      kanji: "天道",
      quote: "The core of absolute control — distributed orchestration at scale.",
      image: "/six-paths/deva.png",
      tech: ["Go", "Distributed Systems", "Kubernetes", "LLM Inference", "Concurrency"],
    },
    {
      id: "asura",
      number: "02",
      name: "Asura Path",
      kanji: "修羅道",
      quote: "Weaponized backend architecture and mechanical precision.",
      image: "/six-paths/asura.png",
      tech: ["FastAPI", "Python", "Docker", "REST APIs"],
    },
    {
      id: "human",
      number: "03",
      name: "Human Path",
      kanji: "人間道",
      quote: "Extraction of knowledge and fundamental logic processing.",
      image: "/six-paths/human.png",
      tech: ["vLLM / AIBrix", "llm-d", "LangChain", "LangGraph", "TypeScript"],
    },
    {
      id: "animal",
      number: "04",
      name: "Animal Path",
      kanji: "畜生道",
      quote: "Summoning scale and orchestrating complex data environments.",
      image: "/six-paths/animal.png",
      tech: ["PostgreSQL", "ClickHouse", "Redis", "AWS"],
    },
    {
      id: "preta",
      number: "05",
      name: "Preta Path",
      kanji: "餓鬼道",
      quote: "Total absorption of inefficiency and performance hardening.",
      image: "/six-paths/preta.png",
      tech: ["KV-Cache Routing", "Performance Optimization", "Security", "System Design"],
    },
    {
      id: "naraka",
      number: "06",
      name: "Naraka Path",
      kanji: "地獄道",
      quote: "Restoration of interface and final user experience manifestation.",
      image: "/six-paths/naraka.png",
      tech: ["Frontend", "React.js", "Next.js", "Tailwind CSS"],
    },
  ];

  const [activePathId, setActivePathId] = useState<string | null>(null);

  return (
    <div className="relative z-10 font-body">
      {/* Global Faint Background Texture Overlay */}
      <div className="fixed inset-0 bg-faint-texture z-0 pointer-events-none" />

      {/* Fixed Vertical Japanese Watermarks (Shinra Tensei & Bansho Ten'in) */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 vertical-rl japanese-watermark text-headline-lg font-headline-lg text-[#747878] hidden xl:block z-0">
        神羅天征
      </div>
      <div className="fixed right-4 bottom-16 vertical-rl japanese-watermark text-headline-md font-headline-md text-[#747878] hidden xl:block z-0">
        万象天引
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 pt-16">
        
        {/* Section 1: Pure Editorial Hero (No Images, High Impact Layout) */}
        <section className="min-h-[88vh] flex items-center px-margin-edge max-w-container-max mx-auto py-16 md:py-24" id="hero">
          <div className="flex flex-col w-full">
            
            {/* Top Metadata Header */}
            <div className="flex items-center justify-between border-b border-[#000000]/20 pb-4 mb-8">
              <div className="inline-flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#b41d11] animate-pulse" />
                <span className="font-label-sm text-xs text-[#b41d11] uppercase tracking-[0.25em] font-bold">
                  {profile.name} &mdash; Divine Order Portfolio
                </span>
              </div>
              <span className="font-label-sm text-xs text-[#747878] uppercase tracking-widest hidden md:inline-block">
                AMEGAKURE // EST. 2024
              </span>
            </div>

            {/* Giant Editorial Headline */}
            <div className="mb-12">
              <h1 className="font-display-lg text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#000000] tracking-tight leading-[1.05] font-bold mb-6">
                Architecting <br className="hidden sm:block" />
                <span className="italic font-normal text-[#b41d11]">Intelligence.</span>
              </h1>
              <p className="font-headline-md text-xl md:text-3xl text-[#444748] font-normal max-w-3xl leading-relaxed">
                {profile.title} specializing in <span className="text-[#000000] font-semibold">{profile.specialty}</span>.
              </p>
            </div>

            {/* Two-Column Information & Telemetry Grid */}
            <div className="grid grid-cols-12 gap-8 items-start pt-6 border-t border-[#000000]/10">
              
              {/* Left Column: Bio & Action */}
              <div className="col-span-12 lg:col-span-7 flex flex-col justify-between">
                <p className="font-body-lg text-lg md:text-xl text-[#444748] leading-relaxed mb-8 border-l-4 border-[#000000] pl-6">
                  {profile.bio}.
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <a
                    className="inline-flex items-center bg-[#b41d11] text-[#ffffff] px-8 md:px-10 py-5 group transition-all duration-300 hover:pr-14 hover:bg-[#000000]"
                    href={`mailto:${profile.contactEmail}`}
                  >
                    <span className="font-label-sm text-sm uppercase tracking-widest font-bold">
                      {profile.contactCta || "Initiate Contact"}
                    </span>
                    <span className="material-symbols-outlined ml-4 transition-transform group-hover:translate-x-2">
                      arrow_forward
                    </span>
                  </a>
                  {profile.resumeUrl && (
                    <a
                      className="inline-flex items-center border border-[#000000] text-[#000000] px-8 md:px-10 py-5 group transition-all duration-300 hover:bg-[#000000] hover:text-[#ffffff]"
                      href={profile.resumeUrl}
                      download
                    >
                      <span className="font-label-sm text-sm uppercase tracking-widest font-bold">
                        Download Résumé
                      </span>
                      <span className="material-symbols-outlined ml-4 transition-transform group-hover:translate-y-0.5">
                        download
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Live Status & Telemetry Card */}
              <div className="col-span-12 lg:col-span-5">
                <div className="bg-[#f5f3ef] border border-[#000000] p-6 shadow-lg">
                  <div className="flex items-center justify-between border-b border-[#000000]/20 pb-4 mb-4">
                    <span className="font-label-sm text-xs text-[#000000] font-bold uppercase tracking-widest">
                      SYSTEM TELEMETRY
                    </span>
                    <span className="font-label-sm text-xs text-[#b41d11] font-bold">{time}</span>
                  </div>

                  <div className="space-y-3 font-label-sm">
                    <div className="bg-[#fbf9f5] p-3 border border-[#747878]/20 flex justify-between items-center">
                      <span className="text-xs text-[#747878] uppercase">STATUS</span>
                      <span className="text-xs text-[#000000] font-bold uppercase">{profile.status}</span>
                    </div>

                    <div className="bg-[#fbf9f5] p-3 border border-[#747878]/20 flex justify-between items-center">
                      <span className="text-xs text-[#747878] uppercase">LOCATION</span>
                      <span className="text-xs text-[#000000] font-bold">{profile.location}</span>
                    </div>

                    <div className="bg-[#fbf9f5] p-3 border border-[#747878]/20 flex justify-between items-center">
                      <span className="text-xs text-[#747878] uppercase">CORE DIRECTIVE</span>
                      <span className="text-xs text-[#b41d11] font-bold">Backend, Distributed Systems &amp; LLM Inference</span>
                    </div>

                    {achievements && achievements.length > 0 && (
                      <div className="bg-[#fbf9f5] p-3 border border-[#747878]/20 flex justify-between items-center">
                        <span className="text-xs text-[#747878] uppercase">ACHIEVEMENT</span>
                        <span className="text-xs text-[#000000] font-bold text-right">
                          {achievements[0].title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Section 2: Technical Prowess & The Six Paths Character Gallery */}
        <section className="py-20 md:py-28 bg-[#fbf9f5] border-y border-[#747878]/20 relative z-10" id="stack">
          <div className="px-margin-edge max-w-container-max mx-auto">
            {/* Section Title Header */}
            <div className="flex flex-col items-center text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-1.5 w-1.5 bg-[#b41d11]" />
                <span className="font-label-sm text-xs text-[#b41d11] uppercase tracking-[0.3em] font-bold">
                  TECHNICAL PROWESS // STACK ARCHITECTURE
                </span>
                <span className="h-1.5 w-1.5 bg-[#b41d11]" />
              </div>
              <h2 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-[#000000] uppercase tracking-wider font-bold">
                The Six Paths
              </h2>
              <p className="font-body-md text-[#444748] max-w-xl mt-3 text-base md:text-lg">
                Hover over any path to invoke and inspect its specialized tech stack architecture.
              </p>
            </div>

            {/* 6 Path Character Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {sixPaths.map((path) => {
                const isActive = activePathId === path.id;
                return (
                  <div
                    key={path.id}
                    onClick={() => setActivePathId(isActive ? null : path.id)}
                    className={`group relative cursor-pointer bg-[#f5f3ef] border border-[#747878]/20 p-4 transition-all duration-500 flex flex-col justify-between hover:border-[#b41d11] hover:shadow-xl hover:-translate-y-1.5 ${
                      isActive ? "border-[#b41d11] bg-[#ffffff] shadow-lg" : ""
                    }`}
                  >
                    <div>
                      {/* Character Artwork Frame */}
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#000000] mb-4 border border-[#000000]/10">
                        <Image
                          src={path.image}
                          alt={`${path.name} — ${path.quote}`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 16vw"
                          className="object-cover grayscale-[25%] opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                        />
                        {/* Hover Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/60 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />
                        
                        {/* Kanji Badge */}
                        <div className="absolute top-2 right-2 px-2 py-1 bg-[#000000]/80 backdrop-blur-sm text-[#ffffff] font-label-sm text-[10px] tracking-widest border border-[#ffffff]/20">
                          {path.kanji}
                        </div>

                        {/* Path Number Badge */}
                        <div className="absolute bottom-2 left-2 font-label-sm text-xs text-[#ffffff] font-bold tracking-widest bg-[#b41d11] px-2 py-0.5">
                          {path.number}
                        </div>
                      </div>

                      {/* Header */}
                      <div className="flex justify-between items-baseline border-b border-[#000000]/10 pb-2">
                        <h3 className="font-headline-md text-xl font-bold text-[#000000] group-hover:text-[#b41d11] transition-colors uppercase tracking-tight">
                          {path.name}
                        </h3>
                        <span className="font-label-sm text-xs text-[#747878]">
                          {path.number}
                        </span>
                      </div>
                    </div>

                    {/* Smooth Tech Stack Reveal Container on Hover / Active */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isActive
                          ? "max-h-96 opacity-100 mt-4"
                          : "max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100 group-hover:mt-4"
                      }`}
                    >
                      {/* Quote */}
                      <p className="font-body-md text-xs italic text-[#444748] border-l-2 border-[#b41d11] pl-3 mb-4 leading-relaxed">
                        &ldquo;{path.quote}&rdquo;
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {path.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 bg-[#000000] text-[#ffffff] font-label-sm text-[11px] font-bold tracking-wider hover:bg-[#b41d11] hover:scale-105 transition-all cursor-default"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Red Accent Indicator */}
                    <div className="w-full h-0.5 bg-[#747878]/20 mt-3 group-hover:bg-[#b41d11] transition-colors" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Experience Chronicle */}
        <section className="py-section-gap px-margin-edge max-w-container-max mx-auto" id="experience">
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 lg:col-span-4 mb-12 lg:mb-0">
              <h2 className="font-headline-lg text-headline-lg text-[#000000] lg:sticky lg:top-24">
                Experience <br /> Chronicle
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-16 md:gap-24">
              {experience.map((item) => (
                <div key={item.id} className="relative pl-8 md:pl-12 border-l border-[#747878]/20 pb-4">
                  <div className="absolute -left-[4.5px] top-0 w-2.5 h-2.5 bg-[#b41d11]" />
                  <span className="font-label-sm text-label-sm text-[#b41d11] uppercase tracking-widest mb-3 block">
                    {item.period}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-[#000000] mb-2">
                    {item.company} | <span className="font-normal italic text-[#444748]">{item.role}</span>
                  </h3>
                  <p className="font-body-lg text-body-lg text-[#444748] max-w-2xl mb-6">
                    {item.description}
                  </p>

                  {/* Highlights list */}
                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mb-6 space-y-2">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-3 font-body-md text-[#1b1c1a]">
                          <span className="text-[#b41d11] font-bold">&mdash;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech stack tags */}
                  {item.techStack && item.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.techStack.map((tech) => (
                        <span key={tech.name} className="px-3 py-1 bg-[#efeeea] font-label-sm text-xs text-[#000000] thin-border">
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3.5: Open Source Contributions */}
        {ossContributions && ossContributions.length > 0 && (
          <section className="py-section-gap px-margin-edge max-w-container-max mx-auto border-t border-[#747878]/10" id="oss">
            <div className="grid grid-cols-12 gap-gutter">
              <div className="col-span-12 lg:col-span-4 mb-12 lg:mb-0">
                <h2 className="font-headline-lg text-headline-lg text-[#000000] lg:sticky lg:top-24">
                  Open Source <br /> Contributions
                </h2>
              </div>
              <div className="col-span-12 lg:col-span-8 flex flex-col gap-16 md:gap-24">
                {ossContributions.map((oss) => (
                  <a
                    key={oss.id}
                    href={oss.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block pl-8 md:pl-12 border-l border-[#747878]/20 pb-4"
                  >
                    <div className="absolute -left-[4.5px] top-0 w-2.5 h-2.5 bg-[#b41d11]" />
                    <span className="font-label-sm text-label-sm text-[#b41d11] uppercase tracking-widest mb-3 block">
                      {oss.role}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-[#000000] mb-2 group-hover:text-[#b41d11] transition-colors">
                      {oss.org}
                      <span className="material-symbols-outlined align-middle ml-2 text-xl text-[#747878] group-hover:text-[#b41d11] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
                        north_east
                      </span>
                    </h3>
                    <p className="font-body-lg text-body-lg text-[#444748] max-w-2xl">
                      {oss.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 4: Projects (Selected Artifacts - Clean Widescreen Browser Mockups) */}
        <section className="py-section-gap bg-[#f5f3ef] px-margin-edge border-t border-[#747878]/20" id="projects">
          <div className="max-w-container-max mx-auto">
            <div className="flex justify-between items-end mb-16 border-b border-[#747878]/20 pb-8">
              <div>
                <span className="font-label-sm text-xs text-[#b41d11] uppercase tracking-[0.2em] font-bold block mb-2">
                  PORTFOLIO SHOWCASE
                </span>
                <h2 className="font-display-lg text-4xl md:text-6xl text-[#000000] font-bold">
                  Selected Artifacts
                </h2>
              </div>
              <span className="font-label-sm text-xs text-[#747878] uppercase tracking-widest hidden md:block">
                Case Studies 001 &mdash; {String(projects.length).padStart(3, "0")}
              </span>
            </div>

            {/* Widescreen Browser Mockup Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
              {projects.map((proj, idx) => {
                const primaryLink = proj.link || proj.github || "#";
                const barLabel = proj.link
                  ? `${proj.name.toLowerCase()}.app`
                  : "github.com";
                return (
                <a
                  key={proj.name}
                  href={primaryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col group cursor-pointer bg-[#fbf9f5] border border-[#000000] p-4 md:p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                >
                  {/* Browser Mockup Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#000000]/20 pb-3 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#b41d11]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#747878]/30" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#747878]/30" />
                      <span className="font-label-sm text-[11px] text-[#747878] ml-2">
                        {barLabel}
                      </span>
                    </div>
                    <span className="font-label-sm text-xs text-[#000000] font-bold">
                      ARTIFACT // {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Widescreen Preview Image Frame (16:10 Aspect Ratio) */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden border border-[#747878]/30 bg-[#0f0f0f] mb-6">
                    {proj.image ? (
                      <Image
                        src={proj.image}
                        alt={`${proj.name} project screenshot`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#747878] font-label-sm">
                        [NO_PREVIEW_AVAILABLE — GITHUB ONLY]
                      </div>
                    )}
                  </div>

                  {/* Info Header */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-headline-md text-2xl font-bold text-[#000000] group-hover:text-[#b41d11] transition-colors">
                      {proj.name}
                    </h3>
                    <span className="material-symbols-outlined text-2xl text-[#747878] group-hover:text-[#b41d11] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
                      north_east
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-body-md text-base text-[#444748] mb-6 leading-relaxed flex-grow">
                    {proj.desc}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-[#000000]/10">
                    {proj.tags.map((tag) => (
                      <span key={tag.name} className="px-3 py-1 bg-[#efeeea] font-label-sm text-xs text-[#000000] border border-[#747878]/30 font-medium">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </a>
                );
              })}
            </div>
          </div>
        </section>

        {children}

        {/* Section 5: Pre-footer CTA */}
        <section className="py-section-gap px-margin-edge max-w-container-max mx-auto text-center border-t border-[#747878]/10">
          <h2 className="font-display-lg text-3xl md:text-display-lg text-[#000000] mb-12">
            The world shall know <br />
            <span className="text-[#b41d11] italic">design & code.</span>
          </h2>
          <div className="flex justify-center">
            <a
              className="border border-[#000000] px-10 md:px-12 py-5 md:py-6 font-label-sm text-label-sm uppercase tracking-widest hover:bg-[#b41d11] hover:text-[#ffffff] hover:border-[#b41d11] transition-all duration-300 font-bold"
              href={`mailto:${profile.contactEmail}`}
            >
              Initiate Transmission
            </a>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#fbf9f5] border-t border-[#747878]/10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-edge w-full max-w-container-max mx-auto gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-label-sm font-label-sm uppercase tracking-widest text-[#b41d11] mb-2 font-bold">
              {profile.brandName}
            </span>
            <p className="text-label-sm font-label-sm text-[#444748] text-center md:text-left">
              &copy; {new Date().getFullYear()} {profile.name} &mdash; Divine Order. <br /> Built in Amegakure.
            </p>
          </div>
          <div className="flex gap-8 md:gap-12">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#747878] hover:text-[#b41d11] transition-colors font-label-sm text-label-sm uppercase tracking-widest opacity-80 hover:opacity-100 font-bold"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}