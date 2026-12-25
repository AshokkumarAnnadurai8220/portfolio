import React from "react";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "signatech",
    role: "Software Engineer",
    company: "SignaTech",
    period: "2020 — Present",
    duration: "4+ years",
    location: "Remote / Hybrid",
    responsibilities: [
      "Architected and deployed full-stack web applications and scalable microservices.",
      "Engineered multi-agent AI orchestration workflows and RAG retrieval pipelines.",
      "Collaborated with cross-functional teams to define architecture and delivery roadmaps.",
    ],
    achievements: [
      "Reduced system query latency by 45% via distributed caching and database indexing.",
      "Maintained 99.9% uptime SLA across services handling 500K+ monthly active users.",
      "Delivered 15+ production releases on schedule with zero high-severity incidents.",
    ],
    skills: ["TypeScript", "React", "Node.js", "Python", "AWS", "PostgreSQL", "Docker"],
  },
  {
    id: "enterprise-cloud",
    role: "Associate Software Engineer",
    company: "Enterprise Cloud Solutions",
    period: "2019 — 2020",
    duration: "1 year",
    location: "San Francisco, CA",
    responsibilities: [
      "Developed modular REST APIs and frontend interfaces using React and Node.js.",
      "Implemented automated CI/CD deployment pipelines using Docker and GitHub Actions.",
    ],
    achievements: [
      "Reduced build and deployment cycle duration by 35% through containerized workflows.",
      "Resolved 100+ critical bug tickets with mean time to resolution under 24 hours.",
    ],
    skills: ["JavaScript", "React", "Express", "Docker", "Jest", "Git"],
  },
  {
    id: "distributed-systems-labs",
    role: "Junior Software Developer",
    company: "Distributed Systems Labs",
    period: "2018 — 2019",
    duration: "1 year",
    location: "Boston, MA",
    responsibilities: [
      "Built interactive UI components and wrote comprehensive unit and integration tests.",
      "Assisted senior engineers in relational schema design and query optimization.",
    ],
    achievements: [
      "Increased test coverage across client libraries from 62% to 89%.",
    ],
    skills: ["JavaScript", "HTML/CSS", "SQL", "Git", "REST APIs"],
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
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Career Timeline
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Professional Experience
            </h2>
          </div>
          <div
            data-testid="experience-summary"
            className="text-sm font-medium text-slate-400"
          >
            Highlighting{" "}
            <span className="font-semibold text-emerald-400">4+ years</span> of
            experience including SignaTech Software Engineer
          </div>
        </div>

        <div
          data-testid="experience-timeline"
          className="relative mt-12 space-y-8 pl-6 border-l-2 border-emerald-500/30 sm:pl-8"
        >
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              data-testid={`experience-item-${exp.id}`}
              className="relative group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-slate-700"
            >
              <div
                className="absolute -left-[31px] sm:-left-[39px] top-6 h-4 w-4 rounded-full border-2 border-emerald-400 bg-slate-950"
                aria-hidden="true"
              />

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold text-emerald-400">{exp.company}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{exp.location}</span>
                  </div>
                </div>
                <div className="mt-2 sm:mt-0 flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-400">{exp.period}</span>
                  <span
                    data-testid={`experience-duration-${exp.id}`}
                    className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20"
                  >
                    {exp.duration}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Responsibilities
                  </h4>
                  <ul
                    data-testid={`responsibilities-${exp.id}`}
                    className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-300"
                  >
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Verified Achievements
                  </h4>
                  <ul
                    data-testid={`achievements-${exp.id}`}
                    className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-300"
                  >
                    {exp.achievements.map((ach, idx) => (
                      <li key={idx}>{ach}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
