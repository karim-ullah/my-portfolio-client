"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { MdOutlineFileDownload } from "react-icons/md";
import { navLinks, profile } from "@/data/portfolio";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= 120
      );

      if (current?.id) {
        setActiveSection(current.id);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        isScrolled
          ? "border-b border-white/10 bg-slate-950/90 shadow-lg shadow-slate-950/20 backdrop-blur-xl"
          : "border-b border-transparent bg-slate-950/60 backdrop-blur-md"
      }`}
      aria-label="Primary navigation"
    >
      <div className="container flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={handleNavClick}
          className="rounded-md text-xl font-bold text-white outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label="Karim.dev home"
        >
          <span className="text-sky-400">Karim</span>.dev
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium outline-none transition hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400 ${
                activeSection === link.id
                  ? "bg-white/10 text-white"
                  : "text-slate-300"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            as="a"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="h-10 rounded-lg bg-sky-500 px-4 font-semibold text-slate-950"
            startContent={<MdOutlineFileDownload aria-hidden="true" />}
          >
            Resume
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white outline-none transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-white/10 bg-slate-950/95 backdrop-blur-xl transition-[max-height,border-color] duration-200 md:hidden ${
          isMenuOpen ? "max-h-96 border-t" : "max-h-0 border-t-0"
        }`}
      >
        <div className="container flex flex-col gap-2 py-4">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={handleNavClick}
              className={`rounded-lg px-3 py-3 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-sky-400 ${
                activeSection === link.id
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <Button
            as="a"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="mt-2 h-11 rounded-lg bg-sky-500 font-semibold text-slate-950"
            startContent={<MdOutlineFileDownload aria-hidden="true" />}
          >
            Download Resume
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
