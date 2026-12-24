import { test, expect } from "@playwright/test";

test.describe("Navigation responsiveness & section links", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("persistent navbar visible on desktop viewports", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const header = page.locator("header");
    await expect(header).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Main Navigation" })).toBeVisible();
  });

  test("mobile drawer toggles on mobile viewport (320px)", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 600 });
    const menuBtn = page.getByRole("button", { name: "Open main menu" });
    await expect(menuBtn).toBeVisible();

    await menuBtn.click();
    const drawer = page.getByRole("dialog", { name: "Mobile Navigation" });
    await expect(drawer).toBeVisible();

    const closeBtn = page.getByRole("button", { name: "Close menu" });
    await closeBtn.click();
    await expect(drawer).not.toBeVisible();
  });

  test("smooth scroll executes on link click within 300ms", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const target = await page.locator("#about").boundingBox();
    expect(target).not.toBeNull();
    const aboutLink = page.getByRole("navigation", { name: "Main Navigation" }).getByRole("link", { name: "About" });
    await aboutLink.click();
    await page.waitForTimeout(300);
    const scrollY = await page.evaluate(() => window.scrollY);
    if (target) {
      expect(Math.abs(scrollY - target.y)).toBeLessThan(10);
    }
  });

  test("updates active section highlight dynamically as user scrolls", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const contactSection = page.locator("#contact");
    await contactSection.scrollIntoViewIfNeeded();
    const contactLink = page.getByRole("navigation", { name: "Main Navigation" }).getByRole("link", { name: "Contact" });
    await expect(contactLink).toHaveAttribute("aria-current", "page");
  });
});
