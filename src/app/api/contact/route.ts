import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = contactSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    if (result.data.honeypot && result.data.honeypot.trim().length > 0) {
      return NextResponse.json({ success: false, error: "Spam detected" }, { status: 400 });
    }

    const sendgridApiKey = process.env.SENDGRID_API_KEY;
    if (sendgridApiKey) {
      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${sendgridApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [
            {
              to: [{ email: process.env.CONTACT_RECEIVER_EMAIL || "recipient@example.com" }],
              subject: `Portfolio Contact: ${result.data.subject}`,
            },
          ],
          from: { email: process.env.CONTACT_SENDER_EMAIL || "portfolio@example.com" },
          content: [
            {
              type: "text/plain",
              value: `From: ${result.data.fullName} (${result.data.email})\n\n${result.data.message}`,
            },
          ],
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          { success: false, error: "Failed to dispatch email" },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Message received successfully. I'll get back to you shortly!",
    });
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request payload" }, { status: 400 });
  }
}
