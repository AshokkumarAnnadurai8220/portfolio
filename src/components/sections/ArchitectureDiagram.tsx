import React from "react";

export interface NodeItem {
  id: string;
  label: string;
  sub: string;
  tier: "production" | "conceptual";
}

const NODES: NodeItem[] = [
  { id: "user", label: "User", sub: "Prompt & Context", tier: "production" },
  { id: "frontend", label: "Frontend", sub: "Streaming UI & State", tier: "production" },
  { id: "backend", label: "Backend API", sub: "Auth & Rate Limit", tier: "production" },
  { id: "orchestration", label: "AI Orchestration", sub: "Agent Loop / Routing", tier: "production" },
  { id: "llm", label: "LLM & Tools", sub: "Function Calling", tier: "conceptual" },
  { id: "data", label: "Enterprise Data", sub: "Vector Store / RAG", tier: "production" },
  { id: "response", label: "Response & Guard", sub: "Validation / Feedback", tier: "production" },
];

export function ArchitectureDiagram() {
  return (
    <div
      data-testid="ai-architecture-diagram"
      className="w-full rounded-xl border border-slate-700/60 bg-slate-950/80 p-4 md:p-6 shadow-2xl backdrop-blur-sm"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <span className="text-xs font-semibold tracking-wider uppercase text-slate-400">
          Execution Flow: User → Response
        </span>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5" data-testid="legend-production">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/20" />
            <span className="text-emerald-300 font-medium">Production Runtime</span>
          </div>
          <div className="flex items-center gap-1.5" data-testid="legend-conceptual">
            <span className="h-2.5 w-2.5 rounded-full border border-dashed border-sky-400 bg-sky-400/20 ring-2 ring-sky-400/20" />
            <span className="text-sky-300 font-medium">Conceptual Demo</span>
          </div>
        </div>
      </div>

      {/* Responsive SVG Flow */}
      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox="0 0 1050 140"
          className="min-w-[760px] w-full h-auto text-slate-200"
          role="img"
          aria-label="AI and Agent Engineering Architecture Diagram"
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
            </marker>
          </defs>

          {NODES.map((node, i) => {
            const x = 20 + i * 148;
            const y = 20;
            const isProd = node.tier === "production";
            const strokeColor = isProd ? "#10b981" : "#38bdf8";
            const strokeDash = isProd ? "none" : "4 4";
            const badgeBg = isProd ? "#064e3b" : "#0c4a6e";
            const badgeText = isProd ? "#34d399" : "#38bdf8";

            return (
              <g key={node.id} data-testid={`node-${node.id}`} className="transition-all hover:opacity-90">
                <rect
                  x={x}
                  y={y}
                  width="122"
                  height="96"
                  rx="10"
                  fill="#0f172a"
                  stroke={strokeColor}
                  strokeWidth="1.5"
                  strokeDasharray={strokeDash}
                />
                <rect x={x + 8} y={y + 8} width="48" height="14" rx="3" fill={badgeBg} />
                <text x={x + 32} y={y + 18} textAnchor="middle" fill={badgeText} fontSize="8" fontWeight="600">
                  {isProd ? "PROD" : "DEMO"}
                </text>
                <text x={x + 61} y={y + 44} textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">
                  {node.label}
                </text>
                <text x={x + 61} y={y + 64} textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  {node.sub}
                </text>

                {i < NODES.length - 1 && (
                  <path
                    d={`M ${x + 122} ${y + 48} L ${x + 144} ${y + 48}`}
                    stroke="#64748b"
                    strokeWidth="1.75"
                    markerEnd="url(#arrow)"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
