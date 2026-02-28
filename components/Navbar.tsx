"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import portfolioData from "@/lib/data.json";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Stack",      href: "#stack" },
  { label: "Projects",   href: "#projects" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-zinc-200 shadow-sm py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg overflow-hidden transition-transform group-hover:scale-110 flex items-center justify-center">
            <Image
              src="/logo.png"
              alt={portfolioData.profile.brandName}
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-bold tracking-tighter text-zinc-900 text-lg">
            {portfolioData.profile.brandName}
          </span>
        </Link>

        {/* Pill nav */}
        <div className="hidden md:flex items-center gap-1 bg-zinc-100/70 border border-zinc-200 p-1 rounded-full">
          {navLinks.map(({ label, href }) => (
            <button
              key={label}
              onClick={() => handleNav(href)}
              className="px-4 py-1.5 text-xs font-semibold text-zinc-600 rounded-full hover:bg-white hover:text-zinc-900 hover:shadow-sm transition-all"
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <a
          href={`mailto:${portfolioData.socials.find((s) => s.label === "GitHub")?.href ?? "#"}`}
          className="hidden sm:flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-zinc-700 transition-all shadow-md"
        >
          <Mail size={13} />
          Contact
        </a>
      </div>
    </nav>
  );
}