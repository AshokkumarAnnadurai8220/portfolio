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

  test("displays featured projects with navigation link to dedicated case study", async ({ page }) => {
    const projectLink = page.locator('a[href="/projects/enterprise-rag-assistant"]').first();
    await expect(projectLink).toBeVisible();
    await projectLink.click();
    await expect(page).toHaveURL("/projects/enterprise-rag-assistant");
    await expect(page.locator("h1")).toContainText("Enterprise Multi-Agent RAG Assistant");
  });

  test("renders AI architecture diagram and explanatory cards", async ({ page }) => {
    const aiSection = page.locator("section#ai-architecture");
    await expect(aiSection).toBeVisible();
    await expect(aiSection.getByTestId("ai-architecture-diagram")).toBeVisible();
    await expect(aiSection.getByTestId("legend-production")).toBeVisible();
    await expect(aiSection.getByTestId("legend-conceptual")).toBeVisible();
    await expect(aiSection.getByTestId("explanation-security")).toBeVisible();
    await expect(aiSection.getByTestId("explanation-prompt-design")).toBeVisible();
    await expect(aiSection.getByTestId("explanation-hitl")).toBeVisible();
  });

  test("renders AI architecture diagram cleanly on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 600 });
    const aiSection = page.locator("section#ai-architecture");
    await expect(aiSection).toBeVisible();
    await expect(aiSection.getByTestId("ai-architecture-diagram")).toBeVisible();
    await expect(aiSection.getByTestId("legend-production")).toBeVisible();
    await expect(aiSection.getByTestId("legend-conceptual")).toBeVisible();
    await expect(aiSection.getByTestId("explanation-security")).toBeVisible();
    await expect(aiSection.getByTestId("explanation-prompt-design")).toBeVisible();
    await expect(aiSection.getByTestId("explanation-hitl")).toBeVisible();
  });
});
