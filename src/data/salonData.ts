export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface ExperiencePillar {
  index: string;
  title: string;
  description: string;
}

export const SALON_INFO = {
  brandWordmark: "BE UNIQUE",
  fullName: "Be Unique | Men Salon & Aesthetic",
  tagline: "Men's Salon & Aesthetic — Phase 6, DHA, Lahore",
  address: "Sector H, Phase 6, DHA, Lahore, Pakistan.",
  shortAddress: "Sector H, Phase 6, DHA, Lahore",
  mobileDisplay: "03299039999",
  mobileHref: "tel:+923299039999",
  whatsappNumber: "923299039999",
  landlineDisplay: "(042) 34556559",
  landlineHref: "tel:+924234556559",
  openingHours: "11:00 AM – 11:00 PM",
  instagramHandle: "@beunique_men",
  instagramUrl: "https://www.instagram.com/beunique_men/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Be+Unique+Men+Salon+Sector+H+Phase+6+DHA+Lahore+Pakistan",
} as const;

export const MARQUEE_ITEMS = [
  "PRECISION CUTS",
  "BEARD STYLING",
  "MEN'S GROOMING",
  "PERSONAL STYLE",
  "AESTHETICS",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "haircut-styling",
    index: "01",
    title: "Haircut & Styling",
    categoryLabel: "TAILORED ARCHITECTURE",
    description:
      "Bespoke cuts structured around bone structure, natural hair movement, and effortless daily styling.",
    image: "/images/service-haircut.jpg",
    imageAlt:
      "Precision barber shears and horn comb arranged on travertine stone for men's haircut and styling at Be Unique",
  },
  {
    id: "beard-grooming",
    index: "02",
    title: "Beard Grooming",
    categoryLabel: "CONTOUR & RITUAL",
    description:
      "Clean line definition, balanced shaping, and soothing warm-towel conditioning for refined facial framing.",
    image: "/images/service-beard.jpg",
    imageAlt:
      "Steamed linen towels, straight razor, and amber beard oil prepared for men's beard grooming",
  },
  {
    id: "hair-treatments",
    index: "03",
    title: "Hair Treatments",
    categoryLabel: "SCALP & STRENGTH",
    description:
      "Restorative scalp rituals and nourishing conditioning care designed to support healthy texture and luster.",
    image: "/images/service-treatment.jpg",
    imageAlt:
      "Botanical scalp serum bottle and natural bristle brush on travertine stone for men's hair treatments",
  },
  {
    id: "facial-skin-care",
    index: "04",
    title: "Facial & Skin Care",
    categoryLabel: "CLARITY & BALANCE",
    description:
      "Targeted deep-cleansing and hydrating facial care tailored specifically to the needs of men's skin.",
    image: "/images/service-facial.jpg",
    imageAlt:
      "Minimalist stone skincare jar, facial stone tool, and folded ivory towels for men's facial care",
  },
  {
    id: "aesthetic-services",
    index: "05",
    title: "Aesthetic Services",
    categoryLabel: "REFINED CARE",
    description:
      "Discreet, consultation-led aesthetic treatments focused on natural vitality and confident presentation.",
    image: "/images/service-aesthetic.jpg",
    imageAlt:
      "Serene private studio suite with arched bronze mirror and travertine console for men's aesthetic care",
  },
  {
    id: "complete-grooming",
    index: "06",
    title: "Complete Grooming",
    categoryLabel: "THE FULL SESSION",
    description:
      "An unhurried head-to-finish grooming session combining hair, beard, and skin care before key occasions.",
    image: "/images/service-complete.jpg",
    imageAlt:
      "Curated apothecary bottles, warm amber lighting, and bronze grooming station at Be Unique",
  },
];

export const TRANSFORMATION_PILLARS: ExperiencePillar[] = [
  {
    index: "01",
    title: "Thoughtful Consultation",
    description:
      "Every session begins with an unhurried conversation around proportion, texture, and your daily routine.",
  },
  {
    index: "02",
    title: "Measured Precision",
    description:
      "Clean sectioning and deliberate scissor-over-comb work create silhouettes that grow out gracefully.",
  },
  {
    index: "03",
    title: "Restorative Detail",
    description:
      "Warm towels, calm lighting, and considered skin care turn routine upkeep into deliberate restoration.",
  },
  {
    index: "04",
    title: "Signature Finish",
    description:
      "Subtle styling guidance ensures your cut and grooming hold their form long after leaving our chair.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-interior",
    title: "The Salon Sanctuary",
    subtitle: "DHA Phase 6 Studio Ambience",
    image: "/images/salon-interior.jpg",
    imageAlt:
      "Warm ivory plaster walls, cognac leather chairs, and arched bronze mirrors inside a luxury men's salon",
    aspect: "portrait",
  },
  {
    id: "gallery-lounge",
    title: "Quiet Arrival",
    subtitle: "Arched Bronze & Travertine Mirrors",
    image: "/images/gallery-lounge.jpg",
    imageAlt:
      "Arched bronze mirrors and travertine grooming stations bathed in afternoon light",
    aspect: "portrait",
  },
  {
    id: "gallery-craft",
    title: "Instrument & Form",
    subtitle: "Precision Tooling Detail",
    image: "/images/editorial-craft.jpg",
    imageAlt:
      "Close-up of matte precision styling shears resting over dark wood and travertine in warm bronze light",
    aspect: "portrait",
  },
  {
    id: "gallery-ritual",
    title: "The Warm Towel Ritual",
    subtitle: "Beard & Skin Preparation",
    image: "/images/service-beard.jpg",
    imageAlt:
      "Warm ivory towels, apothecary oil, and brushed bronze razor prepared for a grooming session",
    aspect: "landscape",
  },
  {
    id: "gallery-aesthetic",
    title: "Private Suite",
    subtitle: "Serene Consultation Room",
    image: "/images/service-aesthetic.jpg",
    imageAlt:
      "Arched doorway and calm travertine station inside a private aesthetic grooming suite",
    aspect: "landscape",
  },
  {
    id: "gallery-complete",
    title: "Apothecary & Light",
    subtitle: "Evening Studio Atmosphere",
    image: "/images/service-complete.jpg",
    imageAlt:
      "Warm illuminated apothecary shelves and dark walnut cabinetry inside the studio",
    aspect: "landscape",
  },
];

export const BRAND_EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    index: "I",
    title: "Calm, Unhurried Rhythm",
    description:
      "Designed as a retreat from the noise of the city—every appointment moves at a composed pace with dedicated chairside attention.",
  },
  {
    index: "II",
    title: "Architectural Minimalism",
    description:
      "Warm travertine surfaces, muted earth tones, and soft lighting set a disciplined atmosphere tailored to modern men.",
  },
  {
    index: "III",
    title: "Curated Care Standards",
    description:
      "Thoughtful hygiene protocols, clean instrumentation, and gentle formulations prioritize comfort across every grooming and aesthetic visit.",
  },
];
