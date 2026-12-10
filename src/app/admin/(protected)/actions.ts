"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import {
  adminUsers,
  contactMessages,
  faqs,
  galleryItems,
  newsletterSubscribers,
  pageSections,
  pageViews,
  partners,
  posts,
  processSteps,
  projectImages,
  projects,
  services,
  siteSettings,
  seoSettings,
  stats,
  teamMembers,
  testimonials,
  timelineEvents,
} from "@/db/schema";
import { requireAdminSession } from "@/lib/auth";

function revalidateAll() {
  revalidatePath("/", "layout");
}

// 1. Page Sections
const sectionSchema = z.object({
  id: z.number().int().positive(),
  titleFr: z.string().min(1),
  titleEn: z.string().default(""),
  subtitleFr: z.string().default(""),
  subtitleEn: z.string().default(""),
  bodyFr: z.string().default(""),
  bodyEn: z.string().default(""),
  imageUrl: z.string().default(""),
  secondaryImageUrl: z.string().default(""),
  ctaLabelFr: z.string().default(""),
  ctaLabelEn: z.string().default(""),
  ctaHref: z.string().default(""),
  dataJson: z.string().default("{}"),
});

export async function updatePageSectionAction(input: z.infer<typeof sectionSchema>) {
  await requireAdminSession();
  const parsed = sectionSchema.parse(input);
  let parsedData: Record<string, unknown> = {};
  try {
    parsedData = JSON.parse(parsed.dataJson || "{}");
  } catch {
    return { ok: false, error: "Le champ JSON des données est invalide." };
  }

  await db
    .update(pageSections)
    .set({
      titleFr: parsed.titleFr,
      titleEn: parsed.titleEn,
      subtitleFr: parsed.subtitleFr,
      subtitleEn: parsed.subtitleEn,
      bodyFr: parsed.bodyFr,
      bodyEn: parsed.bodyEn,
      imageUrl: parsed.imageUrl,
      secondaryImageUrl: parsed.secondaryImageUrl,
      ctaLabelFr: parsed.ctaLabelFr,
      ctaLabelEn: parsed.ctaLabelEn,
      ctaHref: parsed.ctaHref,
      data: parsedData,
      updatedAt: new Date(),
    })
    .where(eq(pageSections.id, parsed.id));

  revalidateAll();
  return { ok: true };
}

// 2. Generic CRUD dispatcher for list resources
export type ResourceKind =
  | "stats"
  | "services"
  | "projects"
  | "gallery"
  | "team"
  | "partners"
  | "testimonials"
  | "faqs"
  | "posts"
  | "timeline"
  | "process";

export async function upsertResourceAction(
  kind: ResourceKind,
  payload: Record<string, unknown>
) {
  await requireAdminSession();
  const id = typeof payload.id === "number" && payload.id > 0 ? payload.id : null;
  const num = (v: unknown, def = 0) =>
    Number.isFinite(Number(v)) ? Number(v) : def;
  const str = (v: unknown) => String(v ?? "").trim();
  const bool = (v: unknown, def = true) =>
    typeof v === "boolean" ? v : def;

  switch (kind) {
    case "stats": {
      const data = {
        value: str(payload.value),
        suffix: str(payload.suffix),
        labelFr: str(payload.labelFr),
        labelEn: str(payload.labelEn),
        sortOrder: num(payload.sortOrder),
      };
      z.object({ value: z.string().min(1), labelFr: z.string().min(1) }).parse(data);
      if (id) await db.update(stats).set(data).where(eq(stats.id, id));
      else await db.insert(stats).values(data);
      break;
    }
    case "services": {
      const data = {
        slug: str(payload.slug),
        titleFr: str(payload.titleFr),
        titleEn: str(payload.titleEn),
        categoryFr: str(payload.categoryFr) || "BTP & GÉNIE CIVIL",
        categoryEn: str(payload.categoryEn) || "CIVIL ENGINEERING",
        excerptFr: str(payload.excerptFr),
        excerptEn: str(payload.excerptEn),
        contentFr: str(payload.contentFr),
        contentEn: str(payload.contentEn),
        icon: str(payload.icon) || "Building2",
        imageUrl: str(payload.imageUrl),
        sortOrder: num(payload.sortOrder),
        published: bool(payload.published, true),
      };
      z.object({
        slug: z.string().min(1),
        titleFr: z.string().min(1),
        excerptFr: z.string().min(1),
        contentFr: z.string().min(1),
      }).parse(data);
      if (id) await db.update(services).set(data).where(eq(services.id, id));
      else await db.insert(services).values(data);
      break;
    }
    case "projects": {
      const data = {
        slug: str(payload.slug),
        titleFr: str(payload.titleFr),
        titleEn: str(payload.titleEn),
        client: str(payload.client),
        period: str(payload.period),
        amountFcfa: num(payload.amountFcfa),
        location: str(payload.location) || "Bénin",
        funder: str(payload.funder),
        descriptionFr: str(payload.descriptionFr),
        descriptionEn: str(payload.descriptionEn),
        coverUrl: str(payload.coverUrl),
        featured: bool(payload.featured, false),
        sortOrder: num(payload.sortOrder),
        published: bool(payload.published, true),
      };
      z.object({
        slug: z.string().min(1),
        titleFr: z.string().min(1),
        client: z.string().min(1),
        period: z.string().min(1),
        descriptionFr: z.string().min(1),
      }).parse(data);
      if (id) await db.update(projects).set(data).where(eq(projects.id, id));
      else await db.insert(projects).values(data);
      break;
    }
    case "gallery": {
      const data = {
        imageUrl: str(payload.imageUrl),
        captionFr: str(payload.captionFr),
        captionEn: str(payload.captionEn),
        category: str(payload.category) || "voirie",
        sortOrder: num(payload.sortOrder),
      };
      z.object({
        imageUrl: z.string().min(1),
        captionFr: z.string().min(1),
      }).parse(data);
      if (id)
        await db.update(galleryItems).set(data).where(eq(galleryItems.id, id));
      else await db.insert(galleryItems).values(data);
      break;
    }
    case "team": {
      const data = {
        name: str(payload.name),
        roleFr: str(payload.roleFr),
        roleEn: str(payload.roleEn),
        qualificationFr: str(payload.qualificationFr),
        qualificationEn: str(payload.qualificationEn),
        yearsExperience: num(payload.yearsExperience, 5),
        photoUrl: str(payload.photoUrl),
        sortOrder: num(payload.sortOrder),
      };
      z.object({ name: z.string().min(1), roleFr: z.string().min(1) }).parse(data);
      if (id)
        await db.update(teamMembers).set(data).where(eq(teamMembers.id, id));
      else await db.insert(teamMembers).values(data);
      break;
    }
    case "partners": {
      const data = {
        name: str(payload.name),
        type: str(payload.type) === "bailleur" ? "bailleur" : "entreprise",
        subtitleFr: str(payload.subtitleFr),
        subtitleEn: str(payload.subtitleEn),
        logoUrl: str(payload.logoUrl) || null,
        url: str(payload.url),
        sortOrder: num(payload.sortOrder),
      };
      z.object({ name: z.string().min(1) }).parse(data);
      if (id) await db.update(partners).set(data).where(eq(partners.id, id));
      else await db.insert(partners).values(data);
      break;
    }
    case "testimonials": {
      const data = {
        author: str(payload.author),
        organization: str(payload.organization),
        quoteFr: str(payload.quoteFr),
        quoteEn: str(payload.quoteEn),
        documentUrl: str(payload.documentUrl),
        sortOrder: num(payload.sortOrder),
      };
      z.object({
        author: z.string().min(1),
        organization: z.string().min(1),
        quoteFr: z.string().min(1),
      }).parse(data);
      if (id)
        await db.update(testimonials).set(data).where(eq(testimonials.id, id));
      else await db.insert(testimonials).values(data);
      break;
    }
    case "faqs": {
      const data = {
        questionFr: str(payload.questionFr),
        questionEn: str(payload.questionEn),
        answerFr: str(payload.answerFr),
        answerEn: str(payload.answerEn),
        sortOrder: num(payload.sortOrder),
      };
      z.object({
        questionFr: z.string().min(1),
        answerFr: z.string().min(1),
      }).parse(data);
      if (id) await db.update(faqs).set(data).where(eq(faqs.id, id));
      else await db.insert(faqs).values(data);
      break;
    }
    case "posts": {
      const data = {
        slug: str(payload.slug),
        titleFr: str(payload.titleFr),
        titleEn: str(payload.titleEn),
        excerptFr: str(payload.excerptFr),
        excerptEn: str(payload.excerptEn),
        contentFr: str(payload.contentFr),
        contentEn: str(payload.contentEn),
        coverUrl: str(payload.coverUrl),
        published: bool(payload.published, true),
      };
      z.object({
        slug: z.string().min(1),
        titleFr: z.string().min(1),
        excerptFr: z.string().min(1),
        contentFr: z.string().min(1),
      }).parse(data);
      if (id) await db.update(posts).set(data).where(eq(posts.id, id));
      else await db.insert(posts).values(data);
      break;
    }
    case "timeline": {
      const data = {
        year: str(payload.year),
        textFr: str(payload.textFr),
        textEn: str(payload.textEn),
        sortOrder: num(payload.sortOrder),
      };
      z.object({ year: z.string().min(1), textFr: z.string().min(1) }).parse(data);
      if (id)
        await db
          .update(timelineEvents)
          .set(data)
          .where(eq(timelineEvents.id, id));
      else await db.insert(timelineEvents).values(data);
      break;
    }
    case "process": {
      const data = {
        stepNumber: str(payload.stepNumber),
        titleFr: str(payload.titleFr),
        titleEn: str(payload.titleEn),
        textFr: str(payload.textFr),
        textEn: str(payload.textEn),
        sortOrder: num(payload.sortOrder),
      };
      z.object({
        stepNumber: z.string().min(1),
        titleFr: z.string().min(1),
        textFr: z.string().min(1),
      }).parse(data);
      if (id)
        await db.update(processSteps).set(data).where(eq(processSteps.id, id));
      else await db.insert(processSteps).values(data);
      break;
    }
  }

  revalidateAll();
  return { ok: true };
}

export async function deleteResourceAction(kind: ResourceKind, id: number) {
  await requireAdminSession();
  const validId = z.number().int().positive().parse(id);

  switch (kind) {
    case "stats":
      await db.delete(stats).where(eq(stats.id, validId));
      break;
    case "services":
      await db.delete(services).where(eq(services.id, validId));
      break;
    case "projects":
      await db.delete(projects).where(eq(projects.id, validId));
      break;
    case "gallery":
      await db.delete(galleryItems).where(eq(galleryItems.id, validId));
      break;
    case "team":
      await db.delete(teamMembers).where(eq(teamMembers.id, validId));
      break;
    case "partners":
      await db.delete(partners).where(eq(partners.id, validId));
      break;
    case "testimonials":
      await db.delete(testimonials).where(eq(testimonials.id, validId));
      break;
    case "faqs":
      await db.delete(faqs).where(eq(faqs.id, validId));
      break;
    case "posts":
      await db.delete(posts).where(eq(posts.id, validId));
      break;
    case "timeline":
      await db.delete(timelineEvents).where(eq(timelineEvents.id, validId));
      break;
    case "process":
      await db.delete(processSteps).where(eq(processSteps.id, validId));
      break;
  }

  revalidateAll();
  return { ok: true };
}

// Project additional images management
export async function addProjectImageAction(input: {
  projectId: number;
  imageUrl: string;
  captionFr: string;
  captionEn: string;
}) {
  await requireAdminSession();
  const parsed = z
    .object({
      projectId: z.number().int().positive(),
      imageUrl: z.string().min(1),
      captionFr: z.string().default(""),
      captionEn: z.string().default(""),
    })
    .parse(input);
  await db.insert(projectImages).values(parsed);
  revalidateAll();
  return { ok: true };
}

export async function deleteProjectImageAction(id: number) {
  await requireAdminSession();
  await db.delete(projectImages).where(eq(projectImages.id, id));
  revalidateAll();
  return { ok: true };
}

// Messages
export async function toggleMessageReadAction(id: number, isRead: boolean) {
  await requireAdminSession();
  await db
    .update(contactMessages)
    .set({ isRead })
    .where(eq(contactMessages.id, id));
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return { ok: true };
}

export async function deleteMessageAction(id: number) {
  await requireAdminSession();
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return { ok: true };
}

// Newsletter
export async function deleteSubscriberAction(id: number) {
  await requireAdminSession();
  await db.delete(newsletterSubscribers).where(eq(newsletterSubscribers.id, id));
  revalidatePath("/admin/newsletter");
  return { ok: true };
}

// Site Settings & Password
const settingsSchema = z.object({
  id: z.number().int().positive(),
  companyName: z.string().min(1),
  sloganFr: z.string().min(1),
  sloganEn: z.string().min(1),
  phonesText: z.string().min(1),
  emailsText: z.string().min(1),
  addressFr: z.string().min(1),
  addressEn: z.string().min(1),
  postalBox: z.string().default(""),
  rccm: z.string().default(""),
  ifu: z.string().default(""),
  capital: z.string().default(""),
  hoursFr: z.string().default(""),
  hoursEn: z.string().default(""),
  whatsappUrl: z.string().default(""),
  facebookUrl: z.string().default(""),
  linkedinUrl: z.string().default(""),
  mapEmbedUrl: z.string().default(""),
});

export async function updateSiteSettingsAction(
  input: z.infer<typeof settingsSchema>
) {
  await requireAdminSession();
  const parsed = settingsSchema.parse(input);
  const phones = parsed.phonesText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const emails = parsed.emailsText
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  await db
    .update(siteSettings)
    .set({
      companyName: parsed.companyName,
      sloganFr: parsed.sloganFr,
      sloganEn: parsed.sloganEn,
      phones,
      emails,
      addressFr: parsed.addressFr,
      addressEn: parsed.addressEn,
      postalBox: parsed.postalBox,
      rccm: parsed.rccm,
      ifu: parsed.ifu,
      capital: parsed.capital,
      hoursFr: parsed.hoursFr,
      hoursEn: parsed.hoursEn,
      whatsappUrl: parsed.whatsappUrl,
      facebookUrl: parsed.facebookUrl,
      linkedinUrl: parsed.linkedinUrl,
      mapEmbedUrl: parsed.mapEmbedUrl,
      updatedAt: new Date(),
    })
    .where(eq(siteSettings.id, parsed.id));

  revalidateAll();
  return { ok: true };
}

export async function changeAdminPasswordAction(input: {
  currentPassword: string;
  newPassword: string;
}) {
  const session = await requireAdminSession();
  const parsed = z
    .object({
      currentPassword: z.string().min(4),
      newPassword: z.string().min(8),
    })
    .safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "Le nouveau mot de passe doit contenir au moins 8 caractères." };
  }

  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, session.userId))
    .limit(1);
  const user = rows[0];
  if (!user) return { ok: false, error: "Utilisateur introuvable." };

  const valid = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
  if (!valid) {
    return { ok: false, error: "Mot de passe actuel incorrect." };
  }

  const nextHash = await bcrypt.hash(parsed.data.newPassword, 10);
  await db
    .update(adminUsers)
    .set({ passwordHash: nextHash })
    .where(eq(adminUsers.id, user.id));

  return { ok: true };
}

export async function clearAnalyticsAction() {
  await requireAdminSession();
  await db.delete(pageViews);
  revalidatePath("/admin");
  revalidatePath("/admin/analytics");
  return { ok: true };
}

const seoSettingsSchema = z.object({
  id: z.number().int().positive(),
  siteUrl: z.string().trim().min(3),
  defaultTitleFr: z.string().trim().min(5),
  defaultTitleEn: z.string().trim().min(5),
  defaultDescriptionFr: z.string().trim().min(10),
  defaultDescriptionEn: z.string().trim().min(10),
  keywordsFr: z.string().default(""),
  keywordsEn: z.string().default(""),
  ogTaglineFr: z.string().default(""),
  ogTaglineEn: z.string().default(""),
  googleVerification: z.string().trim().default(""),
  bingVerification: z.string().trim().default(""),
  yandexVerification: z.string().trim().default(""),
  geoLatitude: z.string().trim().default("6.4186"),
  geoLongitude: z.string().trim().default("2.3422"),
  geoRegion: z.string().trim().default("BJ-AQ"),
  geoPlacename: z.string().trim().default("Abomey-Calavi, Bénin"),
  serviceAreas: z.array(z.string().trim().min(1)).default([]),
  aiSummaryFr: z.string().default(""),
  aiSummaryEn: z.string().default(""),
  allowAiCrawlers: z.boolean().default(true),
});

export async function updateSeoSettingsAction(
  input: z.infer<typeof seoSettingsSchema>
) {
  await requireAdminSession();
  const parsed = seoSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Veuillez vérifier les champs obligatoires (domaine, titres et descriptions).",
    };
  }

  const d = parsed.data;
  const normalizedUrl = (/^https?:\/\//i.test(d.siteUrl)
    ? d.siteUrl
    : `https://${d.siteUrl}`
  ).replace(/\/+$/, "");

  await db
    .update(seoSettings)
    .set({
      siteUrl: normalizedUrl,
      defaultTitleFr: d.defaultTitleFr,
      defaultTitleEn: d.defaultTitleEn,
      defaultDescriptionFr: d.defaultDescriptionFr,
      defaultDescriptionEn: d.defaultDescriptionEn,
      keywordsFr: d.keywordsFr,
      keywordsEn: d.keywordsEn,
      ogTaglineFr: d.ogTaglineFr,
      ogTaglineEn: d.ogTaglineEn,
      googleVerification: d.googleVerification,
      bingVerification: d.bingVerification,
      yandexVerification: d.yandexVerification,
      geoLatitude: d.geoLatitude,
      geoLongitude: d.geoLongitude,
      geoRegion: d.geoRegion,
      geoPlacename: d.geoPlacename,
      serviceAreas: d.serviceAreas,
      aiSummaryFr: d.aiSummaryFr,
      aiSummaryEn: d.aiSummaryEn,
      allowAiCrawlers: d.allowAiCrawlers,
      updatedAt: new Date(),
    })
    .where(eq(seoSettings.id, d.id));

  revalidateAll();
  return { ok: true };
}
