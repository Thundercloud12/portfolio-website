"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";
import portfolioData from "@/lib/data.json";

// Updated the labels to match the terminal aesthetic from the main page
const navLinks = [
  { label: "SYS.EXPERIENCE", href: "#experience" },
  { label: "TECH.STACK",     href: "#stack" },
  { label: "PORTFOLIO.DIR",  href: "#projects" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // A rigid snap feels more brutalist than a gradual fade
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault(); // Prevent standard jump
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 font-mono transition-none ${
        scrolled
          ? "border-b-[6px] border-[#1A1A1A] bg-[#F4F0EA] py-3 shadow-[0px_8px_0px_0px_#1A1A1A]"
          : "border-b-[6px] border-transparent bg-[#F4F0EA] py-5"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
        
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3 transition-transform hover:-translate-y-1">
          <div className="flex h-10 w-10 items-center justify-center border-4 border-[#1A1A1A] bg-[#FFD700] shadow-[4px_4px_0px_0px_#1A1A1A] transition-all group-hover:bg-[#39FF14] group-hover:shadow-[6px_6px_0px_0px_#1A1A1A]">
            <Image
              src="/logo.png"
              alt={portfolioData.profile.brandName}
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
          <span className="text-xl font-black uppercase tracking-tighter text-[#1A1A1A]">
            {portfolioData.profile.brandName}_
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 border-4 border-[#1A1A1A] bg-white p-1 shadow-[4px_4px_0px_0px_#1A1A1A] md:flex">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleNav(e, href)}
              className="border-2 border-transparent px-4 py-2 text-sm font-bold uppercase text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#39FF14]"
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href={`mailto:${portfolioData.socials.find((s) => s.label === "GitHub")?.href ?? "#"}`}
          className="hidden items-center gap-2 border-4 border-[#1A1A1A] bg-[#FF5722] px-6 py-2 text-sm font-black uppercase text-white shadow-[4px_4px_0px_0px_#1A1A1A] transition-all hover:-translate-y-1 hover:translate-x-1 hover:shadow-[6px_6px_0px_0px_#1A1A1A] active:translate-x-0 active:translate-y-0 active:shadow-none sm:flex"
        >
          <Mail size={16} strokeWidth={3} />
          EXECUTE_CONTACT
        </a>
      </div>
    </nav>
  );
}