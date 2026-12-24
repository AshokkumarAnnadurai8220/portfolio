"use client";

import React, { useMemo, useState } from "react";
import { useSectionTracker } from "@/hooks/useSectionTracker";
import { MobileDrawer, NavItem } from "./MobileDrawer";

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "ai-architecture", label: "AI Engineering" },
  { id: "contact", label: "Contact" },
];

export function smoothScrollTo(elementId: string) {
  const el = document.getElementById(elementId);
  if (!el) {
    if (typeof window !== "undefined") {
      window.location.href = `/#${elementId}`;
    }
    return;
  }
  const navHeight = 72;
  const targetTop = el.getBoundingClientRect().top + window.scrollY - navHeight;
  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: "smooth",
  });
}

export function Navbar({ navItems = DEFAULT_NAV_ITEMS }: { navItems?: NavItem[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => navItems.map((n) => n.id), [navItems]);
  const activeSection = useSectionTracker(sectionIds, sectionIds[0]);

  const handleNavClick = (id: string) => {
    smoothScrollTo(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0b0f19]/80 backdrop-blur-md border-b border-white/10 h-16 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("hero");
            }}
            className="text-lg font-bold tracking-tight text-white hover:text-blue-400 transition-colors"
          >
            Portfolio<span className="text-blue-500">.</span>
          </a>

          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-500/10 text-blue-400 font-semibold"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Open main menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileOpen}
        navItems={navItems}
        activeSection={activeSection}
        onClose={() => setMobileOpen(false)}
        onSelect={handleNavClick}
      />
    </>
  );
}
