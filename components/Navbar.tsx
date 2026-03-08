"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Mail, Menu, X, Sun, Moon } from "lucide-react";
import portfolioData from "@/lib/data.json";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { label: "SYS.EXPERIENCE", href: "#experience" },
  { label: "TECH.STACK", href: "#stack" },
  { label: "PORTFOLIO.DIR", href: "#projects" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          backgroundColor: "var(--bg)",
          borderBottomColor: scrolled ? "var(--border)" : "transparent",
          boxShadow: scrolled ? "0px 8px 0px 0px var(--shadow)" : "none",
        }}
        className={`fixed inset-x-0 top-0 z-50 font-mono border-b-[6px] transition-none ${scrolled ? "py-3" : "py-4"}`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6">

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3 transition-transform hover:-translate-y-1">
            <div
              style={{ borderColor: "var(--border)" }}
              className="bs-4 flex h-9 w-9 items-center justify-center border-4 bg-[#FFE66D] transition-all group-hover:bg-[#4ECDC4]"
            >
              <Image src="/logo.png" alt={portfolioData.profile.brandName} width={22} height={22} className="object-contain" />
            </div>
            <span style={{ color: "var(--text)" }} className="text-lg font-black uppercase tracking-tighter">
              {portfolioData.profile.brandName}_
            </span>
          </Link>

          {/* Desktop Nav */}
          <div
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            className="bs-4 hidden items-center gap-1 border-4 p-1 md:flex"
          >
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNav(e, href)}
                style={{ color: "var(--text)" }}
                className="border-2 border-transparent px-3 py-2 text-xs font-bold uppercase transition-colors hover:border-[var(--border)] hover:bg-[#4ECDC4] hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={theme === "dark" ? "Switch to Light" : "Switch to Dark"}
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--text)" }}
              className="bs-4 flex h-10 w-10 items-center justify-center border-4 transition-all hover:bg-[#FFE66D] hover:text-black"
            >
              {theme === "dark"
                ? <Sun size={18} strokeWidth={3} />
                : <Moon size={18} strokeWidth={3} />
              }
            </button>

            {/* Desktop CTA */}
            <a
              href={`mailto:${portfolioData.profile.contactEmail}`}
              style={{ borderColor: "var(--border)", backgroundColor: "#FF6B35" }}
              className="bs-4 hidden items-center gap-2 border-4 px-5 py-2 text-sm font-black uppercase text-white transition-all hover:-translate-y-1 hover:translate-x-1 active:translate-x-0 active:translate-y-0 active:shadow-none md:flex"
            >
              <Mail size={16} strokeWidth={3} />
              CONTACT
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--text)" }}
              className="bs-4 flex h-10 w-10 items-center justify-center border-4 transition-all hover:bg-[#4ECDC4] hover:text-white md:hidden"
            >
              {mobileOpen ? <X size={20} strokeWidth={3} /> : <Menu size={20} strokeWidth={3} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div
            style={{ borderTopColor: "var(--border)", backgroundColor: "var(--bg)" }}
            className="border-t-4 px-4 pb-4 pt-3 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleNav(e, href)}
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--text)" }}
                  className="bs-4 border-4 px-4 py-3 text-sm font-bold uppercase transition-colors hover:bg-[#4ECDC4] hover:text-white"
                >
                  {label}
                </a>
              ))}
              <a
                href={`mailto:${portfolioData.profile.contactEmail}`}
                style={{ borderColor: "var(--border)", backgroundColor: "#FF6B35" }}
                className="bs-4 mt-2 flex items-center justify-center gap-2 border-4 px-4 py-3 text-sm font-black uppercase text-white"
              >
                <Mail size={16} strokeWidth={3} />
                EXECUTE_CONTACT
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}