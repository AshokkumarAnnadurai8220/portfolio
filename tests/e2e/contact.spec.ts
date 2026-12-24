import { test, expect } from "@playwright/test";

test.describe("Contact Form submission flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    const contactSection = page.locator("section#contact");
    await expect(contactSection).toBeVisible();
    await contactSection.scrollIntoViewIfNeeded();
  });

  test("validates required fields prior to submission", async ({ page }) => {
    let apiCalled = false;
    await page.route("/api/contact", async (route) => {
      apiCalled = true;
      await route.fulfill({ status: 200, json: { success: true } });
    });

    const submitBtn = page.getByRole("button", { name: /send message/i });
    await submitBtn.click();

    await expect(page.locator("#fullName-error")).toBeVisible();
    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.locator("#subject-error")).toBeVisible();
    await expect(page.locator("#message-error")).toBeVisible();
    expect(apiCalled).toBe(false);
  });

  test("validates proper email format prior to submission", async ({ page }) => {
    let apiCalled = false;
    await page.route("/api/contact", async (route) => {
      apiCalled = true;
      await route.fulfill({ status: 200, json: { success: true } });
    });

    await page.getByLabel(/full name/i).fill("Jane Doe");
    await page.getByLabel(/^email/i).fill("invalid-email-address");
    await page.getByLabel(/subject/i).fill("Architecture Consulting");
    await page.getByLabel(/message/i).fill("This is a valid test message with more than ten characters.");
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.locator("#email-error")).toBeVisible();
    await expect(page.locator("#email-error")).toContainText(/valid email/i);
    expect(apiCalled).toBe(false);
  });

  test("displays success message only after backend service confirms successful receipt", async ({ page }) => {
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "E2E Message received" }),
      });
    });

    await page.getByLabel(/full name/i).fill("E2E Tester");
    await page.getByLabel(/^email/i).fill("tester@example.com");
    await page.getByLabel(/subject/i).fill("E2E Test Subject");
    await page.getByLabel(/message/i).fill("This is a verified test inquiry message from Playwright.");
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByTestId("contact-success")).toBeVisible();
    await expect(page.getByText(/E2E Message received/i)).toBeVisible();
  });

  test("displays error message when backend service rejects or fails", async ({ page }) => {
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ success: false, message: "Backend delivery failed" }),
      });
    });

    await page.getByLabel(/full name/i).fill("E2E Tester");
    await page.getByLabel(/^email/i).fill("tester@example.com");
    await page.getByLabel(/subject/i).fill("E2E Test Subject");
    await page.getByLabel(/message/i).fill("This is a verified test inquiry message from Playwright.");
    await page.getByRole("button", { name: /send message/i }).click();

    await expect(page.getByTestId("contact-error")).toBeVisible();
    await expect(page.getByTestId("contact-success")).not.toBeVisible();
  });

  test("enforces spam protection via honeypot mechanism", async ({ page }) => {
    const honeypotInput = page.locator('input[name="honeypot"]');
    await expect(honeypotInput).toBeAttached();
    await expect(page.locator('div[aria-hidden="true"]').filter({ has: honeypotInput })).toBeAttached();

    await page.getByLabel(/full name/i).fill("Spam Bot");
    await page.getByLabel(/^email/i).fill("spambot@example.com");
    await page.getByLabel(/subject/i).fill("Spam Campaign");
    await page.getByLabel(/message/i).fill("Spam message that should definitely be rejected by honeypot.");
    await page.evaluate(() => {
      const hp = document.querySelector('input[name="honeypot"]') as HTMLInputElement;
      if (hp) hp.value = "Automated Bot Payload";
    });

    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.getByTestId("contact-error")).toBeVisible();
    await expect(page.getByTestId("contact-success")).not.toBeVisible();
  });
});
