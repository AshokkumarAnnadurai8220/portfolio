import React from "react";

export function About() {
  return (
    <section
      id="about"
      aria-label="About"
      className="border-t border-slate-800/80 py-20 px-4"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">About Me</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          I am a systems and AI engineer with over a decade of hands-on experience designing distributed architectures, high-throughput microservices, and enterprise-grade generative AI platforms. My focus is delivering production-ready, observable, and cost-effective AI solutions with robust guardrails and human oversight.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="font-semibold text-emerald-400">Production First</h3>
            <p className="mt-2 text-sm text-slate-400">
              Moving beyond fragile demos to robust, observable systems with 99.9% uptime SLA.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="font-semibold text-emerald-400">Security & Privacy</h3>
            <p className="mt-2 text-sm text-slate-400">
              Strict PII redaction, air-gapped vector deployments, and human-in-the-loop audit gates.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="font-semibold text-emerald-400">Outcome Driven</h3>
            <p className="mt-2 text-sm text-slate-400">
              Measurable business outcomes backed by verifiable performance and latency metrics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
