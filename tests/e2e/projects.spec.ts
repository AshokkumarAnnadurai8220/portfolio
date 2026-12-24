import { test, expect } from "@playwright/test";

test.describe("Project Case Study Dynamic Routes", () => {
  test("navigates to case study route and renders structured sections", async ({ page }) => {
    await page.goto("/projects/enterprise-rag-assistant");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Enterprise Knowledge Retrieval Engine");
    await expect(page.getByRole("heading", { name: "Business Context" })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Engineer's Actual Contribution/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Technical Decisions & Trade-Offs" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Architecture & System Design" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Challenges & Mitigations" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Implementation & Technical Depth" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Verified Outcomes & Metrics" })).toBeVisible();
  });

  test("strictly adheres to case study integrity rules with confidentiality notices and verified metric sources", async ({ page }) => {
    await page.goto("/projects/enterprise-rag-assistant");

    // Case study integrity: anonymized confidential data notice
    const integrityNotice = page.locator('[data-testid="confidentiality-notice"]');
    await expect(integrityNotice).toBeVisible();
    await expect(integrityNotice).toContainText("Integrity & Confidentiality Notice");
    await expect(integrityNotice).toContainText("anonymized");

    // Case study integrity: verified outcomes with real telemetry sources (no fabricated metrics)
    const outcomesSection = page.locator("section").filter({ hasText: "Verified Outcomes & Metrics" });
    await expect(outcomesSection).toBeVisible();
    const metricSources = outcomesSection.locator('[data-testid="metric-source"]');
    const sourceCount = await metricSources.count();
    expect(sourceCount).toBeGreaterThan(0);
    for (let i = 0; i < sourceCount; i++) {
      const text = await metricSources.nth(i).textContent();
      expect(text?.trim().length).toBeGreaterThan(0);
    }
  });

  test("provides clear visual distinction between production implementations and experimental prototypes", async ({ page }) => {
    await page.goto("/projects/enterprise-rag-assistant");

    // Clear distinction between shipped production features and experimental prototypes
    const prodBadges = page.locator('[data-testid="badge-production"]');
    const expBadges = page.locator('[data-testid="badge-experimental"]');

    await expect(prodBadges.first()).toBeVisible();
    await expect(expBadges.first()).toBeVisible();
    await expect(prodBadges.first()).toContainText("Production");
    await expect(expBadges.first()).toContainText("Experimental");

    // Visual distinction via class styles (emerald vs amber)
    const prodClass = await prodBadges.first().getAttribute("class");
    const expClass = await expBadges.first().getAttribute("class");
    expect(prodClass).toContain("emerald");
    expect(expClass).toContain("amber");
    expect(prodClass).not.toEqual(expClass);
  });

  test("handles non-existent slug with 404 status", async ({ page }) => {
    const response = await page.goto("/projects/non-existent-case-study");
    expect(response?.status()).toBe(404);
  });
});
