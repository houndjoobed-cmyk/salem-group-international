"use server";

import { z } from "zod";
import { db } from "@/db";
import { contactMessages, newsletterSubscribers } from "@/db/schema";
import { eq } from "drizzle-orm";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(60).optional().default(""),
  service: z.string().trim().max(120).optional().default(""),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(5).max(5000),
});

export async function submitContactMessage(formData: FormData) {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    service: String(formData.get("service") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false as const, error: "validation_error" };
  }

  await db.insert(contactMessages).values(parsed.data);
  return { ok: true as const };
}

const newsletterSchema = z.object({
  email: z.string().trim().email().max(160),
});

export async function subscribeNewsletter(formData: FormData) {
  const raw = { email: String(formData.get("email") ?? "") };
  const parsed = newsletterSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false as const, status: "error" as const };
  }

  const existing = await db
    .select({ id: newsletterSubscribers.id })
    .from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, parsed.data.email.toLowerCase()))
    .limit(1);

  if (existing.length > 0) {
    return { ok: true as const, status: "exists" as const };
  }

  await db.insert(newsletterSubscribers).values({
    email: parsed.data.email.toLowerCase(),
  });
  return { ok: true as const, status: "created" as const };
}
