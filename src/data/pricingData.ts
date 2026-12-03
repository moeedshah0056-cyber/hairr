export type PriceCategoryId =
  | "all"
  | "haircut-styling"
  | "beard"
  | "hair-color"
  | "hair-treatment"
  | "facials"
  | "mani-pedi"
  | "massage-others"
  | "waxing";

export interface PriceCategoryTab {
  id: PriceCategoryId;
  label: string;
}

export interface TieredPriceItem {
  id: string;
  name: string;
  stylistPrice: string;
  seniorStylistPrice: string;
}

export interface SinglePriceItem {
  id: string;
  name: string;
  price: string;
  isUnpublished?: boolean;
}

export interface PriceGroup {
  id: string;
  categoryId: Exclude<PriceCategoryId, "all">;
  title: string;
  subtitle: string;
  mode: "tiered" | "single" | "unpublished";
  tieredItems?: TieredPriceItem[];
  singleItems?: SinglePriceItem[];
  unpublishedNote?: string;
}

export interface GroomPackageScheduleGroup {
  dayLabel: string;
  items: string[];
}

export interface GroomPackage {
  id: string;
  packageLabel: string;
  name: string;
  titleForBooking: string;
  description: string;
  image: string;
  imageAlt: string;
  originalPrice?: string;
  price: string;
  savingsBadge?: string;
  featured?: boolean;
  includes?: string[];
  scheduleGroups?: GroomPackageScheduleGroup[];
}

export const PRICE_CATEGORY_TABS: PriceCategoryTab[] = [
  { id: "all", label: "All Services" },
  { id: "haircut-styling", label: "Haircut & Styling" },
  { id: "beard", label: "Beard" },
  { id: "hair-color", label: "Hair Color" },
  { id: "hair-treatment", label: "Hair Treatment" },
  { id: "facials", label: "Facials" },
  { id: "mani-pedi", label: "Mani / Pedi" },
  { id: "massage-others", label: "Massage & Others" },
  { id: "waxing", label: "Waxing" },
];

export const PRICE_GROUPS: PriceGroup[] = [
  {
    id: "cut-styling",
    categoryId: "haircut-styling",
    title: "Cut & Styling",
    subtitle: "Precision cuts tailored by Stylist or Senior Stylist",
    mode: "tiered",
    tieredItems: [
      {
        id: "fade-cut",
        name: "Fade Cut",
        stylistPrice: "Rs. 1,000",
        seniorStylistPrice: "Rs. 1,500",
      },
      {
        id: "caesar-cut",
        name: "Caesar Cut",
        stylistPrice: "Rs. 1,000",
        seniorStylistPrice: "Rs. 1,500",
      },
      {
        id: "wolf-cut",
        name: "Wolf Cut",
        stylistPrice: "Rs. 1,000",
        seniorStylistPrice: "Rs. 1,500",
      },
      {
        id: "kids-cut",
        name: "Kids Cut (Under 15)",
        stylistPrice: "Rs. 1,000",
        seniorStylistPrice: "Rs. 1,500",
      },
    ],
  },
  {
    id: "styling",
    categoryId: "haircut-styling",
    title: "Styling",
    subtitle: "Finished hold, natural volume & texture enhancement",
    mode: "tiered",
    tieredItems: [
      {
        id: "hair-style",
        name: "Hair Style",
        stylistPrice: "Rs. 500",
        seniorStylistPrice: "Rs. 500",
      },
      {
        id: "hair-fibre",
        name: "Hair Fibre",
        stylistPrice: "Rs. 1,000",
        seniorStylistPrice: "Rs. 1,000",
      },
    ],
  },
  {
    id: "beard",
    categoryId: "beard",
    title: "Beard",
    subtitle: "Clean contours, fades & traditional shave",
    mode: "tiered",
    tieredItems: [
      {
        id: "beard-trim",
        name: "Beard Trim",
        stylistPrice: "Rs. 500",
        seniorStylistPrice: "Rs. 1,000",
      },
      {
        id: "fade-beard",
        name: "Fade Beard",
        stylistPrice: "Rs. 500",
        seniorStylistPrice: "Rs. 1,000",
      },
      {
        id: "shave",
        name: "Shave",
        stylistPrice: "Rs. 500",
        seniorStylistPrice: "Rs. 1,000",
      },
    ],
  },
  {
    id: "hair-color",
    categoryId: "hair-color",
    title: "Hair Color",
    subtitle: "Color, polish, keratin & texture treatments",
    mode: "tiered",
    tieredItems: [
      {
        id: "hair-color",
        name: "Hair Color",
        stylistPrice: "Rs. 3,500",
        seniorStylistPrice: "Rs. 4,000",
      },
      {
        id: "hair-polish",
        name: "Hair Polish",
        stylistPrice: "Rs. 4,000",
        seniorStylistPrice: "Rs. 4,500",
      },
      {
        id: "beard-color",
        name: "Beard Color",
        stylistPrice: "Rs. 1,500",
        seniorStylistPrice: "Rs. 2,000",
      },
      {
        id: "color-remove",
        name: "Color Remove",
        stylistPrice: "Rs. 2,500",
        seniorStylistPrice: "Rs. 3,000",
      },
      {
        id: "hair-keratin",
        name: "Hair Keratin",
        stylistPrice: "Rs. 6,000–12,000",
        seniorStylistPrice: "Rs. 6,000–12,000",
      },
      {
        id: "hair-perming",
        name: "Hair Perming",
        stylistPrice: "Rs. 8,000–14,000",
        seniorStylistPrice: "Rs. 8,000–14,000",
      },
    ],
  },
  {
    id: "hair-treatment",
    categoryId: "hair-treatment",
    title: "Hair Treatment",
    subtitle: "Consultation-confirmed scalp & restorative hair care",
    mode: "unpublished",
    unpublishedNote:
      "Individual Hair Treatment menu entries and prices are currently unpublished pending direct confirmation from Be Unique. Message us on WhatsApp for available treatment options and current pricing.",
  },
  {
    id: "facials",
    categoryId: "facials",
    title: "Facials",
    subtitle: "Targeted cleansing, clarity & advanced skin treatments",
    mode: "single",
    singleItems: [
      { id: "face-polisher", name: "Face Polisher", price: "Rs. 1,500" },
      { id: "face-cleansing", name: "Face Cleansing", price: "Rs. 1,500" },
      { id: "deep-cleansing", name: "Deep Cleansing", price: "Rs. 2,000" },
      { id: "dr-derma-facial", name: "Dr Derma Facial", price: "Rs. 5,000" },
      { id: "janssen-facial", name: "Janssen Facial", price: "Rs. 8,000" },
      { id: "hydra-facial", name: "Hydra Facial", price: "Rs. 5,500" },
      { id: "black-head-remove", name: "Black Head Remove", price: "Rs. 1,000" },
    ],
  },
  {
    id: "mani-pedi",
    categoryId: "mani-pedi",
    title: "Mani / Pedi",
    subtitle: "Hand, nail & foot care tailored for men",
    mode: "single",
    singleItems: [
      { id: "hand-feet-polisher", name: "Hand/Feet Polisher", price: "Rs. 500" },
      {
        id: "hand-feet-massage",
        name: "Hand/Feet Massage (20 min)",
        price: "Rs. 1,000",
      },
      { id: "cuticle-removing", name: "Cuticle Removing", price: "Rs. 500" },
      { id: "foot-filing", name: "Foot Filing", price: "Rs. 1,000" },
      { id: "mani-pedi-combo", name: "Mani/Pedi", price: "Rs. 3,000" },
      { id: "manicure", name: "Manicure", price: "Rs. 1,000" },
      { id: "pedicure", name: "Pedicure", price: "Rs. 2,000" },
    ],
  },
  {
    id: "massage-others",
    categoryId: "massage-others",
    title: "Massage & Others",
    subtitle: "Restorative body therapies & tension relief",
    mode: "single",
    singleItems: [
      { id: "full-body-polisher", name: "Full Body Polisher", price: "Rs. 4,000" },
      {
        id: "full-body-scrubbing",
        name: "Full Body Scrubbing",
        price: "Rs. 8,000",
      },
      {
        id: "swedish-massage",
        name: "Swedish Body Massage (60 min)",
        price: "Rs. 6,000",
      },
      {
        id: "thai-massage",
        name: "Thai Body Massage (60 min)",
        price: "Rs. 5,000",
      },
      {
        id: "shoulder-massage",
        name: "Shoulder Massage (25 min)",
        price: "Rs. 1,500",
      },
      { id: "head-massage", name: "Head Massage (20 min)", price: "Rs. 1,500" },
      { id: "back-massage", name: "Back Massage (20 min)", price: "Rs. 1,500" },
    ],
  },
  {
    id: "waxing",
    categoryId: "waxing",
    title: "Waxing",
    subtitle: "Clean precision waxing services",
    mode: "single",
    singleItems: [
      { id: "nose-wax", name: "Nose Wax", price: "Rs. 500" },
      { id: "full-face-wax", name: "Full Face Wax", price: "Rs. 1,500" },
      {
        id: "chin-wax",
        name: "Chin Wax",
        price: "Confirm via WhatsApp",
        isUnpublished: true,
      },
      {
        id: "ear-wax",
        name: "Ear Wax",
        price: "Confirm via WhatsApp",
        isUnpublished: true,
      },
      { id: "forehead-wax", name: "Forehead Wax", price: "Rs. 800" },
    ],
  },
];

export const GROOM_PACKAGES: GroomPackage[] = [
  {
    id: "luxury",
    packageLabel: "PACKAGE 01",
    name: "LUXURY",
    titleForBooking: "Luxury",
    description:
      "A focused one-day signature grooming, skin, and styling preparation designed for effortless confidence.",
    image: "/images/groom-portrait.jpg",
    imageAlt: "Luxury Groom Package editorial portrait at Be Unique",
    price: "Rs. 14,000",
    includes: [
      "Makeup Service for One Day",
      "Wash, Haircut and Styling",
      "Shave/Beard Trim",
      "Essential Manicure and Pedicure",
      "Herbal Oil Hair Treatment + HF + Steam",
      "Natural Facial",
    ],
  },
  {
    id: "royal",
    packageLabel: "PACKAGE 02",
    name: "ROYAL",
    titleForBooking: "Royal",
    description:
      "Two-day wedding grooming continuity featuring Guinot facial care, hair protein restoration, and styling.",
    image: "/images/service-beard.jpg",
    imageAlt: "Royal Groom Package beard and grooming ritual at Be Unique",
    price: "Rs. 20,000",
    includes: [
      "Makeup Service for Two Days",
      "Wash, Haircut and Styling for One Day",
      "Wash and Styling for Two Days",
      "Styled Shave/Beard Trim for Two Days",
      "Protein Facial with Guinot",
      "Essential Manicure",
      "Essential Pedicure",
      "Herbal Oil Hair Protein Treatment + HF + Steam",
    ],
  },
  {
    id: "gold",
    packageLabel: "PACKAGE 03",
    name: "GOLD",
    titleForBooking: "Gold",
    description:
      "Three days of complete wedding styling, L'Oreal Liss hair treatment, brightening facial, and body cleanse.",
    image: "/images/service-complete.jpg",
    imageAlt: "Gold Groom Package luxury studio stations at Be Unique",
    price: "Rs. 28,000",
    includes: [
      "Groom Makeup Service for Three Days",
      "Wash, Haircut and Styling for One Day",
      "Wash and Styling for Three Days",
      "Styled Shave/Beard Trim for Three Days",
      "Brightening Facial",
      "Aroma Manicure",
      "Aroma Pedicure",
      "L'Oreal Liss Hair Treatment Mask + HF + Steam",
      "Full Body Cleanse",
    ],
  },
  {
    id: "diamond",
    packageLabel: "PACKAGE 04",
    name: "DIAMOND",
    titleForBooking: "Diamond",
    description:
      "A comprehensive pre-wedding and three-day wedding aesthetic & makeover program with Hydra Facial and Janssen care.",
    image: "/images/groom-signature.jpg",
    imageAlt: "Diamond Groom Package tailored style portrait at Be Unique",
    originalPrice: "Rs. 65,000",
    price: "Rs. 45,000",
    savingsBadge: "SAVE RS. 20,000",
    featured: true,
    scheduleGroups: [
      {
        dayLabel: "Pre-Wedding",
        items: ["Carbon Facial", "1 Whitening Drip", "Hydra Facial"],
      },
      {
        dayLabel: "Wedding Day 1",
        items: [
          "Janssen Facial",
          "Face Polisher",
          "Whitening Manicure",
          "Whitening Pedicure",
          "Hair Polish",
          "Hair Cut",
          "Hair Styling",
          "Beard",
          "Makeover",
        ],
      },
      {
        dayLabel: "Wedding Day 2",
        items: [
          "Deep Face Cleansing",
          "Nose Wax",
          "Ear Wax",
          "Hair Styling",
          "Makeover",
        ],
      },
      {
        dayLabel: "Wedding Day 3",
        items: [
          "Hair Cut",
          "Beard",
          "Face Cleansing",
          "Hair Protein",
          "Hair Styling",
          "Makeover",
        ],
      },
    ],
  },
  {
    id: "black-diamond",
    packageLabel: "PACKAGE 05",
    name: "BLACK DIAMOND",
    titleForBooking: "Black Diamond",
    description:
      "Our pinnacle multi-day pre-wedding and ceremony transformation featuring 3 Whitening Drips, 14-Step Hydra Facial, and full three-day makeover.",
    image: "/images/editorial-craft.jpg",
    imageAlt: "Black Diamond Groom Package signature craftsmanship at Be Unique",
    originalPrice: "Rs. 100,000",
    price: "Rs. 75,000",
    savingsBadge: "SAVE RS. 25,000",
    featured: true,
    scheduleGroups: [
      {
        dayLabel: "Pre-Wedding",
        items: [
          "Carbon Facial",
          "3 Whitening Drips",
          "14-Step Advanced Hydra Facial",
          "Body Trim",
          "Full Body Scrub",
        ],
      },
      {
        dayLabel: "Wedding Day 1",
        items: [
          "Janssen Facial",
          "Face Polisher",
          "Whitening Manicure",
          "Whitening Pedicure",
          "Hair Polish",
          "Hair Cut",
          "Hair Styling",
          "Beard",
          "Makeover",
        ],
      },
      {
        dayLabel: "Wedding Day 2",
        items: [
          "Deep Face Cleansing",
          "Nose Wax",
          "Ear Wax",
          "Hair Styling",
          "Makeover",
        ],
      },
      {
        dayLabel: "Wedding Day 3",
        items: [
          "Hair Cut",
          "Beard",
          "Face Cleansing",
          "Hair Protein",
          "Hair Styling",
          "Makeover",
        ],
      },
    ],
  },
];
