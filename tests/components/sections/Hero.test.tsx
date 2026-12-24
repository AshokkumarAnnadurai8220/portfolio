import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Hero } from "@/components/sections/Hero";

describe("Hero Component", () => {
  it("renders professional name and FDE designation", () => {
    render(<Hero />);
    expect(screen.getByTestId("hero-name")).toHaveTextContent("Alex Morgan");
    expect(screen.getByTestId("fde-designation")).toHaveTextContent(/Forward Deployed Engineer/i);
    expect(screen.getByTestId("fde-designation")).toHaveTextContent(/FDE/i);
  });

  it("renders the headline and concise value proposition introduction", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Architecting Enterprise AI Agents & Scalable Cloud Systems/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Forward Deployed Engineer specializing in resilient multi-agent orchestration/i)
    ).toBeInTheDocument();
  });

  it("renders a visual element or badge", () => {
    render(<Hero />);
    expect(screen.getByTestId("hero-visual")).toBeInTheDocument();
    expect(screen.getByTestId("hero-badge")).toBeInTheDocument();
  });

  it("renders primary CTA 'View My Work' that points to the projects section", () => {
    render(<Hero />);
    const primaryCta = screen.getByTestId("hero-primary-cta");
    expect(primaryCta).toBeInTheDocument();
    expect(primaryCta).toHaveTextContent("View My Work");
    expect(primaryCta).toHaveAttribute("href", "#projects");
  });

  it("renders secondary CTA 'Let\\'s Connect' that points to the contact section", () => {
    render(<Hero />);
    const secondaryCta = screen.getByTestId("hero-secondary-cta");
    expect(secondaryCta).toBeInTheDocument();
    expect(secondaryCta).toHaveTextContent("Let's Connect");
    expect(secondaryCta).toHaveAttribute("href", "#contact");
  });

  it("renders a secure resume download link with proper href, download, target, and rel attributes", () => {
    render(<Hero />);
    const resumeCta = screen.getByTestId("hero-resume-cta");
    expect(resumeCta).toBeInTheDocument();
    expect(resumeCta).toHaveTextContent("Download Resume");
    expect(resumeCta).toHaveAttribute("href", "/resume.pdf");
    expect(resumeCta).toHaveAttribute("download", "Alex_Morgan_Resume.pdf");
    expect(resumeCta).toHaveAttribute("target", "_blank");
    expect(resumeCta).toHaveAttribute("rel", "noopener noreferrer");
  });
});
