import React from "react";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function AIArchitecture() {
  return (
    <section id="ai-architecture" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-2">
          System Architecture
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          AI &amp; Agent Engineering Architecture
        </h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl">
          A blueprint explaining LLM integrations, RAG pipelines, autonomous agent orchestration,
          and multi-agent workflows built for enterprise resilience and measurable accuracy.
        </p>
      </div>

      {/* Illustrative Architecture Diagram */}
      <div className="mb-14">
        <ArchitectureDiagram />
      </div>

      {/* Explanatory Deep Dive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          data-testid="explanation-security"
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm"
        >
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 font-bold text-sm">
            01
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Security &amp; Guardrails</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Multi-tier boundary enforcement with input sanitization, prompt injection defenses,
            enterprise role-based access control (RBAC), and red-teaming output validators before tool dispatch.
          </p>
        </div>

        <div
          data-testid="explanation-prompt-design"
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm"
        >
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 font-bold text-sm">
            02
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Prompt Design &amp; RAG</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            Dynamic few-shot prompt construction paired with hybrid dense/sparse retrieval-augmented
            generation (RAG). Queries are contextualized, deduplicated, and ranked against high-dimensional enterprise embeddings.
          </p>
        </div>

        <div
          data-testid="explanation-hitl"
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm"
        >
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 font-bold text-sm">
            03
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Human-in-the-Loop Validation</h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            High-consequence tool calls trigger asynchronous human-in-the-loop review checkpoints.
            Domain operators inspect drafted actions, correct model drifts, and feed supervised fine-tuning loops.
          </p>
        </div>
      </div>
    </section>
  );
}
