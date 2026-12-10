import { renderSgiOgImage } from "@/lib/seo/og-card";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "SALEM GROUP INTERNATIONAL (SGI) — Voirie, Assainissement & Extrusion Béton";

export default function OpenGraphImage() {
  return renderSgiOgImage({
    title: "Voirie, Assainissement & Extrusion Béton",
    badge: "BTP & GÉNIE CIVIL",
    subtitle:
      "Entreprise générale de travaux publics — Abomey-Calavi, Bénin • UEMOA • International",
    locale: "fr",
  });
}
