import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AIArchitecture } from "@/components/sections/AIArchitecture";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";

describe("ArchitectureDiagram Component", () => {
  it("renders labeled SVG architecture diagram spanning user to response", () => {
    render(<ArchitectureDiagram />);
    expect(screen.getByTestId("ai-architecture-diagram")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /AI and Agent Engineering Architecture Diagram/i })).toBeInTheDocument();
    const expectedNodes = ["user", "frontend", "backend", "orchestration", "llm", "data", "response"];
    expectedNodes.forEach((id) => {
      expect(screen.getByTestId(`node-${id}`)).toBeInTheDocument();
    });
  });

  it("provides clear visual distinction between production and conceptual demonstrations", () => {
    render(<ArchitectureDiagram />);
    expect(screen.getByTestId("legend-production")).toHaveTextContent(/Production/i);
    expect(screen.getByTestId("legend-conceptual")).toHaveTextContent(/Conceptual Demo/i);
    expect(screen.getByTestId("node-user")).toHaveTextContent(/PROD/i);
    expect(screen.getByTestId("node-llm")).toHaveTextContent(/DEMO/i);
  });
});

describe("AIArchitecture Section", () => {
  it("renders section heading and overview covering LLM integrations and RAG", () => {
    render(<AIArchitecture />);
    expect(
      screen.getByRole("heading", { level: 2, name: /AI & Agent Engineering Architecture/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/LLM integrations, RAG pipelines, autonomous agent orchestration/i)).toBeInTheDocument();
  });

  it("covers security and guardrails explanatory text", () => {
    render(<AIArchitecture />);
    const sec = screen.getByTestId("explanation-security");
    expect(sec).toBeInTheDocument();
    expect(sec).toHaveTextContent(/Security & Guardrails/i);
    expect(sec).toHaveTextContent(/prompt injection defenses/i);
  });

  it("covers prompt design explanatory text", () => {
    render(<AIArchitecture />);
    const prompt = screen.getByTestId("explanation-prompt-design");
    expect(prompt).toBeInTheDocument();
    expect(prompt).toHaveTextContent(/Prompt Design & RAG/i);
    expect(prompt).toHaveTextContent(/retrieval-augmented generation/i);
  });

  it("covers human-in-the-loop validation explanatory text", () => {
    render(<AIArchitecture />);
    const hitl = screen.getByTestId("explanation-hitl");
    expect(hitl).toBeInTheDocument();
    expect(hitl).toHaveTextContent(/Human-in-the-Loop Validation/i);
    expect(hitl).toHaveTextContent(/human-in-the-loop review checkpoints/i);
  });
});
