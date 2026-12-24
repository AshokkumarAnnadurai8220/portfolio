import React from "react";

export interface DomainSkills {
  domain: string;
  icon: React.ReactNode;
  skills: string[];
}

export const SKILL_DOMAINS: DomainSkills[] = [
  {
    domain: "Frontend",
    icon: (
      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "State Management", "Responsive UI"],
  },
  {
    domain: "Backend",
    icon: (
      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    skills: ["Node.js", "Python", "Go", "REST APIs", "GraphQL", "Microservices"],
  },
  {
    domain: "AI",
    icon: (
      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    skills: ["LLMs", "LangChain", "LlamaIndex", "RAG Pipelines", "Multi-Agent Systems", "Prompt Engineering"],
  },
  {
    domain: "Data",
    icon: (
      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    skills: ["PostgreSQL", "Redis", "Vector Databases", "Kafka", "Data Modeling", "ETL Pipelines"],
  },
  {
    domain: "Cloud/DevOps",
    icon: (
      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Linux"],
  },
  {
    domain: "Architecture",
    icon: (
      <svg className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    skills: ["Distributed Systems", "System Design", "Event-Driven", "High Availability", "API Gateways", "Security & Auth"],
  },
];

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-label="Expertise"
      className="border-t border-slate-800/80 py-20 px-4"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Technical Expertise</h2>
        <p className="mt-3 text-slate-400">
          Core competencies grouped across distinct technology domains with hands-on production expertise.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_DOMAINS.map((area) => {
            const domainKey = area.domain.toLowerCase().replace(/[^a-z0-9]/g, "-");
            return (
              <div
                key={area.domain}
                data-testid={`domain-${domainKey}`}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      data-testid={`skill-tag-icon-${domainKey}`}
                      className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                      aria-label={`${area.domain} icon`}
                    >
                      {area.icon}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{area.domain}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {area.skills.map((skill) => (
                      <span
                        key={skill}
                        data-testid={`skill-tag-${skill.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                        className="rounded-md border border-slate-700/60 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
