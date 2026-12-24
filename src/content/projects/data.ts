import { ProjectCaseStudy } from "@/types/project";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "enterprise-rag-assistant",
    title: "Enterprise Multi-Agent RAG Assistant: Enterprise Knowledge Retrieval Engine",
    tagline: "Scalable hybrid RAG search across 2M+ enterprise documents with sub-second p95 latency.",
    businessContext:
      "Enterprise support and legal teams spent an estimated 14 hours per week manually retrieving compliance policies across fragmented internal wikis and SharePoint repositories.",
    engineerContribution:
      "Designed and implemented the core retrieval pipeline, chunking strategies, reranking layer, and hybrid semantic-lexical search orchestrator.",
    technicalDecisions: [
      "Selected Qdrant vector database over Pinecone for self-hosted data isolation and GDPR compliance.",
      "Implemented reciprocal rank fusion (RRF) combining BM25 keyword search with dense embeddings to balance precision on technical acronyms.",
      "Adopted streaming response architecture with Server-Sent Events to minimize perceived user latency."
    ],
    architectureOverview:
      "Stateless ingestion workers parse incoming PDFs into normalized markdown chunks. Chunk vectors are indexed in Qdrant with HNSW graphs while metadata is stored in PostgreSQL. Query orchestrator performs semantic expansion, dual retrieval, Cohere reranking, and passes context to an audited LLM gateway.",
    challengesAndSolutions: [
      {
        challenge: "Hallucinated citations during policy cross-referencing.",
        solution: "Enforced strict quote-grounding validation and rejected output tokens lacking verbatim matches in the retrieved chunk metadata."
      },
      {
        challenge: "Embedding drift on internal product vocabulary updates.",
        solution: "Configured automated fine-tuning validation runs on curated gold-standard test suites before rolling out new embedding models."
      }
    ],
    implementationDetails: [
      "Custom LangChain-independent Python asyncio pipeline for deterministic execution flow.",
      "Redis token bucket rate limiter protecting downstream LLM provider limits.",
      "OpenTelemetry distributed tracing instrumented on each retrieval and generation stage."
    ],
    features: [
      {
        name: "Dual Retrieval (Hybrid BM25 + Dense)",
        description: "Production search query layer combining sparse keyword and vector similarity.",
        status: "production"
      },
      {
        name: "Verified Inline Source Citation",
        description: "Direct chunk verification highlighting exact source passages.",
        status: "production"
      },
      {
        name: "Autonomous Multi-Hop Agent Reasoning",
        description: "Experimental ReAct loop breaking complex questions into dependent sub-queries.",
        status: "experimental"
      }
    ],
    verifiedOutcomes: [
      {
        label: "Query Retrieval Latency (p95)",
        value: "380ms",
        source: "Datadog production APM telemetry (Q2 2024)"
      },
      {
        label: "Time Spent Finding Policy Documents",
        value: "-68%",
        source: "Internal survey of 120 compliance analysts"
      }
    ],
    confidentialityNote: "Customer names, proprietary schema identifiers, and internal endpoints have been anonymized in accordance with NDA guidelines.",
    technologies: ["Next.js", "Python", "FastAPI", "Qdrant", "PostgreSQL", "OpenTelemetry"]
  },
  {
    slug: "realtime-observability-mesh",
    title: "High-Throughput Telemetry Event Mesh",
    tagline: "Event processing pipeline processing 85k events/sec with resilient backpressure handling.",
    businessContext:
      "Rapid user growth caused telemetry bottlenecks, resulting in delayed alerts and dropped diagnostic events during regional traffic spikes.",
    engineerContribution:
      "Led migration from monolithic ingestion service to a partitioned Kafka pipeline with dead-letter queue recovery and dynamic auto-scaling workers.",
    technicalDecisions: [
      "Employed Apache Kafka partition key hashing based on customer tenant ID to guarantee order per tenant.",
      "Implemented Rust-based edge ingestion proxy to reduce memory footprint by 75% compared to Node.js proxy."
    ],
    architectureOverview:
      "Edge ingress filters non-compliant payloads before forwarding valid metrics to Kafka cluster partitions. Consumers batch records into ClickHouse for analytical aggregations and Redis for real-time alerting anomalies.",
    challengesAndSolutions: [
      {
        challenge: "Traffic bursts creating Kafka consumer rebalancing storms.",
        solution: "Tuned cooperative sticky assignors and increased session timeouts to eliminate cascade disconnections."
      }
    ],
    implementationDetails: [
      "Rust edge ingress worker with zero-copy JSON parsing using serde.",
      "ClickHouse materialized views computed continuously over rolling 5-minute intervals."
    ],
    features: [
      {
        name: "Tenant-Isolated Ingestion Queue",
        description: "Hard limits preventing noisy-neighbor degradation across accounts.",
        status: "production"
      },
      {
        name: "Automated Root-Cause Synthesizer",
        description: "Experimental local LLM summarizer grouping correlated alerts into natural language summaries.",
        status: "experimental"
      }
    ],
    verifiedOutcomes: [
      {
        label: "Peak Ingestion Throughput",
        value: "85,000 / sec",
        source: "Prometheus cluster metrics during Black Friday traffic"
      },
      {
        label: "Mean Time to Detect (MTTD)",
        value: "42 seconds",
        source: "PagerDuty incident response post-mortem audit"
      }
    ],
    confidentialityNote: "Metrics and architecture are presented from verified production telemetry with confidential organization identifiers scrubbed.",
    technologies: ["Rust", "Apache Kafka", "ClickHouse", "Go", "Kubernetes", "Prometheus"]
  }
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
