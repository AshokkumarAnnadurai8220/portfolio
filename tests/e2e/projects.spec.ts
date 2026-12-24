import { test, expect } from "@playwright/test";

test.describe("Project Case Study Dynamic Routes", () => {
  test("navigates to case study route and renders structured sections", async ({ page }) => {
    await page.goto("/projects/enterprise-rag-assistant");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Enterprise Knowledge Retrieval Engine");
    await expect(page.getByRole("heading", { name: "Business Context" })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Engineer's Actual Contribution/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical Decisions & Trade-Offs" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Verified Outcomes & Metrics" })).toBeVisible();
  });

  test("displays distinct production and experimental feature badges", async ({ page }) => {
    await page.goto("/projects/enterprise-rag-assistant");
    const prodBadge = page.locator('[data-testid="badge-production"]').first();
    const expBadge = page.locator('[data-testid="badge-experimental"]').first();
    await expect(prodBadge).toBeVisible();
    await expect(expBadge).toBeVisible();
    await expect(prodBadge).toContainText("Production");
    await expect(expBadge).toContainText("Experimental");
  });

  test("handles non-existent slug with 404 status", async ({ page }) => {
    const response = await page.goto("/projects/non-existent-case-study");
    expect(response?.status()).toBe(404);
  });
});
