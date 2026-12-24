import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST } from "@/app/api/contact/route";

describe("Contact API Route", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    delete process.env.SENDGRID_API_KEY;
  });

  it("rejects payload missing required fields or bad email format", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({ fullName: "A", email: "invalid", subject: "", message: "short" }),
    });
    const res = await POST(req);
    const body = await res.json();
    expect(res.status).toBe(400);
    expect(body.success).toBe(false);
    expect(body.errors).toBeDefined();
  });

  it("rejects submissions where honeypot spam protection is triggered", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        fullName: "Spam Bot",
        email: "spambot@example.com",
        subject: "Spam proposal",
        message: "This is a spam message filled with junk.",
        honeypot: "automated bot text",
      }),
    });
    const res = await POST(req);
    const body = await res.json();
    expect(res.status).toBe(400);
    expect(body.success).toBe(false);
  });

  it("returns success when payload is valid and dispatches email", async () => {
    process.env.SENDGRID_API_KEY = "mock_key";
    global.fetch = vi.fn().mockResolvedValue({ ok: true, status: 202 } as Response);

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      body: JSON.stringify({
        fullName: "Valid User",
        email: "user@example.com",
        subject: "Consulting inquiry",
        message: "Hello, I would like to consult on an AI architecture project.",
        honeypot: "",
      }),
    });
    const res = await POST(req);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
