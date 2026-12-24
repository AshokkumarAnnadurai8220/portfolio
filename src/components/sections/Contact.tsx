"use client";

import React, { useState } from "react";
import { contactSchema, ContactFormData } from "@/lib/validations/contact";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const formElement = e.currentTarget;
    const hpInput = formElement.querySelector<HTMLInputElement>('input[name="honeypot"]');
    const honeypotVal = (hpInput?.value ?? formData.honeypot) || "";
    const dataToSubmit: ContactFormData = {
      ...formData,
      honeypot: honeypotVal,
    };

    if (honeypotVal.trim().length > 0) {
      setStatus("error");
      setStatusMessage("Spam detection triggered. Submission rejected.");
      return;
    }

    const result = contactSchema.safeParse(dataToSubmit);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSubmit),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus("error");
        setStatusMessage(data?.error || data?.message || "Submission failed. Please try again.");
        return;
      }

      setStatus("success");
      setStatusMessage(data.message || "Message sent successfully!");
      setFormData({ fullName: "", email: "", subject: "", message: "", honeypot: "" });
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-100">Get in Touch</h2>
        <p className="mt-2 text-slate-400">
          Have an inquiry, project proposal, or technical question? Send a message.
        </p>
      </div>

      {status === "success" && (
        <div
          role="alert"
          aria-live="polite"
          data-testid="contact-success"
          className="mb-6 p-4 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-emerald-200"
        >
          {statusMessage}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          data-testid="contact-error"
          className="mb-6 p-4 rounded-lg bg-rose-950/60 border border-rose-500/50 text-rose-200"
        >
          {statusMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Honeypot field for bot protection */}
        <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
          <label htmlFor="honeypot">Leave this blank</label>
          <input
            id="honeypot"
            name="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.honeypot || ""}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-300">
            Full Name <span className="text-rose-400">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className="mt-1 block w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Jane Doe"
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1 text-sm text-rose-400" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300">
            Email <span className="text-rose-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-1 block w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="jane@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-rose-400" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-slate-300">
            Subject <span className="text-rose-400">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            className="mt-1 block w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Project Collaboration"
          />
          {errors.subject && (
            <p id="subject-error" className="mt-1 text-sm text-rose-400" role="alert">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-300">
            Message <span className="text-rose-400">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="mt-1 block w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Tell me about your project, timeline, and goals..."
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-rose-400" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-md bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}
