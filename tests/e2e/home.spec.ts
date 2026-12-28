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
    await expect(page.locator("h1")).toContainText("Enterprise Knowledge Retrieval Engine");
  });
});
