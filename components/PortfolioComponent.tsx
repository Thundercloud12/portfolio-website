"use client";

import React, { useEffect, useState } from "react";
import portfolioData from "@/lib/data.json";

type StackItem = { name: string; cat: string; simpleIcon?: string };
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
  image: string;
  tags: TechItem[];
  link: string;
};
type SocialItem = {
  label: string;
  simpleIcon?: string;
  href: string;
};

export default function PortfolioComponent() {
  const { profile, stack, experience, projects, socials } = portfolioData as unknown as {
    profile: typeof portfolioData.profile;
    stack: StackItem[];
    experience: ExperienceItem[];
    projects: ProjectItem[];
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

  const marqueeItems = [...stack, ...stack, ...stack];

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
      <main className="relative z-10 pt-16">
        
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
                  {profile.bio}. Engineering digital systems that bridge the gap between human intuition and machine learning.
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
                      <span className="text-xs text-[#b41d11] font-bold">GenAI / High Performance Backend</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* Section 2: The Six Paths (Tech Stack Marquee) */}
        <section className="py-16 md:py-24 bg-[#000000] text-[#ffffff]" id="stack">
          <div className="px-margin-edge max-w-container-max mx-auto flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-12 overflow-hidden">
            <div className="flex items-center gap-4 shrink-0">
              <span className="vertical-rl font-headline-lg text-headline-lg text-[#858383] opacity-30">六道</span>
              <h2 className="font-headline-lg text-headline-lg uppercase whitespace-nowrap text-[#ffffff]">
                The Six <br /> Paths
              </h2>
            </div>

            <div className="w-full relative py-6 overflow-hidden">
              <div className="flex gap-12 md:gap-16 animate-marquee whitespace-nowrap items-center py-4">
                {marqueeItems.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <span className="font-display-lg text-2xl md:text-4xl lg:text-5xl opacity-40 hover:opacity-100 transition-opacity cursor-default text-[#ffffff]">
                      {item.name}
                    </span>
                    <span className="w-3 h-3 md:w-4 md:h-4 bg-[#b41d11] shrink-0" />
                  </React.Fragment>
                ))}
              </div>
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
              {projects.map((proj, idx) => (
                <a
                  key={proj.name}
                  href={proj.link}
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
                        {proj.name.toLowerCase()}.app
                      </span>
                    </div>
                    <span className="font-label-sm text-xs text-[#000000] font-bold">
                      ARTIFACT // {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Widescreen Preview Image Frame (16:10 Aspect Ratio) */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden border border-[#747878]/30 bg-[#0f0f0f] mb-6">
                    {proj.image ? (
                      <img
                        src={proj.image}
                        alt={proj.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 block"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#747878] font-label-sm">
                        [NO_PREVIEW_AVAILABLE]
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
              ))}
            </div>
          </div>
        </section>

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
      </main>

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