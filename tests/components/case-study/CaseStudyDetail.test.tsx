import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { CaseStudyDetail } from "@/components/case-study/CaseStudyDetail";
import { ProjectCaseStudy } from "@/types/project";

const sampleProject: ProjectCaseStudy = {
  slug: "test-project",
  title: "Test Case Study",
  tagline: "Headline description for test",
  businessContext: "Detailed business problem to solve.",
  engineerContribution: "Key architectural lead and implementation.",
  technicalDecisions: [
    "Choice of Rust: Zero-cost abstractions over slower compile times",
  ],
  architectureOverview: "High level diagram description.",
  challengesAndSolutions: [
    { challenge: "Cold starts", solution: "Provisioned concurrency" },
  ],
  implementationDetails: ["Engineered robust streaming endpoints."],
  verifiedOutcomes: [
    { label: "Latency Reduction", value: "45%", source: "CloudWatch Synthetics" },
  ],
  features: [
    { name: "Streaming pipeline", description: "Core data stream", status: "production" },
    { name: "Predictive caching", description: "ML cache layer", status: "experimental" },
  ],
  technologies: ["Rust", "TypeScript"],
  confidentialityNote: "Client proprietary data has been completely anonymized in accordance with NDA terms.",
};

describe("CaseStudyDetail Component", () => {
  it("renders all critical case study sections adhering to integrity guidelines", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    expect(screen.getByRole("heading", { level: 1, name: /Test Case Study/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Business Context/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Engineer's Actual Contribution/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Technical Decisions/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Verified Outcomes/i })).toBeInTheDocument();
  });

  it("displays confidentiality notice to adhere to case study integrity rules", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    const notice = screen.getByTestId("confidentiality-notice");
    expect(notice).toHaveTextContent(/anonymized/i);
    expect(notice).toHaveTextContent(/Integrity & Confidentiality Notice/i);
  });

  it("renders verified outcomes with attribution sources", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    expect(screen.getByText("Latency Reduction")).toBeInTheDocument();
    expect(screen.getByText("45%")).toBeInTheDocument();
    const source = screen.getByTestId("metric-source");
    expect(source).toHaveTextContent(/CloudWatch Synthetics/i);
  });

  it("visually distinguishes between production features and experimental prototypes", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    const prodBadges = screen.getAllByTestId("badge-production");
    const expBadges = screen.getAllByTestId("badge-experimental");
    expect(prodBadges.length).toBeGreaterThan(0);
    expect(expBadges.length).toBeGreaterThan(0);
    expect(prodBadges[0].className).toContain("emerald");
    expect(expBadges[0].className).toContain("amber");
    expect(prodBadges[0].className).not.toEqual(expBadges[0].className);
  });
});
