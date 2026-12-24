"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSectionTracker } from "@/hooks/useSectionTracker";
import { MobileDrawer } from "./MobileDrawer";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "expertise", label: "Expertise", href: "#expertise" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "ai-architecture", label: "AI Architecture", href: "#ai-architecture" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function smoothScrollTo(elementId: string) {
  const el = document.getElementById(elementId);
  if (!el) {
    if (typeof window !== "undefined") {
      window.location.href = `/#${elementId}`;
    }
    return;
  }
  const targetTop = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: "smooth",
  });
}

export function Navbar() {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const activeSection = useSectionTracker(
    navItems.map((item) => item.id),
    "hero"
  );

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      smoothScrollTo(targetId);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <Link
            href="/#hero"
            onClick={(e) => handleLinkClick(e, "#hero")}
            className="flex items-center gap-2 group font-mono font-bold text-white tracking-wider text-base sm:text-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 rounded-md px-1 py-0.5"
            aria-label="Portfolio Home"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
            <span>DEV.SYS</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center space-x-1 lg:space-x-2"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                    isActive
                      ? "text-emerald-400 bg-emerald-500/10 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open main menu"
              aria-expanded={mobileDrawerOpen}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        navItems={navItems}
        activeSection={activeSection}
        onSelect={(id: string) => {
          smoothScrollTo(id);
        }}
      />
    </header>
  );
}
