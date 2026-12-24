"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import portfolioData from "@/lib/data.json";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = portfolioData;

  const onBlog = usePathname().startsWith("/blog");
  const links = [
    { label: "Pathways", href: "/#hero" },
    { label: "Gallery", href: "/#projects" },
    { label: "Chronicle", href: "/#experience" },
    { label: "Reading", href: "/#reading" },
    { label: "Blog", href: "/blog", active: onBlog },
    { label: "Contact", href: `mailto:${profile.contactEmail}` },
    ...(profile.resumeUrl ? [{ label: "Résumé", href: profile.resumeUrl }] : []),
  ];

  const navigation = links.map(({ label, href, active }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setMobileOpen(false)}
      target={href === profile.resumeUrl ? "_blank" : undefined}
      className={`font-body-md transition-colors max-lg:font-bold max-lg:text-lg ${
        active ? "text-[#b41d11] font-bold lg:border-b-2" : "text-[#444748] hover:text-[#b41d11]"
      }`}
    >
      {label}
    </Link>
  ));

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#fbf9f5]/80 backdrop-blur-xl border-b border-[#747878]/10 h-16 flex items-center">
      <div className="flex justify-between items-center w-full px-margin-edge max-w-container-max mx-auto">
        <Link
          className="font-headline-md max-sm:!text-xl sm:whitespace-nowrap lg:max-xl:!text-2xl font-bold tracking-tighter text-[#000000] hover:text-[#b41d11] transition-colors"
          href="/#hero"
          onClick={() => setMobileOpen(false)}
        >
          {profile.name.toUpperCase()}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-4 xl:gap-9 items-center">
          {navigation}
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
          className="lg:hidden text-[#000000] p-2"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto left-0 w-full bg-[#fbf9f5] border-b border-[#747878]/20 px-6 py-6 flex flex-col gap-5 shadow-xl">
          {navigation}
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