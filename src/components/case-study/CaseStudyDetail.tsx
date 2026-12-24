import React from "react";
import Link from "next/link";
import { ProjectCaseStudy } from "@/types/project";
import { Badge } from "./Badge";

interface CaseStudyDetailProps {
  project: ProjectCaseStudy;
}

export function CaseStudyDetail({ project }: CaseStudyDetailProps) {
  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-slate-100">
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link
          href="/#projects"
          className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
        >
          &larr; Back to all projects
        </Link>
      </nav>

      <header className="border-b border-slate-800 pb-10">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
          {project.title}
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed">
          {project.tagline}
        </p>

        <div
          data-testid="confidentiality-notice"
          className="mt-6 rounded-lg bg-slate-900/80 border border-slate-800 p-4 text-xs text-slate-400"
        >
          <strong className="text-slate-300">Integrity & Confidentiality Notice:</strong>{" "}
          {project.confidentialityNote}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-12">
        <div className="lg:col-span-2 space-y-12">
          <section aria-labelledby="section-business-context">
            <h2 id="section-business-context" className="text-xl font-bold text-white mb-3">
              Business Context
            </h2>
            <p className="text-slate-300 leading-relaxed">{project.businessContext}</p>
          </section>

          <section aria-labelledby="section-engineer-contribution">
            <h2 id="section-engineer-contribution" className="text-xl font-bold text-white mb-3">
              Engineer&apos;s Actual Contribution
            </h2>
            <p className="text-slate-300 leading-relaxed">{project.engineerContribution}</p>
          </section>

          <section aria-labelledby="section-technical-decisions">
            <h2 id="section-technical-decisions" className="text-xl font-bold text-white mb-3">
              Technical Decisions & Trade-Offs
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              {project.technicalDecisions.map((decision, idx) => (
                <li key={idx}>{decision}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="section-architecture">
            <h2 id="section-architecture" className="text-xl font-bold text-white mb-3">
              Architecture & System Design
            </h2>
            <p className="text-slate-300 leading-relaxed">{project.architectureOverview}</p>
          </section>

          <section aria-labelledby="section-challenges">
            <h2 id="section-challenges" className="text-xl font-bold text-white mb-3">
              Challenges & Mitigations
            </h2>
            <div className="space-y-4">
              {project.challengesAndSolutions.map((item, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-slate-900 border border-slate-800">
                  <h3 className="font-semibold text-rose-400 text-sm mb-1">Challenge: {item.challenge}</h3>
                  <p className="text-sm text-slate-300">Mitigation: {item.solution}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="section-implementation">
            <h2 id="section-implementation" className="text-xl font-bold text-white mb-3">
              Implementation & Technical Depth
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              {project.implementationDetails.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-8">
          <section
            aria-labelledby="section-features"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800"
          >
            <h2 id="section-features" className="text-lg font-bold text-white mb-4">
              Feature Status Breakdown
            </h2>
            <ul className="space-y-4">
              {project.features.map((feature, idx) => (
                <li key={idx} className="border-b border-slate-800/80 pb-3 last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-medium text-slate-200 text-sm">{feature.name}</span>
                    <Badge status={feature.status} />
                  </div>
                  <p className="text-xs text-slate-400">{feature.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="section-outcomes"
            className="p-6 rounded-xl bg-slate-900 border border-slate-800"
          >
            <h2 id="section-outcomes" className="text-lg font-bold text-white mb-4">
              Verified Outcomes & Metrics
            </h2>
            <div className="space-y-4">
              {project.verifiedOutcomes.map((metric, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-950 border border-slate-800/60">
                  <div className="text-2xl font-bold text-cyan-400">{metric.value}</div>
                  <div className="text-sm text-slate-200 font-medium">{metric.label}</div>
                  <div className="text-xs text-slate-500 mt-1" data-testid="metric-source">
                    Source: {metric.source}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </article>
  );
}
