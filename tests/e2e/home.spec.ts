import { test, expect } from "@playwright/test";

test.describe("Home Page Integration & Sections", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders all core portfolio sections", async ({ page }) => {
    const sectionIds = [
      "hero",
      "about",
      "expertise",
      "projects",
      "experience",
      "ai-architecture",
      "contact",
    ];

    for (const id of sectionIds) {
      const section = page.locator(`section#${id}`);
      await expect(section).toBeVisible();
    }
  });

  test("renders Hero value proposition with name, FDE designation, and CTAs", async ({ page }) => {
    await expect(page.locator('[data-testid="hero-name"]')).toHaveText("Alex Morgan");
    await expect(page.locator('[data-testid="fde-designation"]')).toContainText("Forward Deployed Engineer (FDE)");
    await expect(page.locator("h1")).toContainText("Architecting Enterprise AI Agents");

    const primaryCta = page.locator('[data-testid="hero-primary-cta"]');
    await expect(primaryCta).toHaveText("View My Work");
    await expect(primaryCta).toHaveAttribute("href", "#projects");

    const secondaryCta = page.locator('[data-testid="hero-secondary-cta"]');
    await expect(secondaryCta).toHaveText("Let's Connect");
    await expect(secondaryCta).toHaveAttribute("href", "#contact");

    const resumeCta = page.locator('[data-testid="hero-resume-cta"]');
    await expect(resumeCta).toHaveAttribute("href", "/resume.pdf");
    await expect(resumeCta).toHaveAttribute("download");
  });

  test("primary CTA navigates to projects section", async ({ page }) => {
    const primaryCta = page.locator('[data-testid="hero-primary-cta"]');
    await primaryCta.click();
    await expect(page).toHaveURL(/#projects/);
    const projectsSection = page.locator("section#projects");
    await expect(projectsSection).toBeInViewport();
  });

  test("secondary CTA navigates to contact section", async ({ page }) => {
    const secondaryCta = page.locator('[data-testid="hero-secondary-cta"]');
    await secondaryCta.click();
    await expect(page).toHaveURL(/#contact/);
    const contactSection = page.locator("section#contact");
    await expect(contactSection).toBeInViewport();
  });

  test("Expertise section displays distinct technical domains with icons and skill tags", async ({ page }) => {
    const domains = ["Frontend", "Backend", "AI", "Data", "Cloud/DevOps", "Architecture"];
    for (const domain of domains) {
      const heading = page.getByRole("heading", { level: 3, name: domain });
      await expect(heading).toBeVisible();
      const domainSection = heading.locator("..");
      await expect(domainSection.locator('[data-testid^="skill-tag-"]').first()).toBeVisible();
    }
  });

  test("Experience section displays timeline and SignaTech 4+ years role", async ({ page }) => {
    await expect(page.locator('[data-testid="experience-summary"]')).toContainText("4+ years");
    const signatechRole = page.locator('[data-testid="experience-item-signatech"]');
    await expect(signatechRole).toBeVisible();
    await expect(signatechRole).toContainText("SignaTech");
    await expect(signatechRole).toContainText("Software Engineer");
    await expect(page.locator('[data-testid="experience-duration-signatech"]')).toHaveText("4+ years");
    await expect(signatechRole.locator("ul > li").first()).toBeVisible();
  });

  test("displays featured projects with navigation link to dedicated case study", async ({ page }) => {
    const projectLink = page.locator('a[href="/projects/enterprise-rag-assistant"]').first();
    await expect(projectLink).toBeVisible();
    await projectLink.click();
    await expect(page).toHaveURL("/projects/enterprise-rag-assistant");
    await expect(page.locator("h1")).toContainText("Enterprise Knowledge Retrieval Engine");
  });
});
