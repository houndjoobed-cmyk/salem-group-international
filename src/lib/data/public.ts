import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  siteSettings,
  pageSections,
  stats,
  services,
  projects,
  projectImages,
  galleryItems,
  teamMembers,
  partners,
  testimonials,
  faqs,
  posts,
  timelineEvents,
  processSteps,
  seoSettings,
} from "@/db/schema";
import { DEFAULT_SEO_SETTINGS, type SeoSettingsData } from "@/lib/seo/defaults";

export async function getSiteSettings() {
  const rows = await db.select().from(siteSettings).limit(1);
  return rows[0] ?? null;
}

export async function getPageSectionsMap() {
  const rows = await db.select().from(pageSections);
  return Object.fromEntries(rows.map((r) => [r.key, r]));
}

export async function getStats() {
  return db.select().from(stats).orderBy(asc(stats.sortOrder), asc(stats.id));
}

export async function getPublishedServices() {
  return db
    .select()
    .from(services)
    .where(eq(services.published, true))
    .orderBy(asc(services.sortOrder), asc(services.id));
}

export async function getServiceBySlug(slug: string) {
  const rows = await db
    .select()
    .from(services)
    .where(eq(services.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPublishedProjects() {
  return db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(asc(projects.sortOrder), asc(projects.id));
}

export async function getProjectBySlug(slug: string) {
  const rows = await db
    .select()
    .from(projects)
    .where(eq(projects.slug, slug))
    .limit(1);
  const project = rows[0] ?? null;
  if (!project) return null;

  const images = await db
    .select()
    .from(projectImages)
    .where(eq(projectImages.projectId, project.id))
    .orderBy(asc(projectImages.sortOrder));

  return { ...project, images };
}

export async function getGalleryItems() {
  return db
    .select()
    .from(galleryItems)
    .orderBy(asc(galleryItems.sortOrder), asc(galleryItems.id));
}

export async function getTeamMembers() {
  return db
    .select()
    .from(teamMembers)
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.id));
}

export async function getPartners() {
  return db
    .select()
    .from(partners)
    .orderBy(asc(partners.sortOrder), asc(partners.id));
}

export async function getTestimonials() {
  return db
    .select()
    .from(testimonials)
    .orderBy(asc(testimonials.sortOrder), asc(testimonials.id));
}

export async function getFaqs() {
  return db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id));
}

export async function getPublishedPosts() {
  return db
    .select()
    .from(posts)
    .where(eq(posts.published, true))
    .orderBy(desc(posts.publishedAt), asc(posts.id));
}

export async function getPostBySlug(slug: string) {
  const rows = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getTimelineEvents() {
  return db
    .select()
    .from(timelineEvents)
    .orderBy(asc(timelineEvents.sortOrder), asc(timelineEvents.id));
}

export async function getProcessSteps() {
  return db
    .select()
    .from(processSteps)
    .orderBy(asc(processSteps.sortOrder), asc(processSteps.id));
}

export async function getSeoSettings(): Promise<SeoSettingsData> {
  try {
    const rows = await db.select().from(seoSettings).limit(1);
    if (rows[0]) {
      return rows[0];
    }
  } catch {
    // Fallback cleanly if table hasn't been migrated yet or DB is offline
  }
  return DEFAULT_SEO_SETTINGS;
}
