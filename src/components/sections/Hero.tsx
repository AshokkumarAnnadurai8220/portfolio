import React from "react";

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 text-center"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        Available for AI & Architecture Engagements
      </div>
      <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
        Architecting Enterprise <span className="text-emerald-400">AI Agents</span> & Scalable Cloud Systems
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-300">
        Staff Software Engineer specializing in resilient multi-agent orchestration, RAG systems, and cloud infrastructure.
      </p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <a
          href="#projects"
          className="rounded-lg bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          View Case Studies
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-slate-700 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
