import React from "react";

const EXPERTISE_AREAS = [
  {
    title: "AI & Agentic Systems",
    skills: ["LangChain", "LlamaIndex", "Semantic Kernel", "ReAct / Multi-agent", "Function Calling", "Guardrails"],
  },
  {
    title: "Distributed Systems & Cloud",
    skills: ["Kubernetes", "AWS / GCP", "Kafka / Event-Driven", "Docker", "Terraform", "PostgreSQL / Redis"],
  },
  {
    title: "Vector Search & Retrieval",
    skills: ["Pinecone", "Qdrant", "Hybrid Search", "BM25 Re-ranking", "Embedding Fine-tuning", "Chunking Strategies"],
  },
];

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-label="Expertise"
      className="border-t border-slate-800/80 py-20 px-4"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Technical Expertise</h2>
        <p className="mt-3 text-slate-400">
          Core competencies spanning modern AI agent design, scalable infrastructure, and vector information retrieval.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXPERTISE_AREAS.map((area) => (
            <div key={area.title} className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
              <h3 className="text-lg font-semibold text-white">{area.title}</h3>
              <ul className="mt-4 space-y-2">
                {area.skills.map((skill) => (
                  <li key={skill} className="flex items-center text-sm text-slate-300">
                    <span className="mr-2 text-emerald-400">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
