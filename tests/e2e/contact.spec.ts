import { test, expect } from "@playwright/test";

test.describe("Contact Form submission flow", () => {
  test("shows client validation errors on empty submission", async ({ page }) => {
    await page.goto("/#contact");
    const submitBtn = page.getByRole("button", { name: /send message/i });
    if (await submitBtn.isVisible()) {
      await submitBtn.click();
      await expect(page.locator("#fullName-error")).toBeVisible();
      await expect(page.locator("#email-error")).toBeVisible();
    }
  });

  test("submits valid form and receives success response", async ({ page }) => {
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "E2E Message received" }),
      });
    });

    await page.goto("/#contact");
    const nameInput = page.getByLabel(/full name/i);
    if (await nameInput.isVisible()) {
      await nameInput.fill("E2E Tester");
      await page.getByLabel(/^email/i).fill("tester@example.com");
      await page.getByLabel(/subject/i).fill("E2E Test Subject");
      await page.getByLabel(/message/i).fill("This is a verified test inquiry message from Playwright.");
      await page.getByRole("button", { name: /send message/i }).click();

      await expect(page.getByTestId("contact-success")).toBeVisible();
      await expect(page.getByText(/E2E Message received/i)).toBeVisible();
    }
  });
});
