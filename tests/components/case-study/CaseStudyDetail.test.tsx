import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { CaseStudyDetail } from "@/components/case-study/CaseStudyDetail";
import { Badge } from "@/components/case-study/Badge";
import { PROJECTS } from "@/content/projects/data";

describe("Badge Component", () => {
  it("renders production badge styling and accessible indicator", () => {
    render(<Badge status="production" />);
    const badge = screen.getByTestId("badge-production");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent(/production/i);
  });

  it("renders experimental badge styling and accessible indicator", () => {
    render(<Badge status="experimental" />);
    const badge = screen.getByTestId("badge-experimental");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent(/experimental/i);
  });
});

describe("CaseStudyDetail Component", () => {
  const sampleProject = PROJECTS[0];

  it("renders dedicated project view with business context and actual contribution", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    expect(screen.getByRole("heading", { level: 1, name: sampleProject.title })).toBeInTheDocument();
    expect(screen.getByText(sampleProject.businessContext)).toBeInTheDocument();
    expect(screen.getByText(sampleProject.engineerContribution)).toBeInTheDocument();
  });

  it("renders confidentiality notice adhering to case study integrity rules", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    expect(screen.getByText(/Integrity & Confidentiality Notice:/i)).toBeInTheDocument();
    expect(screen.getByText(sampleProject.confidentialityNote)).toBeInTheDocument();
  });

  it("displays both production and experimental feature badges clearly", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    const prodBadges = screen.getAllByTestId("badge-production");
    const expBadges = screen.getAllByTestId("badge-experimental");
    expect(prodBadges.length).toBeGreaterThan(0);
    expect(expBadges.length).toBeGreaterThan(0);
  });

  it("displays verified outcomes with transparent metric sources", () => {
    render(<CaseStudyDetail project={sampleProject} />);
    sampleProject.verifiedOutcomes.forEach((outcome) => {
      expect(screen.getByText(outcome.value)).toBeInTheDocument();
      expect(screen.getByText(outcome.label)).toBeInTheDocument();
      expect(screen.getByText((content) => content.includes(outcome.source))).toBeInTheDocument();
    });
  });
});
