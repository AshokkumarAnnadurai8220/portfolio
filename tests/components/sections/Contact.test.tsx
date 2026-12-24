import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Contact } from "@/components/sections/Contact";

describe("Contact Component", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("validates required fields and proper email format prior to submission", async () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/full name must be at least 2 characters/i)).toBeInTheDocument();
    expect(await screen.findByText(/please provide a valid email address/i)).toBeInTheDocument();
    expect(await screen.findByText(/subject must be at least 3 characters/i)).toBeInTheDocument();
    expect(await screen.findByText(/message must be at least 10 characters/i)).toBeInTheDocument();
  });

  it("displays success message only after backend service confirms successful receipt", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, message: "Receipt confirmed" }),
    } as Response);

    render(<Contact />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Alice Smith" } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "alice@example.com" } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "New project" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "This is a detailed inquiry message with enough length." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByTestId("contact-success")).toBeInTheDocument();
    });
    expect(screen.getByText(/receipt confirmed/i)).toBeInTheDocument();
  });

  it("displays error message when backend service fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, message: "Submission failed" }),
    } as Response);

    render(<Contact />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Alice Smith" } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "alice@example.com" } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "New project" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "This is a detailed inquiry message with enough length." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByTestId("contact-error")).toBeInTheDocument();
    });
    expect(screen.queryByTestId("contact-success")).not.toBeInTheDocument();
  });

  it("actively includes hidden honeypot field for spam prevention", () => {
    const { container } = render(<Contact />);
    const honeypot = container.querySelector('input[name="honeypot"]');
    expect(honeypot).toBeInTheDocument();
    expect(honeypot?.parentElement).toHaveAttribute("aria-hidden", "true");
  });
});
