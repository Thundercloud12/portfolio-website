"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import * as si from 'simple-icons';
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

const App = () => {
  const [openExp, setOpenExp] = useState(experience[0]?.id ?? "");
  const [time, setTime] = useState("");
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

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
    <div className="min-h-screen bg-[#F4F0EA] text-[#1A1A1A] font-mono selection:bg-[#FF5722] selection:text-[#F4F0EA]">
      
      {/* THICK OUTER OS FRAME */}
      <div className="pointer-events-none fixed inset-0 z-50 border-[12px] border-[#1A1A1A]"></div>

      <main className="mx-auto max-w-5xl px-6 pb-20 pt-24 lg:pt-32">
        
        {/* --- Hero Section --- */}
        <section className="mb-24 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="inline-flex items-center gap-2 border-4 border-[#1A1A1A] bg-[#39FF14] px-4 py-2 text-sm font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_#1A1A1A]">
              <span className="h-3 w-3 animate-pulse bg-[#1A1A1A]"></span>
              SYS.STATUS: {profile.status}
            </div>
            
            <h1 className="text-6xl font-black uppercase leading-none tracking-tighter md:text-8xl">
              BUILDING <br/>
              <span className="bg-[#1A1A1A] text-[#F4F0EA] px-2">DIGITAL</span><br/>
              TOOLS_
            </h1>
            
            <p className="max-w-xl border-l-8 border-[#FF5722] pl-6 text-lg font-bold leading-relaxed">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <a
                href={`mailto:${profile.contactEmail}`}
                className="inline-flex items-center gap-2 border-4 border-[#1A1A1A] bg-[#FFD700] px-6 py-4 text-lg font-black uppercase shadow-[8px_8px_0px_0px_#1A1A1A] transition-all hover:-translate-y-1 hover:translate-x-1 hover:shadow-[12px_12px_0px_0px_#1A1A1A] active:translate-x-0 active:translate-y-0 active:shadow-none"
              >
                <Mail size={24} strokeWidth={3} />
                INIT_CONNECT()
              </a>
              <span className="text-sm font-bold uppercase tracking-widest text-[#1A1A1A]">
                // {profile.contactCta}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-4">
            {/* Brutalist Photo Card */}
            <div className="relative aspect-[3/4] w-full border-4 border-[#1A1A1A] bg-white shadow-[12px_12px_0px_0px_#1A1A1A]">
              {/* Fake Window Header */}
              <div className="flex items-center gap-2 border-b-4 border-[#1A1A1A] bg-[#FF5722] px-3 py-2">
                <div className="h-3 w-3 border-2 border-[#1A1A1A] bg-white"></div>
                <div className="h-3 w-3 border-2 border-[#1A1A1A] bg-white"></div>
                <span className="ml-2 text-xs font-bold text-white uppercase tracking-widest">USER_AVATAR.JPG</span>
              </div>
              <div className="relative h-[calc(100%-36px)] w-full">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={profile.name}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#1A1A1A] text-white">
                    <span className="text-8xl font-black">{profile.name.charAt(0)}</span>
                  </div>
                )}
              </div>
              <div className="absolute bottom-4 left-4 right-4 border-4 border-[#1A1A1A] bg-white p-2 text-center shadow-[4px_4px_0px_0px_#1A1A1A]">
                <p className="text-xl font-black uppercase leading-tight tracking-tighter">{profile.name}</p>
                <p className="text-sm font-bold text-[#FF5722]">{profile.specialty}</p>
              </div>
            </div>

            {/* Bento Info Card -> Terminal Stats */}
            <div className="border-4 border-[#1A1A1A] bg-white p-6 shadow-[8px_8px_0px_0px_#1A1A1A]">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 border-4 border-[#1A1A1A] bg-[#F4F0EA] p-4 font-bold uppercase transition-transform hover:translate-x-2">
                  <MapPin size={24} className="text-[#FF5722]" strokeWidth={3} />
                  {profile.location}
                </div>
                <div className="flex items-center gap-4 border-4 border-[#1A1A1A] bg-[#F4F0EA] p-4 font-bold uppercase transition-transform hover:translate-x-2">
                  <Clock size={24} className="text-[#39FF14]" strokeWidth={3} />
                  {time}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Experience Section --- */}
        <section id="experience" className="mb-32">
          <div className="mb-12 border-b-8 border-[#1A1A1A] pb-4">
            <h2 className="text-5xl font-black uppercase tracking-tighter">SYS.EXPERIENCE</h2>
          </div>

          <div className="flex flex-col gap-12">
            {experience.map((item) => {
              const isActive = openExp === item.id;
              return (
                <div
                  key={item.id}
                  ref={setCardRef(item.id)}
                  className={`relative border-4 border-[#1A1A1A] transition-all duration-300
                    ${isActive
                      ? 'bg-[#39FF14] shadow-[16px_16px_0px_0px_#1A1A1A] -translate-y-2'
                      : 'bg-white shadow-[8px_8px_0px_0px_#1A1A1A]'
                    }`}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Header / Left Side */}
                    <div className={`border-b-4 md:border-b-0 md:border-r-4 border-[#1A1A1A] p-6 md:w-1/3 ${isActive ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#1A1A1A]'}`}>
                      <div className="mb-6 flex h-20 w-20 items-center justify-center border-4 border-current bg-transparent text-3xl font-black uppercase">
                        {item.logo ? (
                          <Image src={item.logo} alt={item.company} width={64} height={64} className="object-contain" />
                        ) : (
                          item.company.charAt(0)
                        )}
                      </div>
                      <h3 className="mb-1 text-3xl font-black uppercase leading-tight">{item.role}</h3>
                      <p className={`mb-4 text-xl font-bold uppercase ${isActive ? 'text-[#39FF14]' : 'text-[#FF5722]'}`}>
                        @{item.company}
                      </p>
                      <div className={`inline-block border-4 border-current px-3 py-1 font-bold uppercase`}>
                        {item.period}
                      </div>
                    </div>

                    {/* Content / Right Side */}
                    <div className="flex flex-col p-6 md:w-2/3 bg-white text-[#1A1A1A]">
                      <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#FF5722]">&gt; ABOUT_ROLE</p>
                      <p className="mb-8 font-medium leading-relaxed">{item.description}</p>

                      <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#FF5722]">&gt; EXECUTION_LOG</p>
                      <ul className="mb-8 space-y-3">
                        {item.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-3 font-medium">
                            <span className="mt-1 text-[#39FF14] font-black text-lg leading-none">&gt;</span>
                            {h}
                          </li>
                        ))}
                      </ul>

                      {item.techStack && item.techStack.length > 0 && (
                        <>
                          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#FF5722]">&gt; TECH_STACK_USED</p>
                          <div className="flex flex-wrap gap-3">
                            {item.techStack.map((tech) => {
                              const icon = (si as Record<string, si.SimpleIcon>)[tech.simpleIcon];
                              return (
                                <div key={tech.name} className="flex items-center gap-2 border-4 border-[#1A1A1A] bg-[#F4F0EA] px-3 py-2 font-bold uppercase shadow-[4px_4px_0px_0px_#1A1A1A]">
                                  {icon && (
                                    <svg role="img" viewBox="0 0 24 24" className="h-5 w-5" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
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

        {/* --- Stack Section --- */}
        <section id="stack" className="mb-32">
           <div className="mb-12 border-b-8 border-[#1A1A1A] pb-4 flex items-center gap-4">
            <Cpu size={48} strokeWidth={2} />
            <h2 className="text-5xl font-black uppercase tracking-tighter">CURRENT_STACK</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
            {stack.map((item) => {
              const icon = (si as Record<string, si.SimpleIcon>)[item.simpleIcon];
              return (
                <div key={item.name} className="group flex flex-col items-center justify-center border-4 border-[#1A1A1A] bg-white p-6 shadow-[8px_8px_0px_0px_#1A1A1A] transition-all hover:-translate-y-2 hover:bg-[#FFD700] hover:shadow-[12px_12px_0px_0px_#1A1A1A]">
                  <div className="mb-4 text-[#1A1A1A] transition-transform group-hover:scale-125">
                    {icon && (
                      <svg role="img" viewBox="0 0 24 24" className="h-12 w-12" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
                        <path d={icon.path} />
                      </svg>
                    )}
                  </div>
                  <span className="mb-1 text-[10px] font-black uppercase tracking-widest text-[#FF5722]">{item.cat}</span>
                  <p className="text-center font-black uppercase">{item.name}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects" className="mb-32">
          <div className="mb-12 flex items-end justify-between border-b-8 border-[#1A1A1A] pb-4">
            <h2 className="text-5xl font-black uppercase tracking-tighter">PORTFOLIO.DIR</h2>
            <button className="flex items-center gap-2 border-4 border-[#1A1A1A] bg-[#39FF14] px-4 py-2 font-bold uppercase shadow-[4px_4px_0px_0px_#1A1A1A] transition-transform hover:-translate-y-1 active:translate-y-0 active:shadow-none">
              VIEW_ALL <ArrowUpRight size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {projects.map((proj) => (
              <a
                key={proj.name}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border-4 border-[#1A1A1A] bg-white shadow-[12px_12px_0px_0px_#1A1A1A] transition-transform hover:-translate-y-2 hover:shadow-[16px_16px_0px_0px_#1A1A1A]"
              >
                {/* Project Header Bar */}
                <div className="flex items-center gap-2 border-b-4 border-[#1A1A1A] bg-[#FF5722] px-4 py-3">
                  <div className="h-4 w-4 border-2 border-[#1A1A1A] bg-white"></div>
                  <div className="h-4 w-4 border-2 border-[#1A1A1A] bg-[#FFD700]"></div>
                  <div className="h-4 w-4 border-2 border-[#1A1A1A] bg-[#39FF14]"></div>
                </div>

                <div className="relative aspect-video w-full border-b-4 border-[#1A1A1A] bg-[#1A1A1A] overflow-hidden">
                   {proj.image ? (
                     <Image src={proj.image} alt={proj.name} fill className="object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                   ) : (
                     <div className="flex h-full w-full items-center justify-center text-[#39FF14]">
                        <Terminal size={80} strokeWidth={1} />
                     </div>
                   )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex items-start justify-between">
                    <h3 className="text-3xl font-black uppercase tracking-tight">{proj.name}</h3>
                    <div className="border-4 border-[#1A1A1A] bg-[#FFD700] p-2 transition-transform group-hover:rotate-12">
                      <ArrowUpRight size={24} strokeWidth={3} />
                    </div>
                  </div>
                  <p className="mb-6 flex-1 font-medium leading-relaxed">
                    {proj.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-4 border-t-4 border-dashed border-[#1A1A1A]">
                    {proj.tags.map((tag) => {
                      const icon = (si as Record<string, si.SimpleIcon>)[tag.simpleIcon];
                      return (
                        <div key={tag.name} className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-1 text-white">
                          {icon && (
                            <svg role="img" viewBox="0 0 24 24" className="h-4 w-4" fill={`#${icon.hex}`} xmlns="http://www.w3.org/2000/svg">
                              <path d={icon.path} />
                            </svg>
                          )}
                          <span className="text-xs font-bold uppercase">{tag.name}</span>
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
        <footer className="border-t-8 border-[#1A1A1A] bg-[#FFD700] p-8 shadow-[8px_8px_0px_0px_#1A1A1A]">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-center md:text-left">
               <div className="mb-2 flex items-center justify-center gap-3 md:justify-start">
                  <div className="flex h-10 w-10 items-center justify-center border-4 border-[#1A1A1A] bg-white">
                    <Image src="/logo.png" alt={profile.brandName} width={24} height={24} className="object-contain" />
                  </div>
                  <span className="text-2xl font-black uppercase">{profile.brandName}</span>
               </div>
               <p className="font-bold uppercase tracking-widest text-[#1A1A1A]">
                  &copy; {new Date().getFullYear()} // SYSTEM OVERRIDE BY {profile.name}
               </p>
            </div>

            <div className="flex flex-col items-center gap-6 md:items-end">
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
                      className="group flex h-14 w-14 items-center justify-center border-4 border-[#1A1A1A] bg-white shadow-[4px_4px_0px_0px_#1A1A1A] transition-all hover:-translate-y-1 hover:bg-[#39FF14] hover:shadow-[6px_6px_0px_0px_#1A1A1A] active:translate-y-0 active:shadow-none"
                    >
                      {isLinkedIn ? (
                        <Linkedin size={28} strokeWidth={2.5} className="text-[#1A1A1A]" />
                      ) : icon ? (
                        <svg role="img" viewBox="0 0 24 24" className="h-7 w-7 text-[#1A1A1A]" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                          <path d={icon.path} />
                        </svg>
                      ) : null}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;