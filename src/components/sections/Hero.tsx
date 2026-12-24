import React from "react";

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 text-center"
    >
      <div
        data-testid="hero-badge"
        className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400 mb-4"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span data-testid="fde-designation">Forward Deployed Engineer (FDE)</span>
      </div>

      <div data-testid="hero-visual" className="relative mb-4">
        <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-1 shadow-lg shadow-emerald-500/20 mx-auto">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 text-xl font-bold text-white">
            AM
          </div>
        </div>
      </div>

      <div data-testid="hero-name" className="text-xl font-semibold text-slate-300">
        Alex Morgan
      </div>

      <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
        Architecting Enterprise <span className="text-emerald-400">AI Agents</span> &amp; Scalable Cloud Systems
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-slate-300">
        Forward Deployed Engineer specializing in resilient multi-agent orchestration, enterprise RAG systems, and production cloud infrastructure.
      </p>

      <div className="mt-8 flex flex-wrap gap-4 justify-center items-center">
        <a
          href="#projects"
          data-testid="hero-primary-cta"
          className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 shadow-md shadow-emerald-500/20"
        >
          View My Work
        </a>
        <a
          href="#contact"
          data-testid="hero-secondary-cta"
          className="rounded-lg border border-slate-700 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Let&apos;s Connect
        </a>
        <a
          href="/resume.pdf"
          download="Alex_Morgan_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="hero-resume-cta"
          className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Resume
        </a>
      </div>
    </section>
  );
}
