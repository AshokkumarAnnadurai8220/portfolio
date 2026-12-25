import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Expertise, SKILL_DOMAINS } from "@/components/sections/Expertise";

describe("Expertise Component", () => {
  it("renders the technical expertise section heading", () => {
    render(<Expertise />);
    expect(screen.getByRole("heading", { level: 2, name: /Technical Expertise/i })).toBeInTheDocument();
  });

  it("groups technical skills into the required distinct technology domains", () => {
    render(<Expertise />);
    const expectedDomains = ["Frontend", "Backend", "AI", "Data", "Cloud/DevOps", "Architecture"];
    expectedDomains.forEach((domain) => {
      expect(screen.getByRole("heading", { level: 3, name: domain })).toBeInTheDocument();
      const testId = `domain-${domain.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
      expect(screen.getByTestId(testId)).toBeInTheDocument();
    });
  });

  it("renders technical skills as tags for each domain", () => {
    render(<Expertise />);
    const skillTags = screen.getAllByTestId(/^skill-tag-/);
    expect(skillTags.length).toBeGreaterThanOrEqual(20);

    SKILL_DOMAINS.forEach((domain) => {
      domain.skills.forEach((skill) => {
        expect(screen.getByText(skill)).toBeInTheDocument();
      });
    });
  });

  it("displays an icon or visual indicator for each domain", () => {
    render(<Expertise />);
    const expectedDomains = ["Frontend", "Backend", "AI", "Data", "Cloud/DevOps", "Architecture"];
    expectedDomains.forEach((domain) => {
      expect(screen.getByLabelText(`${domain} icon`)).toBeInTheDocument();
    });
  });
});
