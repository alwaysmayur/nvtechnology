"use server";

import nodemailer from "nodemailer";
import { contactSchema, newsletterSchema, type ActionResult } from "@/lib/validations";
import { siteConfig } from "@/lib/data";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const RECIPIENT_EMAIL = "harsh.nvtechnolabs@gmail.com";

function getTransporter() {
  const user = process.env.SMTP_USER || RECIPIENT_EMAIL;
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  if (!pass) return null;

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function submitContact(input: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { company, ...data } = parsed.data;

  // Honeypot triggered — pretend success so bots learn nothing.
  if (company) {
    return { success: true, message: "Thanks! We'll be in touch shortly." };
  }

  const transporter = getTransporter();

  if (!transporter) {
    console.info("[contact] New enquiry (SMTP_PASS not set — email not sent):", data);
    return {
      success: true,
      message: "Thanks for reaching out! Our team will get back to you within one business day.",
    };
  }

  const fromUser = process.env.SMTP_USER || RECIPIENT_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL || RECIPIENT_EMAIL;

  try {
    await transporter.sendMail({
      from: `"NV Technolabs LLP Website" <${fromUser}>`,
      to: toEmail,
      replyTo: data.email,
      subject: `New ${data.interest} enquiry from ${data.name}`,
      html: `
        <h2>New website enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone || "—")}</p>
        <p><strong>Interested in:</strong> ${escapeHtml(data.interest)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(data.message).replace(/\n/g, "<br />")}</p>
      `,
    });

    return {
      success: true,
      message: "Thanks for reaching out! Our team will get back to you within one business day.",
    };
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return {
      success: false,
      message: `Something went wrong while sending your message. Please try again or email us at ${siteConfig.email}.`,
    };
  }
}

export async function subscribeNewsletter(input: unknown): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
    };
  }

  // Stub: connect to Resend Audiences, Mailchimp, etc. here.
  console.info("[newsletter] New subscriber:", parsed.data.email);
  return { success: true, message: "You're subscribed — welcome aboard!" };
}
