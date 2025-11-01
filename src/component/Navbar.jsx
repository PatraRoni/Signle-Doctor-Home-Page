import React, { useEffect, useState } from "react";
import { LogIn, Menu, X } from "lucide-react";

/**
 * Responsive MedConnect Navbar
 * - Mobile: hamburger menu slides down
 * - Desktop: centered links, login button on right
 * - Sticky header with subtle border
 * TailwindCSS required.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Brand */}
        <a href="#home" className="flex items-center gap-2 select-none">
          <StethoIcon className="h-8 w-8 text-gray-600" />
          <div className="leading-tight">
            <div className="text-[18px] tracking-[0.2em] text-gray-800 font-bruno-ace-sc">MEDI<span className="text-teal-700">NIVAA</span></div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-[16px] text-gray-600 hover:text-gray-900 transition inline-flex items-center gap-1"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <a
            href="#login"
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-teal-700 px-4 py-2 text-[16px] font-medium text-white shadow-sm transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-teal-600/40"
          >
            Log in
            <LogIn className="h-5 w-5" />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="inline-flex items-center justify-center md:hidden rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-600/40"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-96" : "max-h-0"}`}
        id="mobile-menu"
      >
        <nav className="px-4 sm:px-6 lg:px-8 pb-4">
          <ul className="flex flex-col divide-y divide-gray-100 rounded-lg border border-gray-100 bg-white shadow-sm">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="flex items-center justify-between px-4 py-3 text-[16px] text-gray-700 hover:bg-gray-50"
                  onClick={() => setOpen(false)}
                >
                  <span>{label}</span>
                </a>
              </li>
            ))}
            <li className="p-3">
              <a
                href="#login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-teal-700 px-4 py-2 text-[16px] font-medium text-white shadow-sm transition hover:opacity-95"
                onClick={() => setOpen(false)}
              >
                Log in
                <LogIn className="h-5 w-5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

function StethoIcon({ className = "" }) {
  // Simple stethoscope mark
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 3v4a4 4 0 0 0 8 0V3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 7c0 3.866 3.134 7 7 7h1a4 4 0 1 0 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="18" cy="10" r="1.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}