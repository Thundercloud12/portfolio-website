"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import * as si from 'simple-icons';

const TetrisGame = dynamic(() => import('@/components/TetrisGame'), { ssr: false });
import {
  MapPin,
  Clock,
  Mail,
  ArrowUpRight,
  Terminal,
  Cpu,
  Linkedin,
} from 'lucide-react';
import portfolioData from '@/lib/data.json';

type StackItem = { name: string; cat: string; simpleIcon: string };
type TechItem = { name: string; simpleIcon: string };
type Profile = { name: string; title: string; specialty: string; location: string; status: string; bio: string; photo: string; avatar: string; timezone: string; website: string; initials: string; brandName: string; contactEmail: string; contactCta: string };
type Experience = { id: string; company: string; logo: string; role: string; period: string; description: string; highlights: string[]; techStack: TechItem[] };
type Project = { name: string; desc: string; image: string; tags: TechItem[]; link: string };
type Social = { label: string; simpleIcon: string; href: string };

const { profile, stack, experience, projects, socials } = portfolioData as unknown as {
  profile: Profile;
  stack: StackItem[];
  experience: Experience[];
  projects: Project[];
  socials: Social[];
};

// ─── Shared inline-style helpers ─────────────────────────────
const bg = { backgroundColor: "var(--bg)" } as React.CSSProperties;
const surface = { backgroundColor: "var(--surface)" } as React.CSSProperties;
const surfaceAlt = { backgroundColor: "var(--surface-alt)" } as React.CSSProperties;
const bordered = { borderColor: "var(--border)" } as React.CSSProperties;
const textColor = { color: "var(--text)" } as React.CSSProperties;

const App = () => {
  const [openExp, setOpenExp] = useState(experience[0]?.id ?? "");
  const [time, setTime] = useState("");
  const [isInteracting, setIsInteracting] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    cardRefs.current.forEach((el, id) => {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setOpenExp(id); },
        { threshold: 0.45 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const setCardRef = useCallback((id: string) => (el: HTMLDivElement | null) => {
    if (el) cardRefs.current.set(id, el);
    else cardRefs.current.delete(id);
  }, []);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false, hour: "2-digit", minute: "2-digit",
        }) + ` ${profile.timezone}`
      );
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative z-10 min-h-screen font-mono selection:bg-[#39FF14] selection:text-black" style={textColor}>

      {/* THICK OUTER OS FRAME */}
      <div
        style={bordered}
        className="theme-frame pointer-events-none fixed inset-0 z-50 border-[6px] sm:border-[10px] lg:border-[12px]"
      />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 pb-16 sm:pb-20 pt-20 sm:pt-24 lg:pt-32">

        {/* ── Hero ────────────────────────────────────────────── */}
        <section className="mb-16 sm:mb-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">

            {/* LEFT COLUMN — text + game canvas */}
            <div className="relative lg:col-span-8 overflow-hidden" style={{ minHeight: '420px' }}>

              {/* Tetris game canvas — only in this column */}
              <div className={`absolute inset-0 transition-all duration-500 ${manualMode ? 'z-20' : 'z-0'}`}>
                <TetrisGame
                  opacity={manualMode ? 0.5 : 0.07}
                  cellSize={16}
                  isManualOverride={manualMode}
                  onInteractionChange={setIsInteracting}
                />
              </div>

              {/* Toggle control button — always on top */}
              <button
                onClick={() => setManualMode((m) => !m)}
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: manualMode ? '#FF5722' : 'var(--surface)',
                  color: manualMode ? '#ffffff' : 'var(--text)',
                }}
                className="bs-4 absolute bottom-4 right-4 z-40 flex items-center gap-2 border-4 px-3 py-2 text-[10px] sm:text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer select-none hover:-translate-y-0.5 active:translate-y-0 active:shadow-none pointer-events-auto"
              >
                <span className={`h-2 w-2 rounded-full ${manualMode
                  ? (isInteracting ? 'bg-[#39FF14] animate-pulse' : 'bg-white animate-pulse')
                  : 'bg-[#1A1A1A] opacity-40'
                  }`} />
                {manualMode
                  ? (isInteracting ? '> PLAYING...' : '> USER_OVERRIDE: ACTIVE')
                  : '> PLAY_TETRIS()'
                }
              </button>

              {/* Text content — completely hidden in manual mode */}
              <div className={`relative z-10 space-y-6 sm:space-y-8 transition-all duration-500 ${manualMode ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>

                {/* Status badge */}
                <div
                  style={bordered}
                  className="bs-4 inline-flex items-center gap-2 border-4 bg-[#39FF14] px-3 py-2 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-widest text-black"
                >
                  <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 animate-pulse bg-black" />
                  SYS.STATUS: {profile.status}
                </div>

                <h1 style={textColor} className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-none tracking-tighter">
                  BUILDING <br />
                  <span style={{ backgroundColor: "var(--inv-bg)", color: "var(--inv-text)" }} className="px-2">
                    DIGITAL
                  </span>
                  <br />
                  TOOLS_
                </h1>

                <p style={textColor} className="max-w-xl border-l-[6px] sm:border-l-8 border-[#FF5722] pl-4 sm:pl-6 text-base sm:text-lg font-bold leading-relaxed">
                  {profile.bio}
                </p>

                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2 sm:pt-4">
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    style={bordered}
                    className="bs-8 inline-flex items-center gap-2 border-4 bg-[#FFD700] px-5 py-3 sm:px-6 sm:py-4 text-base sm:text-lg font-black uppercase text-black transition-all hover:-translate-y-1 hover:translate-x-1 active:translate-x-0 active:translate-y-0 active:shadow-none"
                  >
                    <Mail size={20} strokeWidth={3} />
                    INIT_CONNECT()
                  </a>
                  <span style={textColor} className="text-xs sm:text-sm font-bold uppercase tracking-widest">
                    // {profile.contactCta}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN — photo + stats (always visible) */}
            <div className="flex flex-col gap-6 sm:gap-8 lg:col-span-4">
              {/* Photo Card */}
              <div
                style={{ ...bordered, ...surface }}
                className="bs-12 relative w-full max-w-xs mx-auto lg:max-w-none border-4"
              >
                <div style={{ paddingBottom: '133.33%', position: 'relative' }} className="w-full">
                  <div style={bordered} className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 border-b-4 bg-[#FF5722] px-3 py-2">
                    <div style={bordered} className="h-3 w-3 border-2 bg-white" />
                    <div style={bordered} className="h-3 w-3 border-2 bg-white" />
                    <span className="ml-2 text-xs font-bold text-white uppercase tracking-widest">USER_AVATAR.JPG</span>
                  </div>
                  <div className="absolute top-[36px] left-0 right-0 bottom-0">
                    {profile.photo ? (
                      <Image
                        src={profile.photo}
                        alt={profile.name}
                        fill
                        className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        priority
                      />
                    ) : (
                      <div style={{ backgroundColor: "var(--surface-alt)", color: "var(--text)" }} className="flex h-full w-full flex-col items-center justify-center">
                        <span className="text-8xl font-black">{profile.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  <div style={{ ...bordered, ...surface }} className="bs-4 absolute bottom-4 left-4 right-4 border-4 p-2 text-center">
                    <p style={textColor} className="text-lg sm:text-xl font-black uppercase leading-tight tracking-tighter">{profile.name}</p>
                    <p className="text-sm font-bold text-[#39FF14]">{profile.specialty}</p>
                  </div>
                </div>
              </div>

              {/* Terminal Stats */}
              <div style={{ ...bordered, ...surface }} className="bs-8 border-4 p-4 sm:p-6">
                <div className="flex flex-col gap-3 sm:gap-4">
                  <div style={{ ...bordered, ...surfaceAlt, ...textColor }} className="bs-4 flex items-center gap-3 sm:gap-4 border-4 p-3 sm:p-4 font-bold uppercase transition-transform hover:translate-x-2 text-sm sm:text-base">
                    <MapPin size={20} className="text-[#FF5722] shrink-0" strokeWidth={3} />
                    {profile.location}
                  </div>
                  <div style={{ ...bordered, ...surfaceAlt, ...textColor }} className="bs-4 flex items-center gap-3 sm:gap-4 border-4 p-3 sm:p-4 font-bold uppercase transition-transform hover:translate-x-2 text-sm sm:text-base">
                    <Clock size={20} className="text-[#39FF14] shrink-0" strokeWidth={3} />
                    {time}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── Experience ─────────────────────────────────────── */}
        <section id="experience" className="mb-24 sm:mb-32">
          <div style={bordered} className="mb-8 sm:mb-12 border-b-8 pb-4">
            <h2 style={textColor} className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter">SYS.EXPERIENCE</h2>
          </div>

          <div className="flex flex-col gap-8 sm:gap-12">
            {experience.map((item) => {
              const isActive = openExp === item.id;
              return (
                <div
                  key={item.id}
                  ref={setCardRef(item.id)}
                  style={{ ...bordered, backgroundColor: isActive ? "#39FF14" : "var(--surface)" }}
                  className={`relative border-4 transition-all duration-300 ${isActive
                    ? "bs-active -translate-y-1 sm:-translate-y-2"
                    : "bs-8"
                    }`}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Left Side */}
                    <div
                      style={{
                        ...bordered,
                        backgroundColor: isActive ? "var(--exp-active-bg)" : "var(--surface)",
                        color: isActive ? "#F4F0EA" : "var(--text)",
                      }}
                      className="border-b-4 md:border-b-0 md:border-r-4 p-4 sm:p-6 md:w-1/3"
                    >
                      <div style={bordered} className="mb-4 sm:mb-6 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center border-4 bg-transparent text-2xl sm:text-3xl font-black uppercase">
                        {item.logo
                          ? <Image src={item.logo} alt={item.company} width={56} height={56} className="object-contain" />
                          : item.company.charAt(0)
                        }
                      </div>
                      <h3 className="mb-1 text-2xl sm:text-3xl font-black uppercase leading-tight">{item.role}</h3>
                      <p style={{ color: isActive ? "#39FF14" : "var(--company-color)" }} className="mb-3 sm:mb-4 text-lg sm:text-xl font-bold uppercase">
                        @{item.company}
                      </p>
                      <div style={bordered} className="inline-block border-4 px-3 py-1 font-bold uppercase text-sm">
                        {item.period}
                      </div>
                    </div>

                    {/* Right Side */}
                    <div style={{ ...surface, ...textColor }} className="flex flex-col p-4 sm:p-6 md:w-2/3">
                      <p className="mb-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5722]">&gt; ABOUT_ROLE</p>
                      <p className="mb-6 sm:mb-8 font-medium leading-relaxed text-sm sm:text-base">{item.description}</p>

                      <p className="mb-3 sm:mb-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5722]">&gt; EXECUTION_LOG</p>
                      <ul className="mb-6 sm:mb-8 space-y-2 sm:space-y-3">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-3 font-medium text-sm sm:text-base">
                            <span className="mt-1 text-[#39FF14] font-black text-base sm:text-lg leading-none">&gt;</span>
                            {h}
                          </li>
                        ))}
                      </ul>

                      {item.techStack && item.techStack.length > 0 && (
                        <>
                          <p className="mb-3 sm:mb-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5722]">&gt; TECH_STACK_USED</p>
                          <div className="flex flex-wrap gap-2 sm:gap-3">
                            {item.techStack.map((tech) => {
                              const icon = (si as Record<string, si.SimpleIcon>)[tech.simpleIcon];
                              return (
                                <div
                                  key={tech.name}
                                  style={{ ...bordered, ...surfaceAlt, ...textColor }}
                                  className="bs-4 flex items-center gap-1.5 sm:gap-2 border-4 px-2 sm:px-3 py-1.5 sm:py-2 font-bold uppercase text-xs sm:text-sm"
                                >
                                  {icon && (
                                    <svg role="img" viewBox="0 0 24 24" className="h-4 w-4" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
                                      <path d={icon.path} />
                                    </svg>
                                  )}
                                  {tech.name}
                                </div>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Stack ──────────────────────────────────────────── */}
        <section id="stack" className="mb-24 sm:mb-32">
          <div style={bordered} className="mb-8 sm:mb-12 border-b-8 pb-4 flex items-center gap-3 sm:gap-4">
            <Cpu size={36} style={textColor} className="shrink-0 sm:size-12" strokeWidth={2} />
            <h2 style={textColor} className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter">CURRENT_STACK</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
            {stack.map((item) => {
              const icon = (si as Record<string, si.SimpleIcon>)[item.simpleIcon];
              return (
                <div
                  key={item.name}
                  style={{ ...bordered, ...surface }}
                  className="bs-8 group flex flex-col items-center justify-center border-4 p-4 sm:p-6 transition-all hover:-translate-y-2 hover:bg-[#FFD700]"
                >
                  <div className="mb-3 sm:mb-4 transition-transform group-hover:scale-125">
                    {icon && (
                      <svg role="img" viewBox="0 0 24 24" className="h-9 w-9 sm:h-12 sm:w-12" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
                        <path d={icon.path} />
                      </svg>
                    )}
                  </div>
                  <span className="mb-1 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-[#FF5722]">{item.cat}</span>
                  <p style={textColor} className="text-center font-black uppercase text-xs sm:text-sm leading-tight group-hover:text-black">{item.name}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Projects ───────────────────────────────────────── */}
        <section id="projects" className="mb-24 sm:mb-32">
          <div style={bordered} className="mb-8 sm:mb-12 flex items-end justify-between border-b-8 pb-4">
            <h2 style={textColor} className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter">PORTFOLIO.DIR</h2>
            <button
              style={bordered}
              className="bs-4 flex items-center gap-1.5 sm:gap-2 border-4 bg-[#39FF14] px-3 py-2 sm:px-4 text-xs sm:text-sm font-bold uppercase text-black transition-transform hover:-translate-y-1 active:translate-y-0 active:shadow-none"
            >
              VIEW_ALL <ArrowUpRight size={16} strokeWidth={3} className="sm:size-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-2">
            {projects.map((proj) => (
              <a
                key={proj.name}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...bordered, ...surface }}
                className="bs-12 group flex flex-col border-4 transition-transform hover:-translate-y-2"
              >
                {/* Window chrome */}
                <div style={bordered} className="flex items-center gap-2 border-b-4 bg-[#FF5722] px-3 py-2 sm:px-4 sm:py-3">
                  <div style={bordered} className="h-3 w-3 sm:h-4 sm:w-4 border-2 bg-white" />
                  <div style={bordered} className="h-3 w-3 sm:h-4 sm:w-4 border-2 bg-[#FFD700]" />
                  <div style={bordered} className="h-3 w-3 sm:h-4 sm:w-4 border-2 bg-[#39FF14]" />
                </div>

                <div style={{ ...bordered, backgroundColor: "var(--surface-alt)" }} className="relative aspect-video w-full border-b-4 overflow-hidden">
                  {proj.image ? (
                    <Image src={proj.image} alt={proj.name} fill className="object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#39FF14]">
                      <Terminal size={60} className="sm:size-20" strokeWidth={1} />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="mb-3 sm:mb-4 flex items-start justify-between gap-2">
                    <h3 style={textColor} className="text-2xl sm:text-3xl font-black uppercase tracking-tight">{proj.name}</h3>
                    <div style={bordered} className="shrink-0 border-4 bg-[#FFD700] p-1.5 sm:p-2 transition-transform group-hover:rotate-12">
                      <ArrowUpRight size={20} strokeWidth={3} className="sm:size-6 text-black" />
                    </div>
                  </div>
                  <p style={textColor} className="mb-5 sm:mb-6 flex-1 font-medium leading-relaxed text-sm sm:text-base">
                    {proj.desc}
                  </p>

                  <div style={bordered} className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t-4 border-dashed">
                    {proj.tags.map((tag) => {
                      const icon = (si as Record<string, si.SimpleIcon>)[tag.simpleIcon];
                      return (
                        <div
                          key={tag.name}
                          style={{ backgroundColor: "var(--tag-bg)", color: "var(--tag-text)" }}
                          className="flex items-center gap-1.5 px-2.5 py-1"
                        >
                          {icon && (
                            <svg role="img" viewBox="0 0 24 24" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
                              <path d={icon.path} />
                            </svg>
                          )}
                          <span className="text-[10px] sm:text-xs font-bold uppercase">{tag.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer style={bordered} className="bs-8 border-t-8 bg-[#FFD700] p-6 sm:p-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 md:flex-row">
            <div className="text-center md:text-left">
              <div className="mb-2 flex items-center justify-center gap-3 md:justify-start">
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center border-4 border-black bg-black">
                  <Image src="/logo.png" alt={profile.brandName} width={22} height={22} className="object-contain" />
                </div>
                <span className="text-xl sm:text-2xl font-black uppercase text-black">{profile.brandName}</span>
              </div>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-black">
                &copy; {new Date().getFullYear()} // SYSTEM OVERRIDE BY {profile.name}
              </p>
            </div>

            <div className="flex gap-3 sm:gap-4">
              {socials.map((s) => {
                const icon = (si as Record<string, si.SimpleIcon>)[s.simpleIcon];
                const isLinkedIn = s.label === 'LinkedIn';
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center border-4 border-black bg-black shadow-[4px_4px_0px_0px_#000] transition-all hover:-translate-y-1 hover:bg-[#39FF14] hover:shadow-[6px_6px_0px_0px_#000] active:translate-y-0 active:shadow-none"
                  >
                    {isLinkedIn ? (
                      <Linkedin size={24} strokeWidth={2.5} className="text-white group-hover:text-black sm:size-7" />
                    ) : icon ? (
                      <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7 text-white group-hover:text-black" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d={icon.path} />
                      </svg>
                    ) : null}
                  </a>
                );
              })}
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;