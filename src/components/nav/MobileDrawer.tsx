"use client";

import React, { useEffect } from "react";

export interface NavItem {
  id: string;
  label: string;
}

interface MobileDrawerProps {
  isOpen: boolean;
  navItems: NavItem[];
  activeSection: string;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export function MobileDrawer({
  isOpen,
  navItems,
  activeSection,
  onClose,
  onSelect,
}: MobileDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 md:hidden flex"
    >
      <div
        data-testid="drawer-backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div className="relative ml-auto h-full w-64 max-w-full bg-[#0d1322] border-l border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <span className="text-sm font-semibold text-slate-300">Navigation</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-1 rounded text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(item.id);
                  onClose();
                }}
                className={`px-3 py-2 rounded text-base font-medium transition-colors ${
                  isActive
                    ? "bg-blue-600/20 text-blue-400 font-semibold border-l-2 border-blue-500"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
