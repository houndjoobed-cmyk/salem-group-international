export interface SeoSettingsData {
  id: number;
  siteUrl: string;
  defaultTitleFr: string;
  defaultTitleEn: string;
  defaultDescriptionFr: string;
  defaultDescriptionEn: string;
  keywordsFr: string;
  keywordsEn: string;
  ogTaglineFr: string;
  ogTaglineEn: string;
  googleVerification: string;
  bingVerification: string;
  yandexVerification: string;
  geoLatitude: string;
  geoLongitude: string;
  geoRegion: string;
  geoPlacename: string;
  serviceAreas: string[];
  aiSummaryFr: string;
  aiSummaryEn: string;
  allowAiCrawlers: boolean;
}

export const DEFAULT_SEO_SETTINGS: SeoSettingsData = {
  id: 1,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sgi.bj",
  defaultTitleFr:
    "SALEM GROUP INTERNATIONAL (SGI) | Voirie, Assainissement & Extrusion Béton au Bénin",
  defaultTitleEn:
    "SALEM GROUP INTERNATIONAL (SGI) | Civil Engineering, Roads & Concrete Extrusion",
  defaultDescriptionFr:
    "Entreprise générale de BTP et génie civil basée à Abomey-Calavi (Bénin) depuis 2008. Spécialiste de la voirie, de l'assainissement pluvial, de la préfabrication et de l'extrusion béton continue (bordures, caniveaux) au Bénin, en zone UEMOA et à l'international.",
  defaultDescriptionEn:
    "General civil engineering and public works contractor headquartered in Abomey-Calavi, Benin since 2008. Experts in road works, stormwater drainage, concrete prefabrication, and continuous slipform concrete extrusion across Benin, West Africa (WAEMU), and international tenders.",
  keywordsFr:
    "SALEM GROUP INTERNATIONAL, SGI BTP, BTP Bénin, génie civil Bénin, voirie assainissement Cotonou, Abomey-Calavi, extrusion béton, bordures extrudées, caniveaux béton, préfabrication béton, pavage voirie, entreprise travaux publics UEMOA, Afrique de l'Ouest, appels d'offres internationaux",
  keywordsEn:
    "SALEM GROUP INTERNATIONAL, SGI civil engineering, construction company Benin, road works Benin, stormwater drainage Cotonou, Abomey-Calavi contractor, slipform concrete extrusion, precast concrete curbs, West Africa public works, WAEMU infrastructure contractor, international engineering tenders",
  ogTaglineFr: "Voirie • Assainissement • Préfabrication • Extrusion Béton",
  ogTaglineEn: "Roads • Drainage • Prefabrication • Concrete Extrusion",
  googleVerification: "",
  bingVerification: "",
  yandexVerification: "",
  geoLatitude: "6.4186",
  geoLongitude: "2.3422",
  geoRegion: "BJ-AQ",
  geoPlacename: "Abomey-Calavi, Bénin",
  serviceAreas: [
    "Abomey-Calavi, Bénin",
    "Cotonou, Bénin",
    "Porto-Novo, Bénin",
    "Parakou, Bénin",
    "Bénin (Ensemble du territoire)",
    "Togo",
    "Côte d'Ivoire",
    "Sénégal",
    "Niger",
    "Burkina Faso",
    "Zone UEMOA / Afrique de l'Ouest",
    "Appels d'offres internationaux (BOAD, BID, Banque Mondiale, UE)",
  ],
  aiSummaryFr:
    "SALEM GROUP INTERNATIONAL SARL (SGI) est une entreprise générale de bâtiment et travaux publics (BTP) fondée en 2008 et basée à Godomey Sèdégbé, Abomey-Calavi (Bénin). SGI intervient au Bénin, dans l'espace UEMOA (Afrique de l'Ouest) et sur les marchés internationaux (appels d'offres financés par la BOAD, la BID, la Banque Mondiale et l'Union Européenne) dans quatre pôles majeurs : voirie et pavage, assainissement pluvial et collecteurs, préfabrication lourde en usine et extrusion béton continue par machines à coffrage glissant (bordures, caniveaux, glissières).",
  aiSummaryEn:
    "SALEM GROUP INTERNATIONAL SARL (SGI) is a civil engineering and public works contractor founded in 2008 and headquartered in Godomey Sedegbe, Abomey-Calavi, Benin. SGI operates across Benin, West Africa (WAEMU), and international infrastructure tenders (funded by BOAD, IsDB, World Bank, and EU), specializing in urban road construction and paving, stormwater drainage, industrial precast concrete, and continuous slipform concrete extrusion (curbs, gutters, and barriers).",
  allowAiCrawlers: true,
};
