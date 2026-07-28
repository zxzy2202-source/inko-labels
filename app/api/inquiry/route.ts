import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(80).optional().default(""),
  country: z.string().trim().min(2).max(100),
  businessType: z.string().trim().min(2).max(100),
  productType: z.string().trim().min(2).max(120),
  containerMaterial: z.string().trim().min(2).max(200),
  labelSize: z.string().trim().max(100).optional().default(""),
  applicationMethod: z.string().trim().min(2).max(120),
  environment: z.string().trim().min(5).max(2000),
  quantity: z.string().trim().min(1).max(200),
  artworkStatus: z.string().trim().min(2).max(120),
  rollRequirements: z.string().trim().max(2000).optional().default(""),
  message: z.string().trim().max(3000).optional().default(""),
  projectContext: z.string().trim().max(200).optional().default(""),
  sourcePage: z.string().trim().max(300).optional().default(""),
  privacyConsent: z.literal("accepted"),
  website: z.string().max(0).optional().default(""),
});

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] || character);
}

export async function POST(request: NextRequest) {
  try {
    const parsed = inquirySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Please complete the required project fields." }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("[INKO Inquiry] RESEND_API_KEY is not configured");
      return NextResponse.json({ error: "The inquiry service is temporarily unavailable." }, { status: 503 });
    }

    const data = parsed.data;
    const rows = [
      ["Project context", data.projectContext],
      ["Source page", data.sourcePage],
      ["Name", data.name], ["Company", data.company], ["Email", data.email], ["Phone / WhatsApp", data.phone],
      ["Country / market", data.country], ["Business type", data.businessType], ["Product application", data.productType],
      ["Container / packaging", data.containerMaterial], ["Label size", data.labelSize], ["Application method", data.applicationMethod],
      ["Environment / exposure", data.environment], ["Quantity / SKUs", data.quantity], ["Artwork status", data.artworkStatus],
      ["Roll / printer requirements", data.rollRequirements], ["Additional details", data.message],
    ].filter(([, value]) => Boolean(value));

    const tableRows = rows.map(([label, value]) => `<tr><td style="width:180px;padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#52606d;font-weight:600;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#0F2744;white-space:pre-wrap">${escapeHtml(value || "-")}</td></tr>`).join("");

    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: "INKO Inquiry <inquiry@inkolabels.com>",
      to: process.env.INQUIRY_TO_EMAIL || "info@inkolabels.com",
      replyTo: data.email,
      subject: `Label project review - ${data.company} - ${data.productType}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:760px;margin:auto"><div style="background:#0F2744;padding:24px 28px"><h1 style="margin:0;color:#E8A020;font-size:22px">New label project review</h1></div><table style="width:100%;border-collapse:collapse;background:#fff">${tableRows}</table></div>`,
    });

    if (result.error) {
      console.error("[INKO Inquiry] Email provider rejected the message", result.error.name);
      return NextResponse.json({ error: "The inquiry could not be delivered. Please email us directly." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[INKO Inquiry] Unexpected processing error", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "The inquiry could not be processed." }, { status: 500 });
  }
}
