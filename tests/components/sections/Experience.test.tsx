import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Experience, EXPERIENCES } from "@/components/sections/Experience";

describe("Experience Component", () => {
  it("renders the experience section heading and 4+ years summary highlight", () => {
    render(<Experience />);
    expect(
      screen.getByRole("heading", { level: 2, name: /Professional Experience/i })
    ).toBeInTheDocument();
    expect(screen.getByTestId("experience-summary")).toHaveTextContent(/4\+ years/i);
  });

  it("renders chronological timeline containing all professional experiences", () => {
    render(<Experience />);
    const timeline = screen.getByTestId("experience-timeline");
    expect(timeline).toBeInTheDocument();

    EXPERIENCES.forEach((exp) => {
      expect(screen.getByTestId(`experience-item-${exp.id}`)).toBeInTheDocument();
      expect(screen.getByText(exp.company)).toBeInTheDocument();
      expect(screen.getByText(exp.period)).toBeInTheDocument();
    });
  });

  it("highlights SignaTech Software Engineer role with 4+ years experience", () => {
    render(<Experience />);
    const signatechItem = screen.getByTestId("experience-item-signatech");
    expect(signatechItem).toBeInTheDocument();
    expect(signatechRoleHeading(signatechItem)).toBe("Software Engineer");
    expect(signatechItem).toHaveTextContent("SignaTech");
    expect(screen.getByTestId("experience-duration-signatech")).toHaveTextContent("4+ years");
  });

  it("displays role responsibilities and verified achievements for experiences", () => {
    render(<Experience />);
    const respList = screen.getByTestId("responsibilities-signatech");
    const achList = screen.getByTestId("achievements-signatech");

    expect(respList).toBeInTheDocument();
    expect(achList).toBeInTheDocument();

    const signaTech = EXPERIENCES.find((e) => e.id === "signatech")!;
    signaTech.responsibilities.forEach((resp) => {
      expect(respList).toHaveTextContent(resp);
    });
    signaTech.achievements.forEach((ach) => {
      expect(achList).toHaveTextContent(ach);
    });
  });

  it("verifies all dates and titles follow publication standards", () => {
    render(<Experience />);
    EXPERIENCES.forEach((exp) => {
      // Role title format: verified non-empty string with capitalized words
      expect(exp.role).toMatch(/^[A-Z][a-zA-Z\s/-]+$/);
      expect(screen.getByRole("heading", { level: 3, name: exp.role })).toBeInTheDocument();

      // Period format: "YYYY — Present" or "YYYY — YYYY" with en-dash
      expect(exp.period).toMatch(/^\d{4}\s*[—–-]\s*(\d{4}|Present)$/);
      expect(screen.getByText(exp.period)).toBeInTheDocument();

      // Company name verified
      expect(exp.company).toBeTruthy();
      expect(screen.getByText(exp.company)).toBeInTheDocument();
    });
  });
});

function signatechRoleHeading(element: HTMLElement): string {
  const h3 = element.querySelector("h3");
  return h3 ? h3.textContent || "" : "";
}
