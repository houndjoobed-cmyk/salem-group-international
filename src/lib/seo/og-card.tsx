import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

let cachedLogoDataUri: string | null = null;
let cachedFonts: { medium: Buffer; bold: Buffer } | null = null;

function getLogoDataUri(): string {
  if (!cachedLogoDataUri) {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "logo-sgi-transparent.png"
    );
    const buf = fs.readFileSync(logoPath);
    cachedLogoDataUri = `data:image/png;base64,${buf.toString("base64")}`;
  }
  return cachedLogoDataUri;
}

function getOgFonts(): { medium: Buffer; bold: Buffer } | null {
  if (!cachedFonts) {
    try {
      const fontsDir = path.join(process.cwd(), "src", "app", "fonts");
      const medium = fs.readFileSync(
        path.join(fontsDir, "poppins-latin-500-normal.woff")
      );
      const bold = fs.readFileSync(
        path.join(fontsDir, "poppins-latin-700-normal.woff")
      );
      cachedFonts = { medium, bold };
    } catch {
      return null;
    }
  }
  return cachedFonts;
}

export function renderSgiOgImage({
  title,
  badge,
  subtitle,
  locale = "fr",
}: {
  title: string;
  badge?: string;
  subtitle?: string;
  locale?: string;
}): ImageResponse {
  const logoSrc = getLogoDataUri();
  const fonts = getOgFonts();
  const safeTitle = title.trim().slice(0, 115);
  const safeBadge = (badge || "SALEM GROUP INTERNATIONAL").trim().slice(0, 48);
  const safeSubtitle = (
    subtitle ||
    (locale === "en"
      ? "Roads • Stormwater Drainage • Precast & Concrete Extrusion"
      : "Voirie • Assainissement • Préfabrication • Extrusion Béton")
  )
    .trim()
    .slice(0, 145);

  const fontSize = safeTitle.length > 70 ? 40 : safeTitle.length > 45 ? 48 : 54;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #001233 0%, #07225A 55%, #003580 100%)",
          color: "#FFFFFF",
          fontFamily: fonts ? "Poppins" : "sans-serif",
          position: "relative",
        }}
      >
        {/* Top split brand bar */}
        <div style={{ display: "flex", width: "1200px", height: "10px" }}>
          <div style={{ width: "360px", height: "10px", background: "#D90429" }} />
          <div style={{ width: "840px", height: "10px", background: "#1E88E5" }} />
        </div>

        {/* Main content container */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "46px 64px 40px 64px",
          }}
        >
          {/* Header: Brand logo + Page badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "84px",
                  height: "84px",
                  background: "#FFFFFF",
                  padding: "8px",
                  border: "2px solid rgba(255,255,255,0.2)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoSrc}
                  alt="SGI"
                  width={68}
                  height={68}
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    display: "flex",
                    fontSize: "22px",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    color: "#FFFFFF",
                  }}
                >
                  SALEM GROUP INTERNATIONAL
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    color: "#93C5FD",
                    marginTop: "6px",
                  }}
                >
                  VISION • ACTION • EXCELLENCE
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "#D90429",
                color: "#FFFFFF",
                padding: "10px 20px",
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {safeBadge}
            </div>
          </div>

          {/* Center: Title + Subtitle */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              marginTop: "20px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: `${fontSize}px`,
                fontWeight: 700,
                lineHeight: 1.15,
                color: "#FFFFFF",
                maxWidth: "1050px",
              }}
            >
              {safeTitle}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "22px",
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#CBD5E1",
                maxWidth: "980px",
              }}
            >
              {safeSubtitle}
            </div>
          </div>

          {/* Bottom footer strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255,255,255,0.18)",
              paddingTop: "20px",
              fontSize: "16px",
              fontWeight: 500,
              color: "#E2E8F0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{ width: "12px", height: "12px", background: "#D90429" }}
              />
              <span style={{ fontWeight: 700, color: "#FFFFFF" }}>sgi.bj</span>
              <span style={{ color: "#93C5FD" }}>•</span>
              <span>
                {locale === "en"
                  ? "Benin • West Africa (WAEMU) • International"
                  : "Bénin • Afrique de l'Ouest (UEMOA) • International"}
              </span>
            </div>
            <div style={{ display: "flex", color: "#93C5FD" }}>
              {locale === "en"
                ? "Civil Engineering Since 2008"
                : "Génie Civil & BTP depuis 2008"}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(fonts
        ? {
            fonts: [
              {
                name: "Poppins",
                data: fonts.medium,
                weight: 500,
                style: "normal",
              },
              {
                name: "Poppins",
                data: fonts.bold,
                weight: 700,
                style: "normal",
              },
            ],
          }
        : {}),
    }
  );
}
