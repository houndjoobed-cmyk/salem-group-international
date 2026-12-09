import { config } from "dotenv";
config({ path: ".env.local" });

import bcrypt from "bcryptjs";
import { db } from "./index";
import {
  adminUsers,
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
} from "./schema";

async function seed() {
  const adminEmail =
    process.env.ADMIN_EMAIL || "salemgrpupinternational@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "SgiAdmin2026!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  // Clear content tables to guarantee idempotent re-seeding
  await db.delete(projectImages);
  await db.delete(projects);
  await db.delete(services);
  await db.delete(galleryItems);
  await db.delete(teamMembers);
  await db.delete(partners);
  await db.delete(testimonials);
  await db.delete(faqs);
  await db.delete(posts);
  await db.delete(timelineEvents);
  await db.delete(processSteps);
  await db.delete(stats);
  await db.delete(pageSections);
  await db.delete(siteSettings);
  await db.delete(adminUsers);

  await db.insert(adminUsers).values({
    email: adminEmail,
    passwordHash,
  });

  await db.insert(siteSettings).values({
    companyName: "SALEM GROUP INTERNATIONAL SARL",
    sloganFr: "VISION • ACTION • EXCELLENCE",
    sloganEn: "VISION • ACTION • EXCELLENCE",
    phones: [
      "(+229) 01 95 71 95 62",
      "(+229) 01 65 18 56 30",
      "(+229) 01 97 76 14 33",
    ],
    emails: [
      "salemgrpupinternational@gmail.com",
      "salemgroupinternational7@gmail.com",
      "fidel2h@yahoo.fr",
    ],
    addressFr:
      "Îlot C/S/B-M/KPASSELOKOHINTO Boniface, Godomey Sèdégbé, Abomey-Calavi, Bénin",
    addressEn:
      "Plot C/S/B-M/KPASSELOKOHINTO Boniface, Godomey Sèdégbé, Abomey-Calavi, Benin",
    postalBox: "072 BP 315 Cotonou",
    rccm: "RB/ABC/20 B 3072 du 17/04/2020",
    ifu: "3202011407033",
    capital: "5 000 000 FCFA",
    hoursFr: "Lun – Ven : 08h00 – 18h00 | Sam : 08h00 – 13h00",
    hoursEn: "Mon – Fri: 08:00 AM – 06:00 PM | Sat: 08:00 AM – 01:00 PM",
    whatsappUrl: "https://wa.me/22995719562",
    facebookUrl: "",
    linkedinUrl: "",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Godomey+Abomey-Calavi+Benin&output=embed",
  });

  await db.insert(pageSections).values([
    {
      key: "hero",
      titleFr: "Ouvrages de voirie, assainissement et extrusion béton",
      titleEn: "Roadworks, Drainage & Continuous Concrete Extrusion",
      subtitleFr: "SALEM GROUP INTERNATIONAL • BTP AU BÉNIN DEPUIS 2008",
      subtitleEn: "SALEM GROUP INTERNATIONAL • CIVIL WORKS IN BENIN SINCE 2008",
      bodyFr:
        "Caniveaux, collecteurs, dalots, bordures, pavés de 11 cm et extrusion béton continue pour les grands projets routiers au Bénin et dans la sous-région.",
      bodyEn:
        "Storm drains, box culverts, curbs, 11 cm pavers, and continuous slipform concrete extrusion for major infrastructure projects across Benin and West Africa.",
      imageUrl: "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
      secondaryImageUrl: "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
      ctaLabelFr: "Demander un devis",
      ctaLabelEn: "Request a Quote",
      ctaHref: "/contact",
      data: {
        slides: [
          "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
          "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
          "/images/chantiers/bassin-retention-eau-panoramique.jpeg",
          "/images/chantiers/prefabrication-sous-hangar.jpeg",
        ],
        highlights: [
          {
            titleFr: "Cadence Industrielle",
            titleEn: "Industrial Speed",
            textFr:
              "Deux extrudeuses à béton pour couler bordures, caniveaux et DBA en continu sans coffrage.",
            textEn:
              "Two concrete extruders casting curbs, gutters, and concrete barriers continuously without formwork.",
          },
          {
            titleFr: "Qualité & Géométrie",
            titleEn: "Precision Quality",
            textFr:
              "Alignement et pente suivis sur fil de guidage topographique avec fiches de contrôle et PV.",
            textEn:
              "Alignment and slope guided by surveyor tension wire with full QA/QC inspection records.",
          },
          {
            titleFr: "Ouvrage Monolithique",
            titleEn: "Monolithic Durability",
            textFr:
              "Béton coulé en continu sans joints de pose ni risque de descellement sur les grands linéaires.",
            textEn:
              "Continuous monolithic concrete eliminating weak joint lines and displacement risks.",
          },
          {
            titleFr: "Sécurité & Délais",
            titleEn: "Safety & Deadlines",
            textFr:
              "46 professionnels mobilisables, ingénieur HSE dédié et relais garanti par deux machines.",
            textEn:
              "46 mobilizable specialists, dedicated HSE engineer, and dual-machine operational continuity.",
          },
        ],
      },
    },
    {
      key: "about",
      titleFr: "Nous bâtissons pour vous depuis",
      titleEn: "Building infrastructure since",
      subtitleFr: "2008",
      subtitleEn: "2008",
      bodyFr:
        "SALEM GROUP INTERNATIONAL est une entreprise générale de construction béninoise basée à Abomey-Calavi. Depuis 2008, elle réalise des ouvrages d'assainissement et de voirie pour les grandes entreprises de travaux publics actives au Bénin et dans la sous-région — des chantiers Banque mondiale jusqu'à la zone industrielle de Glo-Djigbé.",
      bodyEn:
        "SALEM GROUP INTERNATIONAL is a Beninese civil construction firm headquartered in Abomey-Calavi. Since 2008, we have delivered drainage and road concrete works for top public works contractors across Benin and Togo — from World Bank corridors to the Glo-Djigbé Industrial Zone (GDIZ).",
      imageUrl: "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
      secondaryImageUrl: "/images/chantiers/equipe-prefabrication-hangar.jpeg",
      ctaLabelFr: "En savoir plus",
      ctaLabelEn: "Know More",
      ctaHref: "/a-propos",
      data: {
        visionFr:
          "Devenir une référence béninoise des ouvrages de voirie et d'assainissement, grâce à des méthodes industrielles comme l'extrusion béton.",
        visionEn:
          "To become Benin's benchmark contractor for road and drainage concrete structures through industrial methods such as slipform extrusion.",
        actionFr:
          "Mobiliser rapidement des équipes encadrées et un matériel adapté aux grands linéaires, sur tout le territoire.",
        actionEn:
          "Rapidly mobilize supervised crews and specialized equipment tailored to high-volume linear works nationwide.",
        excellenceFr:
          "Livrer des ouvrages conformes aux prescriptions, dans les délais, avec une sécurité exemplaire sur chantier.",
        excellenceEn:
          "Deliver compliant works strictly on schedule with exemplary on-site health, safety, and environmental standards.",
        bulletsFr: [
          "1,76 milliard FCFA de travaux réalisés sur 12 marchés",
          "2 extrudeuses à béton réceptionnées en octobre 2026",
          "Projet de centrale à béton en préparation à Abomey-Calavi",
        ],
        bulletsEn: [
          "1.76 billion FCFA in works completed across 12 contracts",
          "2 concrete extruders commissioned in October 2026",
          "Dedicated concrete batching plant project underway",
        ],
      },
    },
    {
      key: "extrusion_banner",
      titleFr: "L'extrusion béton continue : une avancée majeure pour vos chantiers",
      titleEn: "Continuous Concrete Extrusion: A Major Leap for Your Road Lots",
      subtitleFr: "OCTOBRE 2026 • 2 EXTRUDEUSES OPÉRATIONNELLES",
      subtitleEn: "OCTOBER 2026 • 2 OPERATIONAL EXTRUDERS",
      bodyFr:
        "L'extrudeuse reçoit un béton ferme dans sa trémie, le vibre puis le pousse à travers un moule au profil de l'ouvrage. Guidée par un fil tendu le long de l'implantation topographique, elle avance en continu : bordures, bordures + caniveaux en une passe et DBA sortent finis derrière elle.",
      bodyEn:
        "The slipform extruder receives stiff concrete into its hopper, vibrates it, and pushes it through a custom profile mold. Guided by a tensioned surveyor wire, it advances continuously: curbs, combined curb-and-gutter profiles, and concrete barriers emerge finished without formwork.",
      imageUrl: "/images/chantiers/pose-bordures-voirie-01.jpeg",
      secondaryImageUrl: "/images/chantiers/accotement-betonne-route.jpeg",
      ctaLabelFr: "Découvrir l'extrusion",
      ctaLabelEn: "Explore Extrusion",
      ctaHref: "/metiers/extrusion-beton",
      data: {
        profilesFr: [
          "Bordures de trottoir et d'îlot",
          "Bordure + caniveau en une seule passe",
          "DBA (Dispositif en Béton Adhérent / séparateur)",
        ],
        profilesEn: [
          "Roadway and median curbs",
          "Combined curb and gutter in one pass",
          "Concrete safety barriers (DBA)",
        ],
      },
    },
    {
      key: "equipment",
      titleFr: "Équipes & Moyens Matériels",
      titleEn: "Workforce & Equipment Fleet",
      subtitleFr: "46 PERSONNES MOBILISABLES & PARC COMPLET",
      subtitleEn: "46 SPECIALISTS & DEDICATED FLEET",
      bodyFr:
        "Conducteurs des travaux, chefs de chantier, chefs d'équipe ferraillage, préfabrication, pose, maçonnerie et coffrage, agents HSE — appuyés par nos 2 extrudeuses, camions de transport, tables de préfabrication et coffrages.",
      bodyEn:
        "Works superintendents, site foremen, rebar, precast, paving, masonry, formwork crew leaders, and HSE officers — backed by our 2 extruders, crane trucks, precast tables, and steel formwork panels.",
      imageUrl: "/images/chantiers/levage-camion-grue.jpeg",
      secondaryImageUrl: "/images/chantiers/prefabrication-sous-hangar.jpeg",
      ctaLabelFr: "Nous contacter",
      ctaLabelEn: "Contact Us",
      ctaHref: "/contact",
      data: {
        items: [
          {
            titleFr: "Extrusion béton",
            titleEn: "Concrete Extrusion",
            detailFr:
              "2 extrudeuses à béton pour bordures, caniveaux et DBA coulés en continu.",
            detailEn:
              "2 concrete slipform extruders for continuous curbs, gutters, and barriers.",
          },
          {
            titleFr: "Transport et levage",
            titleEn: "Transport & Lifting",
            detailFr:
              "Camion 10 roues, camion grue 10 tonnes, deux pick-up et un 4x4.",
            detailEn:
              "10-wheeler truck, 10-ton crane truck, two pickup trucks, and one 4x4.",
          },
          {
            titleFr: "Préfabrication",
            titleEn: "Precast Yard",
            detailFr:
              "6 tables de préfabrication, 4 000 palettes à pavés, 4 bétonnières et 16 vibreurs.",
            detailEn:
              "6 precast tables, 4,000 paver pallets, 4 concrete mixers, and 16 vibrators.",
          },
          {
            titleFr: "Coffrage & Compactage",
            titleEn: "Formwork & Compaction",
            detailFr:
              "300 panneaux de voile, 150 panneaux de radier, compacteur, compacteur à main et 2 plaques vibrantes.",
            detailEn:
              "300 wall panels, 150 slab panels, roller compactor, hand compactor, and 2 vibratory plates.",
          },
        ],
      },
    },
  ]);

  await db.insert(stats).values([
    {
      value: "18",
      suffix: "ans",
      labelFr: "d'expérience terrain depuis 2008",
      labelEn: "years of field experience since 2008",
      sortOrder: 1,
    },
    {
      value: "12",
      suffix: "",
      labelFr: "marchés exécutés au Bénin et au Togo",
      labelEn: "contracts completed in Benin & Togo",
      sortOrder: 2,
    },
    {
      value: "1.76",
      suffix: "Md",
      labelFr: "FCFA de travaux réalisés",
      labelEn: "B FCFA in delivered works",
      sortOrder: 3,
    },
    {
      value: "2",
      suffix: "",
      labelFr: "extrudeuses à béton opérationnelles",
      labelEn: "operational concrete extruders",
      sortOrder: 4,
    },
    {
      value: "46",
      suffix: "",
      labelFr: "personnes mobilisables sur chantier",
      labelEn: "mobilizable site specialists",
      sortOrder: 5,
    },
    {
      value: "3",
      suffix: "",
      labelFr: "marchés sous financement Banque mondiale",
      labelEn: "World Bank-funded road contracts",
      sortOrder: 6,
    },
  ]);

  await db.insert(services).values([
    {
      slug: "assainissement-drainage",
      titleFr: "Assainissement et drainage",
      titleEn: "Drainage & Stormwater Works",
      categoryFr: "OUVRAGES HYDRAULIQUES",
      categoryEn: "HYDRAULIC STRUCTURES",
      excerptFr:
        "Caniveaux coulés en place et préfabriqués, collecteurs, dalots, fossés et perrés bétonnés pour l'évacuation des eaux pluviales.",
      excerptEn:
        "Cast-in-place and precast concrete gutters, box culverts, collectors, ditches, and reinforced slope linings for road drainage.",
      contentFr:
        "Nos équipes réalisent les ouvrages d'évacuation des eaux pluviales des projets routiers et urbains, en béton coulé sur place comme en éléments préfabriqués :\n\n• Caniveaux coulés en place : caniveaux en béton armé réalisés directement dans la tranchée.\n• Caniveaux préfabriqués : éléments produits sur nos aires de préfabrication de chantier, puis posés avec précision.\n• Collecteurs et dalots : ouvrages de franchissement et de collecte en béton armé coulé sur place.\n• Fossés et perrés bétonnés : revêtement des fossés et protection des talus en dalles alvéolées et béton.",
      contentEn:
        "Our teams build stormwater drainage structures for highway and urban road projects using both cast-in-place and precast concrete:\n\n• Cast-in-place gutters: reinforced concrete channels formed and poured directly in trench.\n• Precast gutters: standardized elements manufactured on site precast yards and installed to grade.\n• Collectors and box culverts: cast-in-place reinforced concrete crossing and main drainage structures.\n• Ditches and concrete revetments: lined channels and cellular concrete slab slope protection.",
      icon: "Droplets",
      imageUrl: "/images/chantiers/caniveau-coule-en-place-01.jpeg",
      sortOrder: 1,
      published: true,
    },
    {
      slug: "voirie-pavage",
      titleFr: "Voirie et pavage",
      titleEn: "Urban Roads & Paving",
      categoryFr: "AMÉNAGEMENT ROUTIER",
      categoryEn: "ROAD INFRASTRUCTURE",
      excerptFr:
        "Bordures, pavage en pavés de 11 cm, trottoirs et terre-pleins centraux bétonnés, plateformes et protection de talus.",
      excerptEn:
        "Curb installation, 11 cm concrete block paving, sidewalks, central medians, industrial platforms, and embankment protection.",
      contentFr:
        "Sur les chantiers de construction et de réhabilitation de routes, nous réalisons l'ensemble des ouvrages en béton qui accompagnent la chaussée :\n\n• Bordures : pose de bordures préfabriquées ou coulées en continu par extrusion.\n• Pavage : pose de pavés autobloquants et rectangulaires, dont nos pavés de 11 cm produits sur chantier.\n• Trottoirs et terre-pleins : trottoirs, accotements et terre-pleins centraux en béton.\n• Plateformes et aménagements urbains : plateformes industrielles, allées bétonnées et voiries urbaines.\n• Protection de talus : perrés en dalles béton alvéolées sur les talus routiers et bassins de rétention.",
      contentEn:
        "On road construction and rehabilitation contracts, we execute all concrete roadside and pavement finishing works:\n\n• Curbs: installation of precast curbs or continuous slipform-extruded curbs.\n• Paving: interlocking and rectangular concrete pavers, including heavy-duty 11 cm pavers produced on site.\n• Sidewalks & medians: reinforced concrete shoulders, pedestrian walkways, and central medians.\n• Industrial platforms: concrete aprons, alleys, and urban streetscapes.\n• Slope protection: cellular concrete revetments for highway embankments and retention basins.",
      icon: "Route",
      imageUrl: "/images/chantiers/pavage-finition-paves-11cm.jpeg",
      sortOrder: 2,
      published: true,
    },
    {
      slug: "prefabrication-beton",
      titleFr: "Préfabrication béton",
      titleEn: "Concrete Precasting",
      categoryFr: "PRODUCTION EN SÉRIE",
      categoryEn: "SERIAL PRODUCTION",
      excerptFr:
        "Aires de préfabrication installées au plus près des chantiers : pavés de 11 cm, bordures, caniveaux et dalles alvéolées.",
      excerptEn:
        "On-site precast yards producing heavy-duty 11 cm pavers, curbs, drainage channels, and cellular slope slabs.",
      contentFr:
        "Nos aires de préfabrication, installées au plus près des chantiers (notamment à Glo-Djigbé GDIZ), garantissent une production continue et maîtrisée :\n\n• Pavés de 11 cm : production sur palettes, cure sous hangar et stockage avant pose.\n• Bordures : bordures de trottoir et d'îlot produites en série.\n• Caniveaux et dalles alvéolées : éléments préfabriqués pour une pose rapide sur chantier.\n• Moyens dédiés : 6 tables de préfabrication, 4 000 palettes à pavés, 4 bétonnières et 16 vibreurs.",
      contentEn:
        "Our precast yards, deployed directly near major sites such as the Glo-Djigbé Industrial Zone (GDIZ), ensure controlled serial production:\n\n• 11 cm pavers: pallet production, sheltered curing, and high-volume yard stockpiling.\n• Curbs: serial manufacturing of roadway and island curbs.\n• Precast gutters & cellular slabs: ready-to-install components for rapid linear progress.\n• Dedicated equipment: 6 precast tables, 4,000 paver pallets, 4 mixers, and 16 concrete vibrators.",
      icon: "Layers",
      imageUrl: "/images/chantiers/prefabrication-sous-hangar.jpeg",
      sortOrder: 3,
      published: true,
    },
    {
      slug: "extrusion-beton",
      titleFr: "Extrusion béton continue",
      titleEn: "Continuous Concrete Extrusion",
      categoryFr: "INNOVATION OCT. 2026",
      categoryEn: "OCT 2026 INNOVATION",
      excerptFr:
        "Deux extrudeuses à béton réceptionnées en octobre 2026 pour couler bordures, caniveaux et DBA en continu, sans coffrage.",
      excerptEn:
        "Two concrete slipform extruders commissioned in October 2026 to cast curbs, gutters, and barriers continuously without formwork.",
      contentFr:
        "En octobre 2026, SALEM GROUP INTERNATIONAL a réceptionné deux extrudeuses à béton de dernière génération. L'extrudeuse reçoit un béton ferme dans sa trémie, le vibre puis le pousse à travers un moule au profil de l'ouvrage. Guidée par un fil tendu le long de l'implantation topographique, elle avance en continu : l'ouvrage sort fini derrière elle. Il ne reste qu'à scier les joints et assurer la cure.\n\nCe que l'extrusion apporte à vos chantiers :\n• Cadence : production continue, bien plus rapide que la préfabrication et la pose élément par élément.\n• Qualité : géométrie régulière, alignement et pente suivis par la machine sur le fil de guidage.\n• Durabilité : ouvrage monolithique, sans joints de pose ni risque de descellement.\n• Économie : suppression du coffrage, réduction de la main-d'œuvre et de la manutention.\n• Continuité : deux machines opérationnelles permettant le travail sur deux fronts ou le relais immédiat, complétées par notre projet de centrale à béton.",
      contentEn:
        "In October 2026, SALEM GROUP INTERNATIONAL commissioned two concrete slipform extruders. The machine receives low-slump concrete in its hopper, vibrates it, and extrudes it through a precision profile mold along a tensioned surveyor wire — delivering a finished monolithic structure continuously without formwork.\n\nKey benefits for your roadworks:\n• Speed: continuous linear output far exceeding traditional precast element placement.\n• Geometry: uniform cross-section, alignment, and grade controlled on guide wire.\n• Durability: monolithic concrete with no weak mortar joints or loose blocks.\n• Economy: zero formwork, reduced manual handling, and lower labor overhead.\n• Continuity: two machines enabling dual-front operations or immediate backup, supported by our upcoming concrete batching plant.",
      icon: "Zap",
      imageUrl: "/images/chantiers/pose-bordures-voirie-01.jpeg",
      sortOrder: 4,
      published: true,
    },
    {
      slug: "construction-metallique",
      titleFr: "Construction métallique",
      titleEn: "Structural Steel & Rebar",
      categoryFr: "STRUCTURES & ARMATURES",
      categoryEn: "STEEL & REINFORCEMENT",
      excerptFr:
        "Ouvrages et structures métalliques de chantier et de bâtiment, façonnage de cages d'armatures et charpentes.",
      excerptEn:
        "Site and building steel structures, custom reinforcement rebar cages, and structural metal fabrication.",
      contentFr:
        "Pour compléter nos ouvrages en béton armé, nos équipes assurent la fabrication et l'assemblage d'ouvrages et structures métalliques de chantier et de bâtiment, ainsi que le ferraillage et le façonnage de cages d'armatures pour dalots, collecteurs et fondations.",
      contentEn:
        "To complement our reinforced concrete works, our metalworks crew fabricates and erects site and building steel structures as well as precision rebar cages for box culverts, collectors, and foundations.",
      icon: "Wrench",
      imageUrl: "/images/chantiers/coffrage-armature-collecteur.jpeg",
      sortOrder: 5,
      published: true,
    },
    {
      slug: "topographie-menuiserie",
      titleFr: "Topographie et menuiserie",
      titleEn: "Land Surveying & Formwork Carpentry",
      categoryFr: "INGÉNIERIE & COFFRAGE",
      categoryEn: "SURVEYING & CARPENTRY",
      excerptFr:
        "Implantation et suivi topographique des ouvrages sous la conduite de notre ingénieur géomètre topographe, et travaux de menuiserie.",
      excerptEn:
        "Precision setting-out and topographic monitoring led by our in-house survey engineer, plus specialized formwork carpentry.",
      contentFr:
        "Chaque ouvrage débute par une implantation rigoureuse. Sous la conduite de notre ingénieur géomètre topographe (7 ans d'expérience), notre brigade topo assure le levé, le piquetage, la pose des fils de guidage pour les extrudeuses et le contrôle géométrique avant réception. Nos équipes réalisent également les travaux de menuiserie et de coffrage bois/métal (300 panneaux de voile, 150 panneaux de radier).",
      contentEn:
        "Every structure starts with accurate setting-out. Led by our senior topographic survey engineer, our survey crew handles leveling, stakeout, guide-wire setup for slipform extruders, and as-built geometric verification, paired with expert formwork carpentry (300 wall panels and 150 slab panels).",
      icon: "Compass",
      imageUrl: "/images/chantiers/ferraillage-caniveau-tranchee.jpeg",
      sortOrder: 6,
      published: true,
    },
  ]);

  const insertedProjects = await db
    .insert(projects)
    .values([
      {
        slug: "gdiz-glo-djigbe",
        titleFr:
          "Aménagement, assainissement, pavage et bitumage des routes de la zone industrielle de Glo-Djigbé (GDIZ)",
        titleEn:
          "Development, Drainage, Paving & Road Surfacing at Glo-Djigbé Industrial Zone (GDIZ)",
        client: "PORTEO-BTP",
        period: "2021 – en cours",
        amountFcfa: 320000000,
        location: "Glo-Djigbé, Abomey-Calavi, Bénin",
        funder: "SIPI-Bénin / Partenariat public-privé",
        descriptionFr:
          "Préfabrication et pose de bordures et de caniveaux, préfabrication et pose de pavés lourds de 11 cm, réalisation de collecteurs, allées bétonnées et dallages coulés en place sur le site stratégique de la GDIZ.",
        descriptionEn:
          "Precasting and installation of curbs and drainage channels, production and laying of heavy-duty 11 cm pavers, cast-in-place collectors, and concrete industrial slabs across the GDIZ industrial hub.",
        coverUrl: "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
        featured: true,
        sortOrder: 1,
        published: true,
      },
      {
        slug: "colodo-route",
        titleFr:
          "Réhabilitation, assainissement et bitumage de la route Comè-Lokossa-Dogbo (COLODO)",
        titleEn:
          "Rehabilitation, Drainage & Asphalt Works on the Comè-Lokossa-Dogbo Road (COLODO)",
        client: "EBOMAF",
        period: "2015 – 2019",
        amountFcfa: 225000000,
        location: "Comè – Lokossa – Dogbo, Bénin",
        funder: "État béninois",
        descriptionFr:
          "Préfabrication et pose de bordures et de caniveaux, pose de pavés et réalisation de dalots en béton armé coulés en place le long de l'axe Comè-Lokossa-Dogbo.",
        descriptionEn:
          "Precasting and installation of curbs and storm drains, block paving, and cast-in-place reinforced concrete box culverts along the Comè-Lokossa-Dogbo corridor.",
        coverUrl: "/images/chantiers/bassin-retention-eau-panoramique.jpeg",
        featured: true,
        sortOrder: 2,
        published: true,
      },
      {
        slug: "rn2-parakou-beroubouay",
        titleFr:
          "Réhabilitation de la route inter-États n° 2, Parakou-Bembèrèkè-Béroubouay (143 km), lots 2 et 3",
        titleEn:
          "Rehabilitation of Interstate Highway RN2, Parakou-Bembèrèkè-Béroubouay (143 km), Lots 2 & 3",
        client: "RCC Nigeria Ltd",
        period: "2011 – 2013",
        amountFcfa: 217112871,
        location: "Parakou – Bembèrèkè – Béroubouay, Bénin",
        funder: "Banque mondiale",
        descriptionFr:
          "Préfabrication et pose de bordures et de caniveaux, réalisation de caniveaux et de dalots coulés en place sur un axe inter-États stratégique de 143 km financé par la Banque mondiale.",
        descriptionEn:
          "Precasting and placement of curbs and drains, cast-in-place gutters and box culverts across 143 km of World Bank-funded interstate highway corridor.",
        coverUrl: "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
        featured: true,
        sortOrder: 3,
        published: true,
      },
      {
        slug: "porto-novo-pag",
        titleFr:
          "Réhabilitation, assainissement et bitumage dans la ville de Porto-Novo (PAG)",
        titleEn:
          "Urban Road Rehabilitation, Drainage & Paving in Porto-Novo (PAG)",
        client: "OFMAS",
        period: "2018 – 2020",
        amountFcfa: 200000000,
        location: "Porto-Novo, Bénin",
        funder: "État béninois (PAG)",
        descriptionFr:
          "Préfabrication et pose de bordures et de caniveaux, pose de pavés urbains et réalisation de plateformes bétonnées dans la capitale Porto-Novo.",
        descriptionEn:
          "Precasting and installation of urban curbs and gutters, street paving, and concrete platforms throughout Porto-Novo under the Government Action Program.",
        coverUrl: "/images/chantiers/pavage-finition-paves-11cm.jpeg",
        featured: false,
        sortOrder: 4,
        published: true,
      },
      {
        slug: "atakpame-blitta-togo",
        titleFr:
          "Réhabilitation et renforcement du tronçon Atakpamé-Blitta (102 km), lots 1 et 2, Togo",
        titleEn:
          "Rehabilitation & Strengthening of Atakpamé-Blitta Highway (102 km), Lots 1 & 2, Togo",
        client: "SBI International Holdings AG",
        period: "2014 – 2015",
        amountFcfa: 180990244,
        location: "Atakpamé – Blitta, Togo",
        funder: "Banque mondiale",
        descriptionFr:
          "Réalisation de caniveaux et de dalots coulés en place et pose de bordures sur 102 km de route nationale au Togo, sanctionnée par une attestation de bonne exécution.",
        descriptionEn:
          "Cast-in-place drainage channels, box culverts, and curb works across 102 km in Togo, awarded with a formal Certificate of Satisfactory Execution.",
        coverUrl: "/images/chantiers/perre-dalles-alveolees-talus-01.jpeg",
        featured: false,
        sortOrder: 5,
        published: true,
      },
      {
        slug: "godomey-abomey-calavi",
        titleFr:
          "Aménagement en 2x2 voies de la sortie nord-ouest de Cotonou, Godomey-Abomey-Calavi (10,5 km)",
        titleEn:
          "2x2 Lane Expansion of Cotonou Northwest Exit, Godomey-Abomey-Calavi (10.5 km)",
        client: "RCC Nigeria Ltd",
        period: "2008 – 2010",
        amountFcfa: 137772046,
        location: "Godomey – Abomey-Calavi, Bénin",
        funder: "Banque mondiale / État béninois",
        descriptionFr:
          "Préfabrication et pose de bordures et de caniveaux, pose de pavés et ouvrages de voirie sur l'axe majeur 2x2 voies reliant Godomey à Abomey-Calavi.",
        descriptionEn:
          "Precasting and installation of curbs, drains, and block paving along the flagship 10.5 km 2x2 highway exit connecting Godomey and Abomey-Calavi.",
        coverUrl: "/images/chantiers/chantier-voirie-urbaine-01.jpeg",
        featured: false,
        sortOrder: 6,
        published: true,
      },
    ])
    .returning();

  if (insertedProjects[0]) {
    await db.insert(projectImages).values([
      {
        projectId: insertedProjects[0].id,
        imageUrl: "/images/chantiers/prefabrication-sous-hangar.jpeg",
        captionFr: "Aire de préfabrication de bordures — GDIZ",
        captionEn: "Curb precast yard — GDIZ",
        sortOrder: 1,
      },
      {
        projectId: insertedProjects[0].id,
        imageUrl: "/images/chantiers/paves-autobloquants-cure-01.jpeg",
        captionFr: "Pavés de 11 cm en cure — SIPI-Bénin / GDIZ",
        captionEn: "11 cm pavers curing — SIPI-Benin / GDIZ",
        sortOrder: 2,
      },
    ]);
  }

  await db.insert(galleryItems).values([
    {
      imageUrl: "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
      captionFr: "Bétonnage d'un terre-plein central à la toupie",
      captionEn: "Ready-mix concrete pouring of a central median",
      category: "voirie",
      sortOrder: 1,
    },
    {
      imageUrl: "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
      captionFr: "Aménagement de voirie urbaine et terre-plein bétonné",
      captionEn: "Urban roadworks and reinforced concrete median",
      category: "voirie",
      sortOrder: 2,
    },
    {
      imageUrl: "/images/chantiers/caniveaux-prefabriques-01.jpeg",
      captionFr: "Caniveaux préfabriqués en béton armé prêts à la pose",
      captionEn: "Precast reinforced concrete drainage channels ready for placement",
      category: "assainissement",
      sortOrder: 3,
    },
    {
      imageUrl: "/images/chantiers/caniveau-coule-en-place-01.jpeg",
      captionFr: "Caniveau en béton armé coulé en place en bordure de voie",
      captionEn: "Cast-in-place reinforced concrete roadside gutter",
      category: "assainissement",
      sortOrder: 4,
    },
    {
      imageUrl: "/images/chantiers/ferraillage-caniveau-tranchee.jpeg",
      captionFr: "Ferraillage et coffrage d'un caniveau en tranchée",
      captionEn: "Rebar cage and formwork inside drainage trench",
      category: "assainissement",
      sortOrder: 5,
    },
    {
      imageUrl: "/images/chantiers/coffrage-armature-collecteur.jpeg",
      captionFr: "Coffrage et armature d'un ouvrage collecteur",
      captionEn: "Formwork and reinforcement for main stormwater collector",
      category: "assainissement",
      sortOrder: 6,
    },
    {
      imageUrl: "/images/chantiers/prefabrication-sous-hangar.jpeg",
      captionFr: "Aire de préfabrication sous hangar — bordures et pavés",
      captionEn: "Sheltered precast production yard — curbs and pavers",
      category: "prefabrication",
      sortOrder: 7,
    },
    {
      imageUrl: "/images/chantiers/equipe-prefabrication-hangar.jpeg",
      captionFr: "Nos équipes de préfabrication sur aire de chantier",
      captionEn: "Our precast concrete crews at work",
      category: "prefabrication",
      sortOrder: 8,
    },
    {
      imageUrl: "/images/chantiers/paves-autobloquants-cure-01.jpeg",
      captionFr: "Pavés autobloquants de 11 cm en phase de cure",
      captionEn: "Heavy-duty 11 cm interlocking pavers during curing",
      category: "prefabrication",
      sortOrder: 9,
    },
    {
      imageUrl: "/images/chantiers/stockage-paves-grand-lineaire.jpeg",
      captionFr: "Stockage haute capacité de pavés sur palettes",
      captionEn: "High-capacity stockpiling of palletized concrete pavers",
      category: "prefabrication",
      sortOrder: 10,
    },
    {
      imageUrl: "/images/chantiers/pavage-finition-paves-11cm.jpeg",
      captionFr: "Pavage terminé en pavés de 11 cm — SIPI-Bénin",
      captionEn: "Completed 11 cm block paving — SIPI-Benin",
      category: "voirie",
      sortOrder: 11,
    },
    {
      imageUrl: "/images/chantiers/pose-bordures-voirie-01.jpeg",
      captionFr: "Réalisation de bordures continues en accotement",
      captionEn: "Continuous roadside curb installation",
      category: "extrusion",
      sortOrder: 12,
    },
    {
      imageUrl: "/images/chantiers/accotement-betonne-route.jpeg",
      captionFr: "Accotement et bordure bétonnés en continu",
      captionEn: "Continuous concrete shoulder and curbing",
      category: "extrusion",
      sortOrder: 13,
    },
    {
      imageUrl: "/images/chantiers/perre-dalles-alveolees-talus-01.jpeg",
      captionFr: "Perré en dalles béton alvéolées pour protection de talus",
      captionEn: "Cellular concrete slab revetment for embankment protection",
      category: "talus",
      sortOrder: 14,
    },
    {
      imageUrl: "/images/chantiers/bassin-retention-eau-panoramique.jpeg",
      captionFr: "Bassins de rétention d'eau revêtus de dalles alvéolées",
      captionEn: "Stormwater retention basin lined with cellular concrete slabs",
      category: "talus",
      sortOrder: 15,
    },
    {
      imageUrl: "/images/chantiers/levage-camion-grue.jpeg",
      captionFr: "Manutention et pose au camion grue 10 tonnes",
      captionEn: "Heavy precast handling with 10-ton crane truck",
      category: "assainissement",
      sortOrder: 16,
    },
  ]);

  await db.insert(teamMembers).values([
    {
      name: "HOUEKIN HANGBE C. Fidèle",
      roleFr: "Directeur général (Gérant)",
      roleEn: "Managing Director",
      qualificationFr: "Ingénieur génie civil / manager de projet",
      qualificationEn: "Civil Engineer / Project Manager",
      yearsExperience: 16,
      photoUrl: "/images/chantiers/equipe-prefabrication-hangar.jpeg",
      sortOrder: 1,
    },
    {
      name: "BALOITCHA Esaie",
      roleFr: "Directeur technique",
      roleEn: "Technical Director",
      qualificationFr:
        "Ingénieur génie civil, management de projets de construction",
      qualificationEn: "Civil Engineer, Construction Project Management",
      yearsExperience: 14,
      photoUrl: "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
      sortOrder: 2,
    },
    {
      name: "TOUMENOU Liberty",
      roleFr: "Directeur technique",
      roleEn: "Technical Director",
      qualificationFr: "Ingénieur génie civil",
      qualificationEn: "Civil Engineer",
      yearsExperience: 12,
      photoUrl: "/images/chantiers/betonnage-terre-plein-toupie.jpeg",
      sortOrder: 3,
    },
    {
      name: "AGOSSOU Norbert",
      roleFr: "Conducteur des travaux terrassement",
      roleEn: "Earthworks Superintendent",
      qualificationFr: "Ingénieur des travaux",
      qualificationEn: "Works Engineer",
      yearsExperience: 16,
      photoUrl: "/images/chantiers/levage-camion-grue.jpeg",
      sortOrder: 4,
    },
    {
      name: "OUSMANE Issaka",
      roleFr: "Conducteur des travaux",
      roleEn: "Site Superintendent",
      qualificationFr: "Licence professionnelle génie civil",
      qualificationEn: "B.Sc. Civil Engineering",
      yearsExperience: 9,
      photoUrl: "/images/chantiers/pose-bordures-voirie-01.jpeg",
      sortOrder: 5,
    },
    {
      name: "YEHOUENOU Romuald",
      roleFr: "Chef de chantier ouvrages",
      roleEn: "Structures Site Foreman",
      qualificationFr: "Technicien industriel en génie civil",
      qualificationEn: "Civil Engineering Industrial Technician",
      yearsExperience: 10,
      photoUrl: "/images/chantiers/ferraillage-caniveau-tranchee.jpeg",
      sortOrder: 6,
    },
    {
      name: "HINSOU Michael",
      roleFr: "Chef brigade topo",
      roleEn: "Lead Survey Engineer",
      qualificationFr: "Ingénieur géomètre topographe",
      qualificationEn: "Topographic Survey Engineer",
      yearsExperience: 7,
      photoUrl: "/images/chantiers/chantier-voirie-urbaine-01.jpeg",
      sortOrder: 7,
    },
    {
      name: "ADISSOTOUN Koffi",
      roleFr: "Expert environnementaliste",
      roleEn: "HSE & Environmental Specialist",
      qualificationFr: "Ingénieur HSE",
      qualificationEn: "HSE Engineer",
      yearsExperience: 5,
      photoUrl: "/images/chantiers/bassin-retention-eau-panoramique.jpeg",
      sortOrder: 8,
    },
  ]);

  await db.insert(partners).values([
    {
      name: "RCC Nigeria Ltd",
      type: "entreprise",
      subtitleFr: "Reynolds Construction Company — 355 M FCFA",
      subtitleEn: "Reynolds Construction Company — 355M FCFA",
      sortOrder: 1,
    },
    {
      name: "PORTEO-BTP",
      type: "entreprise",
      subtitleFr: "Zone industrielle GDIZ — 320 M FCFA",
      subtitleEn: "GDIZ Industrial Zone — 320M FCFA",
      sortOrder: 2,
    },
    {
      name: "NSE & CGTS",
      type: "entreprise",
      subtitleFr: "Entreprises générales — 250 M FCFA",
      subtitleEn: "General Contractors — 250M FCFA",
      sortOrder: 3,
    },
    {
      name: "EBOMAF",
      type: "entreprise",
      subtitleFr: "Route COLODO — 225 M FCFA",
      subtitleEn: "COLODO Highway — 225M FCFA",
      sortOrder: 4,
    },
    {
      name: "OFMAS",
      type: "entreprise",
      subtitleFr: "Voiries Porto-Novo PAG — 200 M FCFA",
      subtitleEn: "Porto-Novo PAG — 200M FCFA",
      sortOrder: 5,
    },
    {
      name: "SBI International",
      type: "entreprise",
      subtitleFr: "Holdings AG (Togo) — 181 M FCFA",
      subtitleEn: "Holdings AG (Togo) — 181M FCFA",
      sortOrder: 6,
    },
    {
      name: "ADÉOTI SA",
      type: "entreprise",
      subtitleFr: "Partenaire historique — 111 M FCFA",
      subtitleEn: "Founding Partner — 111M FCFA",
      sortOrder: 7,
    },
    {
      name: "COLAS",
      type: "entreprise",
      subtitleFr: "Entreprise générale BTP",
      subtitleEn: "Major Civil Contractor",
      sortOrder: 8,
    },
    {
      name: "Banque mondiale",
      type: "bailleur",
      subtitleFr: "3 marchés financés au Bénin & Togo",
      subtitleEn: "3 funded projects in Benin & Togo",
      sortOrder: 9,
    },
    {
      name: "SIPI-Bénin",
      type: "bailleur",
      subtitleFr: "Zone industrielle de Glo-Djigbé — 120 M FCFA",
      subtitleEn: "Glo-Djigbé Industrial Zone — 120M FCFA",
      sortOrder: 10,
    },
    {
      name: "État béninois",
      type: "bailleur",
      subtitleFr: "Maître d'ouvrage public",
      subtitleEn: "Public Contracting Authority",
      sortOrder: 11,
    },
    {
      name: "Mairie de Lokossa",
      type: "bailleur",
      subtitleFr: "Maître d'ouvrage public",
      subtitleEn: "Municipal Authority",
      sortOrder: 12,
    },
  ]);

  await db.insert(testimonials).values([
    {
      author: "Attestation de bonne exécution n° 1",
      organization: "RCC Nigeria Ltd — Route Inter-États RN2 (143 km)",
      quoteFr:
        "Travaux de préfabrication et pose de bordures, caniveaux et dalots coulés en place sur les lots 2 et 3 de la route Parakou-Bembèrèkè-Béroubouay (217 112 871 FCFA, financement Banque mondiale), exécutés conformément aux prescriptions techniques et aux délais.",
      quoteEn:
        "Precasting and placement of curbs, gutters, and cast-in-place box culverts on Lots 2 & 3 of the Parakou-Bembèrèkè-Béroubouay highway (217,112,871 FCFA, World Bank funded), delivered to technical specifications and schedule.",
      sortOrder: 1,
    },
    {
      author: "Attestation de bonne exécution n° 2",
      organization: "SBI International Holdings AG — Tronçon Atakpamé-Blitta (Togo)",
      quoteFr:
        "Réalisation complète des caniveaux et dalots coulés en place et pose de bordures sur 102 km au Togo (180 990 244 FCFA, financement Banque mondiale), validée par une attestation officielle de bonne exécution.",
      quoteEn:
        "Execution of cast-in-place drains, box culverts, and curb installation over 102 km on the Atakpamé-Blitta road in Togo (180,990,244 FCFA, World Bank funded), formally certified for quality execution.",
      sortOrder: 2,
    },
    {
      author: "Attestation de bonne exécution n° 3",
      organization: "RCC Nigeria Ltd — Sortie Nord-Ouest Cotonou (2x2 voies)",
      quoteFr:
        "Aménagement de l'axe Godomey-Abomey-Calavi sur 10,5 km (137 772 046 FCFA) : préfabrication et pose rigoureuse des bordures, caniveaux et pavés sous circulation dense, sans compromis sur la sécurité.",
      quoteEn:
        "Upgrading of the 10.5 km Godomey-Abomey-Calavi 2x2 highway exit (137,772,046 FCFA): rigorous precasting and installation of curbs, drains, and pavers under active traffic conditions.",
      sortOrder: 3,
    },
  ]);

  await db.insert(faqs).values([
    {
      questionFr: "01. Pourquoi choisir l'extrusion béton plutôt que la pose traditionnelle ?",
      questionEn: "01. Why choose slipform concrete extrusion over traditional precast placement?",
      answerFr:
        "L'extrusion coule en continu des ouvrages monolithiques sans coffrage ni joints de pose, avec une cadence très supérieure, une pente et un alignement guidés par fil topographique et zéro risque de descellement.",
      answerEn:
        "Extrusion continuously casts monolithic concrete without formwork or mortar joints, achieving much higher daily output, surveyor-wire grade accuracy, and eliminating block displacement risks.",
      sortOrder: 1,
    },
    {
      questionFr: "02. Quelle est votre capacité de mobilisation sur un nouveau chantier ?",
      questionEn: "02. How fast can SGI mobilize crews and equipment to a new site?",
      answerFr:
        "Basés à Godomey Sèdégbé (Abomey-Calavi), nous mobilisons immédiatement jusqu'à 46 professionnels (ingénieurs, conducteurs, chefs d'équipe et agents HSE) ainsi que nos 2 extrudeuses, camions grue, tables de préfabrication et coffrages.",
      answerEn:
        "Headquartered in Abomey-Calavi, we rapidly deploy up to 46 specialists (engineers, foremen, HSE officers) along with 2 concrete extruders, crane trucks, precast tables, and formwork panels across Benin and West Africa.",
      sortOrder: 2,
    },
    {
      questionFr: "03. Comment garantissez-vous la conformité Qualité et Sécurité (QHSE) ?",
      questionEn: "03. How do you ensure Quality, Health, Safety & Environment (QHSE) compliance?",
      answerFr:
        "Respect strict des plans et du CCTP, contrôle des bétons à chaque livraison, traçabilité par fiches de contrôle et PV de réception, EPI obligatoires, balisage des zones sous circulation et présence d'un ingénieur HSE dédié.",
      answerEn:
        "Strict adherence to drawings and technical specs, concrete testing at every pour, QA/QC logs and acceptance reports, mandatory PPE, traffic-zone demarcation, and a dedicated HSE engineer.",
      sortOrder: 3,
    },
    {
      questionFr: "04. Pouvez-vous installer une aire de préfabrication directement sur notre chantier ?",
      questionEn: "04. Can you deploy an on-site precast yard directly on our project?",
      answerFr:
        "Oui. Comme à Glo-Djigbé (GDIZ), nous installons nos 6 tables de préfabrication, 4 bétonnières, 16 vibreurs et 4 000 palettes au plus près de vos travaux pour produire pavés de 11 cm, bordures et caniveaux sans surcoût logistique.",
      answerEn:
        "Yes. As demonstrated at GDIZ, we set up our 6 precast tables, 4 mixers, 16 vibrators, and 4,000 pallets right beside your corridor to produce 11 cm pavers, curbs, and drains locally.",
      sortOrder: 4,
    },
  ]);

  await db.insert(posts).values([
    {
      slug: "reception-deux-extrudeuses-beton-octobre-2026",
      titleFr:
        "Octobre 2026 : SGI réceptionne deux extrudeuses à béton pour révolutionner les linéaires de voirie",
      titleEn:
        "October 2026: SGI Commissions Two Concrete Slipform Extruders for High-Speed Roadworks",
      excerptFr:
        "Avec l'arrivée de deux extrudeuses à béton, SALEM GROUP INTERNATIONAL franchit un cap industriel pour couler en continu bordures, caniveaux et DBA sans coffrage.",
      excerptEn:
        "With two new concrete extruders entering service, SALEM GROUP INTERNATIONAL scales up to cast curbs, gutters, and concrete barriers continuously without formwork.",
      contentFr:
        "En octobre 2026, SALEM GROUP INTERNATIONAL a réceptionné deux extrudeuses à béton afin de répondre aux exigences de cadence et de régularité des grands projets routiers au Bénin et dans la sous-région.\n\nGuidée par un fil tendu le long de l'implantation topographique réalisée par notre brigade topo, l'extrudeuse vibre un béton ferme et le pousse à travers un moule profilé. L'ouvrage sort fini en continu : bordures, bordure + caniveau en une passe ou dispositifs en béton adhérent (DBA).\n\nDisposer de deux machines nous permet de travailler simultanément sur deux fronts de chantier ou d'assurer un relais continu sans interruption.",
      contentEn:
        "In October 2026, SALEM GROUP INTERNATIONAL received two concrete slipform extruders to meet the speed and geometric precision demanded by major road infrastructure projects in Benin and West Africa.\n\nGuided along a tensioned surveyor wire set by our in-house survey team, the machine vibrates stiff concrete and extrudes finished curbs, combined curb-and-gutter profiles, or DBA barriers in a single continuous pass.\n\nOperating two extruders allows parallel work on two fronts or immediate maintenance backup.",
      coverUrl: "/images/chantiers/pose-bordures-voirie-01.jpeg",
      publishedAt: new Date("2026-10-15T10:00:00Z"),
      published: true,
    },
    {
      slug: "chantiers-zone-industrielle-glo-djigbe-gdiz",
      titleFr:
        "Zone industrielle de Glo-Djigbé (GDIZ) : 320 M FCFA d'ouvrages d'assainissement, pavage et dallage",
      titleEn:
        "Glo-Djigbé Industrial Zone (GDIZ): 320M FCFA in Drainage, Paving & Concrete Works",
      excerptFr:
        "Depuis 2021, nos équipes déploient préfabrication de pavés 11 cm, collecteurs et bordures aux côtés de PORTEO-BTP et SIPI-Bénin sur le pôle industriel du Bénin.",
      excerptEn:
        "Since 2021, our teams have delivered 11 cm heavy pavers, stormwater collectors, and curbs alongside PORTEO-BTP and SIPI-Benin at Benin's flagship industrial hub.",
      contentFr:
        "Engagée depuis 2021 sur la zone industrielle de Glo-Djigbé (GDIZ) pour le compte de PORTEO-BTP et de SIPI-Bénin, SALEM GROUP INTERNATIONAL réalise un vaste programme d'ouvrages béton : aires de préfabrication dédiées sur site, production et pose de pavés lourds de 11 cm, bordures, caniveaux, collecteurs pluviaux et allées bétonnées.\n\nCe chantier emblématique illustre notre capacité à tenir des cadences industrielles élevées tout en respectant les normes QHSE les plus strictes.",
      contentEn:
        "Active at the Glo-Djigbé Industrial Zone (GDIZ) since 2021 for PORTEO-BTP and SIPI-Benin, SALEM GROUP INTERNATIONAL executes an extensive concrete program: dedicated on-site precast yards, 11 cm heavy-duty paver manufacturing and laying, curbs, drains, stormwater collectors, and concrete roadways.",
      coverUrl: "/images/chantiers/equipe-betonnage-voirie-toupie.jpeg",
      publishedAt: new Date("2026-09-20T09:00:00Z"),
      published: true,
    },
    {
      slug: "projet-centrale-a-beton-abomey-calavi",
      titleFr:
        "Projet de centrale à béton : vers une maîtrise totale de l'approvisionnement et de la formulation",
      titleEn:
        "Concrete Batching Plant Project: Securing Homogeneous Supply & Formulation Control",
      excerptFr:
        "En complément de ses deux extrudeuses, SGI prépare l'installation d'une centrale à béton pour garantir un béton ferme homogène et des livraisons sans rupture.",
      excerptEn:
        "Complementing its two slipform extruders, SGI is preparing a dedicated batching plant to ensure consistent concrete formulation and uninterrupted site deliveries.",
      contentFr:
        "Parce que la performance d'une extrudeuse à béton repose directement sur la régularité et la consistance du béton ferme livré en trémie, SALEM GROUP INTERNATIONAL prépare la mise en service de sa propre centrale à béton.\n\nCet investissement stratégique assurera un béton homogène, dosé avec précision selon les exigences des CCTP, et sécurisera nos cadences de coulage sur l'ensemble de nos chantiers du Sud-Bénin.",
      contentEn:
        "Because slipform concrete extrusion relies directly on consistent low-slump mix quality, SALEM GROUP INTERNATIONAL is preparing its own concrete batching plant.\n\nThis strategic investment will guarantee uniform formulation meeting strict engineering specs and eliminate supply bottlenecks across our southern Benin project sites.",
      coverUrl: "/images/chantiers/prefabrication-sous-hangar.jpeg",
      publishedAt: new Date("2026-10-28T08:00:00Z"),
      published: true,
    },
  ]);

  await db.insert(timelineEvents).values([
    {
      year: "2008",
      textFr:
        "Création de l'entreprise sous forme d'établissement ; premiers chantiers avec RCC et ADÉOTI SA.",
      textEn:
        "Company founded as an establishment; first civil contracts executed with RCC and ADÉOTI SA.",
      sortOrder: 1,
    },
    {
      year: "2011 – 2015",
      textFr:
        "Assainissement de grands axes financés par la Banque mondiale, au Bénin (RN2 Parakou-Béroubouay) et au Togo (Atakpamé-Blitta).",
      textEn:
        "Drainage works on major corridors funded by the World Bank in Benin (RN2) and Togo (Atakpamé-Blitta).",
      sortOrder: 2,
    },
    {
      year: "2016",
      textFr: "Transformation juridique en SALEM GROUP SARL.",
      textEn: "Corporate restructuring into SALEM GROUP SARL.",
      sortOrder: 3,
    },
    {
      year: "2018 – 2022",
      textFr:
        "Voiries urbaines de Porto-Novo, Abomey et Lokossa ; routes Toffo-Lalo et Lokossa-Dévé-Aplahoué.",
      textEn:
        "Urban roadworks in Porto-Novo, Abomey, and Lokossa; Toffo-Lalo and Lokossa-Dévé-Aplahoué corridors.",
      sortOrder: 4,
    },
    {
      year: "2020",
      textFr:
        "Capital porté à 5 000 000 FCFA ; nouvelle dénomination SALEM GROUP INTERNATIONAL SARL.",
      textEn:
        "Capital increased to 5,000,000 FCFA; rebranded as SALEM GROUP INTERNATIONAL SARL.",
      sortOrder: 5,
    },
    {
      year: "2021",
      textFr:
        "Démarrage des travaux d'envergure sur la zone industrielle de Glo-Djigbé (GDIZ).",
      textEn:
        "Commencement of large-scale infrastructure works at the Glo-Djigbé Industrial Zone (GDIZ).",
      sortOrder: 6,
    },
    {
      year: "Octobre 2026",
      textFr:
        "Réception de deux extrudeuses à béton ; lancement du projet de centrale à béton.",
      textEn:
        "Commissioning of two concrete slipform extruders; concrete batching plant project initiated.",
      sortOrder: 7,
    },
  ]);

  await db.insert(processSteps).values([
    {
      stepNumber: "01",
      titleFr: "Implantation topographique",
      titleEn: "Topographic Setting-Out",
      textFr:
        "Notre brigade topo implante le tracé et tend le fil de guidage avec une précision millimétrique sur l'emprise.",
      textEn:
        "Our survey crew stakes the alignment and sets the tensioned guide wire with millimeter accuracy.",
      sortOrder: 1,
    },
    {
      stepNumber: "02",
      titleFr: "Béton ferme en trémie",
      titleEn: "Hopper Feed & Vibration",
      textFr:
        "Alimentée par camion toupie, l'extrudeuse reçoit un béton ferme dosé selon le CCTP et le vibre dans sa chambre.",
      textEn:
        "Fed by ready-mix truck, the extruder receives spec-compliant low-slump concrete and compacts it via internal vibration.",
      sortOrder: 2,
    },
    {
      stepNumber: "03",
      titleFr: "Extrusion continue",
      titleEn: "Continuous Slipform Extrusion",
      textFr:
        "La machine avance sans coffrage : bordures, bordure + caniveau ou DBA sortent finis et alignés derrière elle.",
      textEn:
        "Moving steadily without formwork, the machine outputs finished curbs, curb-and-gutters, or DBA barriers behind it.",
      sortOrder: 3,
    },
    {
      stepNumber: "04",
      titleFr: "Sciage des joints & cure",
      titleEn: "Joint Sawing & Curing",
      textFr:
        "Sciage des joints de retrait, application de la cure et validation par fiches de contrôle et PV de réception.",
      textEn:
        "Contraction joint cutting, curing treatment, and formal QA/QC inspection sign-off.",
      sortOrder: 4,
    },
  ]);

  console.log("Database seeded successfully for SALEM GROUP INTERNATIONAL!");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  });
