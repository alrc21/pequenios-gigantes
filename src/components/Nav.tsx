"use client";

import { useEffect, useState } from "react";
import { nav, school } from "@/lib/content";
import { Logo } from "./Logo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key closes the drawer
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Body scroll lock while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream-50/92 backdrop-blur-md border-b border-ink/8 shadow-soft"
          : "bg-cream-50/55 backdrop-blur-sm"
      }`}
    >
      <div className="container-page flex items-center justify-between h-16 md:h-20">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-ink hover:text-walnut transition-colors"
          aria-label={school.name}
        >
          <Logo className="h-7 w-7 md:h-8 md:w-8" />
          <span className="font-display text-base md:text-lg tracking-tight font-medium">
            {school.name}
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {nav.slice(0, -1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink hover:text-walnut transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-walnut transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contacto"
            className="text-sm font-medium text-cream-50 bg-ink hover:bg-walnut transition-colors px-5 py-2.5 rounded-full"
          >
            Visítanos
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-3 -mr-3 text-ink rounded-full hover:bg-ink/5 transition-colors"
          aria-label="Menú"
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 22 22" fill="none">
            <path
              d={open ? "M4 4 L18 18 M18 4 L4 18" : "M3 7 H19 M3 15 H19"}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Backdrop — covers everything below the header bar */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`lg:hidden fixed top-16 md:top-20 inset-x-0 bottom-0 z-40 bg-ink/20 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile drawer */}
      <div
        className={`lg:hidden relative z-50 overflow-hidden transition-all duration-400 bg-cream-50 border-b border-ink/5 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="container-page flex flex-col py-6 gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base text-ink-soft hover:text-ink border-b border-ink/5 last:border-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
