import React from "react";

const EXPERIENCES = [
  {
    role: "Principal AI Architect",
    company: "Enterprise Cloud Solutions",
    period: "2022 — Present",
    description: "Leading enterprise adoption of agentic LLM architectures, governance guardrails, and hybrid RAG search systems serving 5M+ daily queries.",
  },
  {
    role: "Staff Backend Engineer",
    company: "Distributed Data Systems",
    period: "2019 — 2022",
    description: "Engineered low-latency event processing pipelines with Kafka and Go, reducing query latency by 45% across multi-region clusters.",
  },
  {
    role: "Senior Software Engineer",
    company: "Fintech Platforms",
    period: "2016 — 2019",
    description: "Designed transactional banking microservices, SOC-2 compliant audit trails, and automated CI/CD container workflows.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="border-t border-slate-800/80 py-20 px-4"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Work Experience</h2>
        <div className="mt-8 space-y-8">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company} className="rounded-xl border border-slate-800 bg-slate-900/30 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                  <p className="text-sm text-emerald-400">{exp.company}</p>
                </div>
                <span className="mt-2 text-xs font-medium text-slate-400 sm:mt-0">{exp.period}</span>
              </div>
              <p className="mt-3 text-sm text-slate-300">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
