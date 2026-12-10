import {
  pgTable,
  serial,
  text,
  integer,
  bigint,
  boolean,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull(),
  sloganFr: text("slogan_fr").notNull(),
  sloganEn: text("slogan_en").notNull(),
  phones: jsonb("phones").$type<string[]>().notNull(),
  emails: jsonb("emails").$type<string[]>().notNull(),
  addressFr: text("address_fr").notNull(),
  addressEn: text("address_en").notNull(),
  postalBox: text("postal_box").notNull(),
  rccm: text("rccm").notNull(),
  ifu: text("ifu").notNull(),
  capital: text("capital").notNull(),
  hoursFr: text("hours_fr").notNull(),
  hoursEn: text("hours_en").notNull(),
  whatsappUrl: text("whatsapp_url").notNull(),
  facebookUrl: text("facebook_url").default("").notNull(),
  linkedinUrl: text("linkedin_url").default("").notNull(),
  mapEmbedUrl: text("map_embed_url").default("").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const pageSections = pgTable("page_sections", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  titleFr: text("title_fr").notNull(),
  titleEn: text("title_en").default("").notNull(),
  subtitleFr: text("subtitle_fr").default("").notNull(),
  subtitleEn: text("subtitle_en").default("").notNull(),
  bodyFr: text("body_fr").default("").notNull(),
  bodyEn: text("body_en").default("").notNull(),
  imageUrl: text("image_url").default("").notNull(),
  secondaryImageUrl: text("secondary_image_url").default("").notNull(),
  ctaLabelFr: text("cta_label_fr").default("").notNull(),
  ctaLabelEn: text("cta_label_en").default("").notNull(),
  ctaHref: text("cta_href").default("").notNull(),
  data: jsonb("data").$type<Record<string, unknown>>().default({}).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  value: text("value").notNull(),
  suffix: text("suffix").default("").notNull(),
  labelFr: text("label_fr").notNull(),
  labelEn: text("label_en").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleFr: text("title_fr").notNull(),
  titleEn: text("title_en").default("").notNull(),
  categoryFr: text("category_fr").default("BTP & GÉNIE CIVIL").notNull(),
  categoryEn: text("category_en").default("CIVIL ENGINEERING").notNull(),
  excerptFr: text("excerpt_fr").notNull(),
  excerptEn: text("excerpt_en").default("").notNull(),
  contentFr: text("content_fr").notNull(),
  contentEn: text("content_en").default("").notNull(),
  icon: text("icon").default("Building2").notNull(),
  imageUrl: text("image_url").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  published: boolean("published").default(true).notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleFr: text("title_fr").notNull(),
  titleEn: text("title_en").default("").notNull(),
  client: text("client").notNull(),
  period: text("period").notNull(),
  amountFcfa: bigint("amount_fcfa", { mode: "number" }).default(0).notNull(),
  location: text("location").default("Bénin").notNull(),
  funder: text("funder").default("").notNull(),
  descriptionFr: text("description_fr").notNull(),
  descriptionEn: text("description_en").default("").notNull(),
  coverUrl: text("cover_url").default("").notNull(),
  featured: boolean("featured").default(false).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  published: boolean("published").default(true).notNull(),
});

export const projectImages = pgTable("project_images", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id")
    .references(() => projects.id, { onDelete: "cascade" })
    .notNull(),
  imageUrl: text("image_url").notNull(),
  captionFr: text("caption_fr").default("").notNull(),
  captionEn: text("caption_en").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const galleryItems = pgTable("gallery_items", {
  id: serial("id").primaryKey(),
  imageUrl: text("image_url").notNull(),
  captionFr: text("caption_fr").notNull(),
  captionEn: text("caption_en").default("").notNull(),
  category: text("category").default("voirie").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const teamMembers = pgTable("team_members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  roleFr: text("role_fr").notNull(),
  roleEn: text("role_en").default("").notNull(),
  qualificationFr: text("qualification_fr").default("").notNull(),
  qualificationEn: text("qualification_en").default("").notNull(),
  yearsExperience: integer("years_experience").default(5).notNull(),
  photoUrl: text("photo_url").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const partners = pgTable("partners", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").default("entreprise").notNull(), // 'entreprise' | 'bailleur'
  subtitleFr: text("subtitle_fr").default("").notNull(),
  subtitleEn: text("subtitle_en").default("").notNull(),
  logoUrl: text("logo_url"),
  url: text("url").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  author: text("author").notNull(),
  organization: text("organization").notNull(),
  quoteFr: text("quote_fr").notNull(),
  quoteEn: text("quote_en").default("").notNull(),
  documentUrl: text("document_url").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  questionFr: text("question_fr").notNull(),
  questionEn: text("question_en").default("").notNull(),
  answerFr: text("answer_fr").notNull(),
  answerEn: text("answer_en").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleFr: text("title_fr").notNull(),
  titleEn: text("title_en").default("").notNull(),
  excerptFr: text("excerpt_fr").notNull(),
  excerptEn: text("excerpt_en").default("").notNull(),
  contentFr: text("content_fr").notNull(),
  contentEn: text("content_en").default("").notNull(),
  coverUrl: text("cover_url").default("").notNull(),
  publishedAt: timestamp("published_at").defaultNow().notNull(),
  published: boolean("published").default(true).notNull(),
});

export const timelineEvents = pgTable("timeline_events", {
  id: serial("id").primaryKey(),
  year: text("year").notNull(),
  textFr: text("text_fr").notNull(),
  textEn: text("text_en").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const processSteps = pgTable("process_steps", {
  id: serial("id").primaryKey(),
  stepNumber: text("step_number").notNull(),
  titleFr: text("title_fr").notNull(),
  titleEn: text("title_en").default("").notNull(),
  textFr: text("text_fr").notNull(),
  textEn: text("text_en").default("").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").default("").notNull(),
  subject: text("subject").notNull(),
  service: text("service").default("").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pageViews = pgTable(
  "page_views",
  {
    id: serial("id").primaryKey(),
    visitorId: text("visitor_id").notNull(),
    sessionId: text("session_id").notNull(),
    path: text("path").notNull(),
    locale: text("locale").default("fr").notNull(),
    referrer: text("referrer").default("").notNull(),
    deviceType: text("device_type").default("desktop").notNull(),
    browser: text("browser").default("Autre").notNull(),
    durationMs: integer("duration_ms").default(0).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("page_views_created_at_idx").on(table.createdAt),
    index("page_views_session_id_idx").on(table.sessionId),
    index("page_views_visitor_id_idx").on(table.visitorId),
    index("page_views_path_idx").on(table.path),
  ]
);

export const seoSettings = pgTable("seo_settings", {
  id: serial("id").primaryKey(),
  siteUrl: text("site_url").default("https://sgi.bj").notNull(),
  defaultTitleFr: text("default_title_fr").notNull(),
  defaultTitleEn: text("default_title_en").notNull(),
  defaultDescriptionFr: text("default_description_fr").notNull(),
  defaultDescriptionEn: text("default_description_en").notNull(),
  keywordsFr: text("keywords_fr").default("").notNull(),
  keywordsEn: text("keywords_en").default("").notNull(),
  ogTaglineFr: text("og_tagline_fr")
    .default("Voirie • Assainissement • Extrusion Béton")
    .notNull(),
  ogTaglineEn: text("og_tagline_en")
    .default("Roads • Drainage • Concrete Extrusion")
    .notNull(),
  googleVerification: text("google_verification").default("").notNull(),
  bingVerification: text("bing_verification").default("").notNull(),
  yandexVerification: text("yandex_verification").default("").notNull(),
  geoLatitude: text("geo_latitude").default("6.4186").notNull(),
  geoLongitude: text("geo_longitude").default("2.3422").notNull(),
  geoRegion: text("geo_region").default("BJ-AQ").notNull(),
  geoPlacename: text("geo_placename").default("Abomey-Calavi, Bénin").notNull(),
  serviceAreas: jsonb("service_areas").$type<string[]>().notNull(),
  aiSummaryFr: text("ai_summary_fr").default("").notNull(),
  aiSummaryEn: text("ai_summary_en").default("").notNull(),
  allowAiCrawlers: boolean("allow_ai_crawlers").default(true).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
