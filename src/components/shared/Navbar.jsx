"use client";
import { useState } from "react";
import { Link, Button } from "@heroui/react";
import { MdOutlineFileDownload } from "react-icons/md";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
    { href: "/experiences", label: "Experiences" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/blogs", label: "Blogs" },
    { href: "/contact", label: "Contact" },
  ];

  const navLinks = (
    <>
      {links.map((link, index) => (
        <li key={index}>
          <Link
            href={link.href}
            className="block py-2 text-sm font-medium transition-all text-slate-300 "
          >
            {link.label}
          </Link>
        </li>
      ))}
    </>
  );
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/60 backdrop-blur-lg">
      <header className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Menu</span>
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
          <div>
            <p className="text-xl font-bold">
           
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Karim
              </span>
              <span className="text-foreground">.dev</span>{" "}
            </p>
          </div>
        </div>

        <ul className="hidden items-center gap-4 md:flex">{navLinks}</ul>

        <div>
          <Button className={'bg-blue-600'}>
            <MdOutlineFileDownload /> Resume
          </Button>
        </div>

        
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">{navLinks}</ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
