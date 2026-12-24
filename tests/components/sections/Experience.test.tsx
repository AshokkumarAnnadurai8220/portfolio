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
    expect(signatechItem).toHaveTextContent("SignaTech");
    expect(signatechItem).toHaveTextContent("Software Engineer");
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
});
