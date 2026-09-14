"use client";

import React, { useState } from "react";
import Link from "next/link";
import portfolioData from "@/lib/data.json";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = portfolioData;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileOpen(false);
      const targetId = href.replace("#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#fbf9f5]/80 backdrop-blur-xl border-b border-[#747878]/10 h-16 flex items-center">
      <div className="flex justify-between items-center w-full px-margin-edge max-w-container-max mx-auto">
        <Link
          className="font-headline-md text-xl md:text-2xl font-bold tracking-tighter text-[#000000] hover:text-[#b41d11] transition-colors"
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
        >
          {profile.name.toUpperCase()}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 items-center">
          <a
            className="text-[#b41d11] font-bold border-b-2 border-[#b41d11] font-body-md text-body-md"
            href="#hero"
            onClick={(e) => handleNav(e, "#hero")}
          >
            Pathways
          </a>
          <a
            className="text-[#444748] hover:text-[#000000] transition-colors font-body-md text-body-md"
            href="#projects"
            onClick={(e) => handleNav(e, "#projects")}
          >
            Gallery
          </a>
          <a
            className="text-[#444748] hover:text-[#000000] transition-colors font-body-md text-body-md"
            href="#experience"
            onClick={(e) => handleNav(e, "#experience")}
          >
            Chronicle
          </a>
          <a
            className="text-[#444748] hover:text-[#000000] transition-colors font-body-md text-body-md"
            href={`mailto:${profile.contactEmail}`}
          >
            Contact
          </a>
          {profile.resumeUrl && (
            <a
              className="text-[#444748] hover:text-[#000000] transition-colors font-body-md text-body-md"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
            </a>
          )}
          <a
            href={`mailto:${profile.contactEmail}`}
            className="bg-[#000000] text-[#ffffff] px-6 py-2 scale-95 active:scale-90 hover:bg-[#b41d11] transition-all font-label-sm text-label-sm uppercase tracking-widest inline-block"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-[#000000] p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#fbf9f5] border-b border-[#747878]/20 px-6 py-6 flex flex-col gap-5 shadow-xl">
          <a
            className="text-[#b41d11] font-bold text-lg font-body-md"
            href="#hero"
            onClick={(e) => handleNav(e, "#hero")}
          >
            Pathways
          </a>
          <a
            className="text-[#1b1c1a] hover:text-[#b41d11] font-bold text-lg font-body-md"
            href="#projects"
            onClick={(e) => handleNav(e, "#projects")}
          >
            Gallery
          </a>
          <a
            className="text-[#1b1c1a] hover:text-[#b41d11] font-bold text-lg font-body-md"
            href="#experience"
            onClick={(e) => handleNav(e, "#experience")}
          >
            Chronicle
          </a>
          <a
            className="text-[#1b1c1a] hover:text-[#b41d11] font-bold text-lg font-body-md"
            href={`mailto:${profile.contactEmail}`}
          >
            Contact
          </a>
          {profile.resumeUrl && (
            <a
              className="text-[#1b1c1a] hover:text-[#b41d11] font-bold text-lg font-body-md"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé
            </a>
          )}
          <a
            href={`mailto:${profile.contactEmail}`}
            className="bg-[#000000] text-[#ffffff] text-center py-3 font-label-sm text-label-sm uppercase tracking-widest hover:bg-[#b41d11] transition-colors mt-2"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}