"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import * as si from 'simple-icons';
import {
  MapPin,
  Globe,
  Clock,
  Mail,
  ArrowUpRight,
  CheckCircle2,
  Terminal,
  Layers,
  Cpu,
  Linkedin,
} from 'lucide-react';
import portfolioData from '@/lib/data.json';

type StackItem  = { name: string; cat: string; simpleIcon: string };
type TechItem   = { name: string; simpleIcon: string };
type Profile    = { name: string; title: string; specialty: string; location: string; status: string; bio: string; photo: string; avatar: string; timezone: string; website: string; initials: string; brandName: string; contactEmail: string; contactCta: string };
type Experience = { id: string; company: string; logo: string; role: string; period: string; description: string; highlights: string[]; techStack: TechItem[] };
type Project    = { name: string; desc: string; image: string; tags: TechItem[]; link: string };
type Social     = { label: string; simpleIcon: string; href: string };

const { profile, stack, experience, projects, socials } = portfolioData as unknown as {
  profile: Profile;
  stack: StackItem[];
  experience: Experience[];
  projects: Project[];
  socials: Social[];
};

const App = () => {
  const [openExp, setOpenExp] = useState(experience[0]?.id ?? "");
  const [time, setTime] = useState("");
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Scroll-driven activation: whichever card is most centred in the viewport wins
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    cardRefs.current.forEach((el, id) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setOpenExp(id);
        },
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
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }) + ` ${profile.timezone}`
      );
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);


  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 font-sans selection:bg-zinc-200 selection:text-zinc-900 antialiased">

      {/* --- Hero Section --- */}
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-8 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              {profile.status}
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-zinc-900 leading-[0.85]">
              Building <span className="text-zinc-400">digital</span> tools for tomorrow.
            </h1>
            
            <p className="text-xl text-zinc-500 max-w-xl leading-relaxed font-medium">
              {profile.bio}
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={`mailto:${profile.contactEmail}`}
                className="inline-flex items-center gap-2 px-5 py-3 bg-zinc-900 text-white text-sm font-bold rounded-2xl hover:bg-zinc-700 transition-all hover:shadow-lg hover:shadow-zinc-300 hover:-translate-y-0.5"
              >
                <Mail size={16} />
                Connect
              </a>
              <span className="flex items-center text-sm text-zinc-400 font-medium">
                {profile.contactCta}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Profile Photo Card */}
            <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden border border-zinc-200 shadow-sm bg-zinc-100">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  className="object-cover object-top"
                  priority
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-100 to-zinc-200">
                  <div className="w-20 h-20 rounded-2xl bg-zinc-300/60 flex items-center justify-center text-3xl font-black text-zinc-400 select-none">
                    {profile.name.charAt(0)}
                  </div>
                  <p className="text-xs text-zinc-400 font-semibold">Add photo in data.json</p>
                </div>
              )}
              {/* Name overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                <p className="text-white font-black text-lg leading-tight tracking-tight">{profile.name}</p>
                <p className="text-white/70 text-xs font-semibold mt-0.5">{profile.specialty}</p>
              </div>
            </div>

            {/* Bento Info Card */}
            <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
              <div className="grid grid-cols-1 gap-3">
                {[
                  { icon: <MapPin size={14} />, text: profile.location },
                  { icon: <Clock size={14} />, text: time },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-medium text-zinc-600 bg-zinc-50 p-3 rounded-xl border border-zinc-100 hover:bg-zinc-100 transition-colors cursor-pointer">
                    <span className="text-zinc-400">{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* --- Experience Section --- */}
        <section id="experience" className="mb-32">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Background</p>
              <h2 className="text-4xl font-bold tracking-tight">Work Experience</h2>
            </div>
          </div>

          <div className="flex flex-col gap-10">
            {experience.map((item) => {
              const isActive = openExp === item.id;
              return (
                <div
                  key={item.id}
                  ref={setCardRef(item.id)}
                  className={`relative rounded-[2rem] border transition-all duration-500 cursor-default
                    ${isActive
                      ? 'border-zinc-300 shadow-2xl shadow-zinc-200/80 scale-[1.01]'
                      : 'border-zinc-200 shadow-sm hover:shadow-md'
                    }`}
                >
                  {/* Animated glow ring on active */}
                  <div className={`absolute inset-0 rounded-[2rem] transition-opacity duration-500 pointer-events-none
                    bg-gradient-to-br from-blue-50/60 via-white to-zinc-50
                    ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  />

                  {/* ── Bento Grid ── */}
                  <div className="relative grid grid-cols-1 md:grid-cols-12 gap-px bg-zinc-200/60 rounded-[2rem] overflow-hidden">

                    {/* Cell 1 — Company header (full width) */}
                    <div className={`md:col-span-12 bg-white p-6 flex items-center justify-between transition-colors duration-500 ${isActive ? 'bg-white' : 'bg-zinc-50/80'}`}>
                      <div className="flex items-center gap-5">
                        <div className={`w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center font-bold text-xl shrink-0 transition-all duration-500
                          ${isActive ? 'ring-2 ring-blue-200 shadow-lg shadow-blue-100' : 'ring-1 ring-zinc-200'}`}>
                          {item.logo ? (
                            <Image src={item.logo} alt={item.company} width={56} height={56} className="w-full h-full object-cover" />
                          ) : (
                            <div className={`w-full h-full flex items-center justify-center text-xl font-black transition-colors duration-500 ${isActive ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-500'}`}>
                              {item.company.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl font-black tracking-tight text-zinc-900">{item.role}</h3>
                          <p className="text-zinc-400 font-semibold text-sm mt-0.5">{item.company}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide transition-all duration-500
                        ${isActive ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-zinc-100 text-zinc-400 border border-zinc-200'}`}>
                        {item.period}
                      </div>
                    </div>

                    {/* Cell 2 — Description */}
                    <div className={`md:col-span-5 bg-white p-6 flex flex-col gap-1.5 transition-colors duration-500 ${isActive ? 'bg-white' : 'bg-zinc-50/80'}`}>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">About</p>
                      <p className={`text-sm leading-relaxed font-medium transition-colors duration-300 ${isActive ? 'text-zinc-600' : 'text-zinc-400'}`}>
                        {item.description}
                      </p>
                    </div>

                    {/* Cell 3 — Highlights */}
                    <div className={`md:col-span-7 bg-white p-6 transition-colors duration-500 ${isActive ? 'bg-white' : 'bg-zinc-50/80'}`}>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Key Highlights</p>
                      <div className="flex flex-col gap-2.5">
                        {item.highlights.map((h, i) => (
                          <div
                            key={i}
                            className={`flex items-start gap-2.5 transition-all duration-300`}
                            style={{ transitionDelay: isActive ? `${i * 40}ms` : '0ms' }}
                          >
                            <CheckCircle2
                              size={14}
                              className={`mt-0.5 shrink-0 transition-colors duration-300 ${isActive ? 'text-blue-500' : 'text-zinc-300'}`}
                            />
                            <span className={`text-sm font-medium transition-colors duration-300 ${isActive ? 'text-zinc-700' : 'text-zinc-400'}`}>
                              {h}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Cell 4 — Tech Stack (full width) */}
                    {item.techStack && item.techStack.length > 0 && (
                      <div className={`md:col-span-12 bg-white p-6 transition-colors duration-500 ${isActive ? 'bg-white' : 'bg-zinc-50/80'}`}>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">Tech Used Here</p>
                        <div className="flex flex-wrap gap-2">
                          {item.techStack.map((tech, i) => {
                            const icon = (si as Record<string, si.SimpleIcon>)[tech.simpleIcon];
                            return (
                              <div
                                key={tech.name}
                                style={{ transitionDelay: isActive ? `${i * 50}ms` : '0ms' }}
                                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all duration-300
                                  ${isActive
                                    ? 'bg-white border-zinc-200 text-zinc-800 shadow-sm hover:shadow-md hover:-translate-y-0.5'
                                    : 'bg-zinc-100/60 border-zinc-100 text-zinc-400'
                                  }`}
                              >
                                {icon && (
                                  <svg role="img" viewBox="0 0 24 24" className="w-4 h-4 shrink-0"
                                    fill={isActive ? `#${icon.hex}` : '#a1a1aa'}
                                    style={{ transition: 'fill 0.3s' }}
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d={icon.path} />
                                  </svg>
                                )}
                                {tech.name}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* --- Stack Section --- */}
        <section id="stack" className="mb-32">
          <div className="bg-white rounded-[2.5rem] border border-zinc-200 p-10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Cpu size={120} />
            </div>
            
            <div className="max-w-xl mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4 flex items-center gap-3">
                Current Stack <Layers size={24} className="text-zinc-400" />
              </h2>
              <p className="text-zinc-500 font-medium leading-relaxed">
                I focus on tools that enable velocity without compromising performance. 
                My workflow is built around the modern TypeScript ecosystem.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {stack.map((item) => {
                const icon = (si as Record<string, si.SimpleIcon>)[item.simpleIcon];
                return (
                  <div key={item.name} className="group p-4 bg-zinc-50 border border-zinc-100 rounded-2xl hover:bg-white hover:shadow-md hover:border-zinc-200 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                        {icon && (
                          <svg
                            role="img"
                            viewBox="0 0 24 24"
                            className="w-5 h-5"
                            fill={`#${icon.hex}`}
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d={icon.path} />
                          </svg>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{item.cat}</span>
                    </div>
                    <p className="font-bold text-zinc-900">{item.name}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects" className="mb-32">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">Portfolio</p>
              <h2 className="text-4xl font-bold tracking-tight">Recent Projects</h2>
            </div>
            <button className="text-sm font-bold text-zinc-400 hover:text-zinc-900 transition-colors flex items-center gap-2">
              View All <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((proj) => (
              <a
                key={proj.name}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-3xl border border-zinc-200 p-2 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 block"
              >
                <div className="aspect-[4/3] bg-zinc-100 rounded-2xl mb-4 relative overflow-hidden">
                   {proj.image ? (
                     <Image
                       src={proj.image}
                       alt={proj.name}
                       fill
                       className="object-cover"
                     />
                   ) : (
                     <div className="absolute inset-0 flex items-center justify-center opacity-10 scale-150 group-hover:rotate-12 transition-transform duration-700">
                        <Terminal size={120} />
                     </div>
                   )}
                </div>
                <div className="px-6 pb-6 pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold tracking-tight">{proj.name}</h3>
                    <div className="w-10 h-10 bg-zinc-50 rounded-full flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                  <p className="text-zinc-500 font-medium leading-relaxed mb-4">
                    {proj.desc}
                  </p>
                  {/* Tech stack icons */}
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag) => {
                      const icon = (si as Record<string, si.SimpleIcon>)[tag.simpleIcon];
                      return (
                        <div key={tag.name} className="flex items-center gap-1.5 px-2.5 py-1.5 bg-zinc-50 border border-zinc-100 rounded-lg hover:border-zinc-300 hover:bg-white hover:shadow-sm transition-all">
                          {icon && (
                            <svg role="img" viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
                              <path d={icon.path} />
                            </svg>
                          )}
                          <span className="text-[11px] font-semibold text-zinc-600">{tag.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* --- Footer --- */}
        <footer className="pt-20 pb-10 border-t border-zinc-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="space-y-4 text-center md:text-left">
               <div className="flex items-center gap-2 justify-center md:justify-start">
                  <div className="w-6 h-6 rounded overflow-hidden flex items-center justify-center">
                    <Image
                      src="/logo.png"
                      alt={profile.brandName}
                      width={24}
                      height={24}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="font-bold tracking-tighter">{profile.brandName}</span>
               </div>
               <p className="text-sm text-zinc-400 font-medium max-w-xs leading-relaxed">
                  Carefully crafted with intent and precision. &copy; {new Date().getFullYear()} {profile.name}.
               </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex gap-4">
                {socials.map((s) => {
                  const icon = (si as Record<string, si.SimpleIcon>)[s.simpleIcon];
                  const isLinkedIn = s.label === 'LinkedIn';
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-12 h-12 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center text-zinc-500 hover:border-zinc-900 transition-all hover:shadow-lg hover:shadow-zinc-200 group"
                    >
                      {isLinkedIn ? (
                        <Linkedin size={20} className="transition-all duration-200 group-hover:scale-110 group-hover:text-[#0A66C2]" />
                      ) : icon ? (
                        <svg role="img" viewBox="0 0 24 24" className="w-5 h-5 transition-all duration-200 group-hover:scale-110" fill="currentColor"
                          style={{ color: '#71717a' }}
                          onMouseEnter={e => (e.currentTarget.style.color = `#${icon.hex}`)}
                          onMouseLeave={e => (e.currentTarget.style.color = '#71717a')}
                          xmlns="http://www.w3.org/2000/svg">
                          <path d={icon.path} />
                        </svg>
                      ) : null}
                    </a>
                  );
                })}
              </div>
              <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                 <a href="#" className="hover:text-zinc-900 transition-colors">Privacy</a>
                 <a href="#" className="hover:text-zinc-900 transition-colors">Terms</a>
                 <a href="#" className="hover:text-zinc-900 transition-colors">RSS</a>
              </div>
            </div>
          </div>
        </footer>

      </main>

    </div>
  );
};

export default App;