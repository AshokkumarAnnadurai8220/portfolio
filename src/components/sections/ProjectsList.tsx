import React from "react";
import Link from "next/link";
import { PROJECTS } from "@/content/projects/data";
import { Badge } from "@/components/case-study/Badge";

export function ProjectsList() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="border-t border-slate-800/80 py-20 px-4"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Featured Case Studies</h2>
            <p className="mt-2 text-slate-400">
              Real-world systems with verified metrics, architectural decisions, and production rigor.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-slate-700"
            >
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.features.map((f) => (
                    <Badge key={f.name} status={f.status} label={f.name} />
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{project.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center text-sm font-medium text-emerald-400 hover:text-emerald-300"
                >
                  Read Detailed Case Study →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
