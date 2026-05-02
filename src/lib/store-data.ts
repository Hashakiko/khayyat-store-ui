export type Locale = "en" | "ar";
export type Audience = "men" | "women" | "kids" | "home";
export type CategoryId =
  | "underwear"
  | "boxers"
  | "pajamas"
  | "socks"
  | "tracksuits"
  | "hats-gloves"
  | "pillows"
  | "bedsheets";

export type LocalizedText = Record<Locale, string>;

export type Category = {
  id: CategoryId;
  name: LocalizedText;
  description: LocalizedText;
  audiences: Audience[];
  image: string;
  accent: string;
};

export type Product = {
  id: string;
  categoryId: CategoryId;
  audiences: Audience[];
  name: LocalizedText;
  description: LocalizedText;
  price: string;
  sizes: string[];
  badge: LocalizedText;
  image: string;
};

export const storeConfig = {
  name: {
    en: "Rafik Al-khayyat Store",
    ar: "محل رفيق الخياط",
  },
  since: "1990",
  mapsUrl:
    "https://www.google.com/maps?vet=10CAAQoqAOahcKEwiI3snItJGUAxUAAAAAHQAAAAAQBQ..i&pvq=Cg0vZy8xMWNzcWo0Zms0IhMKDWtoYXl5YXQgc3RvcmUQAhgD&lqi=Cg1raGF5eWF0IHN0b3JlSKTsiOjiq4CACFoXEAAQARgAGAEiDWtoYXl5YXQgc3RvcmWSAR1jbG90aGVzX2FuZF9mYWJyaWNfd2hvbGVzYWxlcpoBJENoZERTVWhOTUc5blMwVkpRMEZuU1VSYWNYQkhSbmxCUlJBQvoBBAgAEBU&fvr=1&cs=1&um=1&ie=UTF-8&fb=1&gl=lb&sa=X&ftid=0x151f171716cd677d:0x2b13242258d4fc1",
  whatsappNumber: "96176380002",
  whatsappIsPlaceholder: false,
  address: {
    en: "Address to confirm before launch",
    ar: "العنوان للتأكيد قبل الإطلاق",
  },
  hours: {
    en: "Opening hours to confirm",
    ar: "أوقات الدوام للتأكيد",
  },
  socials: {
    instagram: "#",
    facebook: "#",
  },
};

export const audiences: Array<{ id: "all" | Audience; name: LocalizedText }> = [
  { id: "all", name: { en: "All", ar: "الكل" } },
  { id: "men", name: { en: "Men", ar: "رجال" } },
  { id: "women", name: { en: "Women", ar: "نساء" } },
  { id: "kids", name: { en: "Kids", ar: "أطفال" } },
  { id: "home", name: { en: "Home", ar: "منزل" } },
];

export const categories: Category[] = [
  {
    id: "underwear",
    name: { en: "Underwear", ar: "ملابس داخلية" },
    description: {
      en: "Soft everyday basics for women, men, and kids.",
      ar: "أساسيات يومية ناعمة للنساء والرجال والأطفال.",
    },
    audiences: ["men", "women", "kids"],
    image: "/images/family-essentials.png",
    accent: "bg-clay",
  },
  {
    id: "boxers",
    name: { en: "Men's Boxers", ar: "بوكسر رجالي" },
    description: {
      en: "Comfortable cotton fits for daily wear.",
      ar: "قصات قطنية مريحة للاستخدام اليومي.",
    },
    audiences: ["men"],
    image: "/images/family-essentials.png",
    accent: "bg-charcoal",
  },
  {
    id: "pajamas",
    name: { en: "PJs & Homewear", ar: "بيجامات وملابس منزلية" },
    description: {
      en: "Relaxed sleepwear and home sets for every age.",
      ar: "بيجامات وملابس منزلية مريحة لكل الأعمار.",
    },
    audiences: ["men", "women", "kids"],
    image: "/images/hero-storefront.png",
    accent: "bg-sage",
  },
  {
    id: "socks",
    name: { en: "All Types of Socks", ar: "كل أنواع الجوارب" },
    description: {
      en: "School, sport, winter, classic, and no-show socks.",
      ar: "جوارب مدرسية ورياضية وشتوية وكلاسيكية وقصيرة.",
    },
    audiences: ["men", "women", "kids"],
    image: "/images/socks-accessories.png",
    accent: "bg-rust",
  },
  {
    id: "tracksuits",
    name: { en: "Tracksuits", ar: "تريننغات" },
    description: {
      en: "Soft layers for daily errands, school, and home.",
      ar: "طبقات مريحة للمشاوير اليومية والمدرسة والمنزل.",
    },
    audiences: ["men", "women", "kids"],
    image: "/images/family-essentials.png",
    accent: "bg-sage",
  },
  {
    id: "hats-gloves",
    name: { en: "Hats & Gloves", ar: "قبعات وقفازات" },
    description: {
      en: "Cold-weather accessories for adults and children.",
      ar: "إكسسوارات شتوية للكبار والصغار.",
    },
    audiences: ["men", "women", "kids"],
    image: "/images/socks-accessories.png",
    accent: "bg-charcoal",
  },
  {
    id: "pillows",
    name: { en: "Pillows", ar: "مخدات" },
    description: {
      en: "Soft pillows for bedrooms, guest rooms, and daily comfort.",
      ar: "مخدات ناعمة لغرف النوم والضيوف والراحة اليومية.",
    },
    audiences: ["home"],
    image: "/images/home-textiles.png",
    accent: "bg-clay",
  },
  {
    id: "bedsheets",
    name: { en: "Bedsheets", ar: "شراشف" },
    description: {
      en: "Fresh bedding, neutral sheets, and family home essentials.",
      ar: "شراشف جديدة وألوان هادئة وأساسيات للمنزل.",
    },
    audiences: ["home"],
    image: "/images/home-textiles.png",
    accent: "bg-rust",
  },
];

export const products: Product[] = [
  {
    id: "cotton-underwear",
    categoryId: "underwear",
    audiences: ["men", "women", "kids"],
    name: { en: "Cotton Everyday Underwear", ar: "ملابس داخلية قطنية يومية" },
    description: {
      en: "Breathable basics available in family sizes.",
      ar: "أساسيات مريحة ومتوفرة بمقاسات عائلية.",
    },
    price: "Sample range",
    sizes: ["S", "M", "L", "XL", "Kids"],
    badge: { en: "Daily basic", ar: "أساسي يومي" },
    image: "/images/family-essentials.png",
  },
  {
    id: "mens-boxers",
    categoryId: "boxers",
    audiences: ["men"],
    name: { en: "Men's Cotton Boxers", ar: "بوكسر رجالي قطني" },
    description: {
      en: "Soft waistbands, classic cuts, and seasonal packs.",
      ar: "خصر مريح، قصات كلاسيكية، وباكات موسمية.",
    },
    price: "Sample range",
    sizes: ["M", "L", "XL", "XXL"],
    badge: { en: "Men's pick", ar: "اختيار رجالي" },
    image: "/images/family-essentials.png",
  },
  {
    id: "family-pajamas",
    categoryId: "pajamas",
    audiences: ["men", "women", "kids"],
    name: { en: "Family Pajama Sets", ar: "بيجامات للعائلة" },
    description: {
      en: "Warm and light sets for every season.",
      ar: "أطقم خفيفة ودافئة لكل موسم.",
    },
    price: "Sample range",
    sizes: ["Kids", "S", "M", "L", "XL"],
    badge: { en: "Since 1990 favorite", ar: "مفضلة منذ 1990" },
    image: "/images/hero-storefront.png",
  },
  {
    id: "school-socks",
    categoryId: "socks",
    audiences: ["kids", "men", "women"],
    name: { en: "School, Sport & Winter Socks", ar: "جوارب مدرسية ورياضية وشتوية" },
    description: {
      en: "An everyday wall of options: cotton, wool, ankle, crew, and thermal.",
      ar: "خيارات يومية: قطن، صوف، قصيرة، طويلة، وشتوية.",
    },
    price: "Sample range",
    sizes: ["Kids", "36-40", "41-46"],
    badge: { en: "All types", ar: "كل الأنواع" },
    image: "/images/socks-accessories.png",
  },
  {
    id: "soft-tracksuits",
    categoryId: "tracksuits",
    audiences: ["men", "women", "kids"],
    name: { en: "Soft Tracksuits", ar: "تريننغات ناعمة" },
    description: {
      en: "Comfort layers for home, school, and casual outings.",
      ar: "طبقات مريحة للبيت والمدرسة والمشاوير.",
    },
    price: "Sample range",
    sizes: ["Kids", "S", "M", "L", "XL"],
    badge: { en: "Seasonal drop", ar: "تشكيلة موسمية" },
    image: "/images/family-essentials.png",
  },
  {
    id: "winter-accessories",
    categoryId: "hats-gloves",
    audiences: ["men", "women", "kids"],
    name: { en: "Winter Hats & Gloves", ar: "قبعات وقفازات شتوية" },
    description: {
      en: "Practical cold-weather accessories in family sizes.",
      ar: "إكسسوارات شتوية عملية بمقاسات عائلية.",
    },
    price: "Sample range",
    sizes: ["Kids", "Adult"],
    badge: { en: "Winter ready", ar: "جاهز للشتاء" },
    image: "/images/socks-accessories.png",
  },
  {
    id: "bed-pillows",
    categoryId: "pillows",
    audiences: ["home"],
    name: { en: "Bedroom Pillows", ar: "مخدات غرف النوم" },
    description: {
      en: "Soft, supportive pillows for everyday sleep comfort.",
      ar: "مخدات ناعمة ومريحة للنوم اليومي.",
    },
    price: "Sample range",
    sizes: ["Standard", "Large"],
    badge: { en: "Home comfort", ar: "راحة منزلية" },
    image: "/images/home-textiles.png",
  },
  {
    id: "cotton-bedsheets",
    categoryId: "bedsheets",
    audiences: ["home"],
    name: { en: "Cotton Bedsheets", ar: "شراشف قطنية" },
    description: {
      en: "Neutral sheets and bedding sets for family bedrooms.",
      ar: "شراشف وأطقم هادئة لغرف العائلة.",
    },
    price: "Sample range",
    sizes: ["Single", "Double", "King"],
    badge: { en: "Fresh linens", ar: "بياضات جديدة" },
    image: "/images/home-textiles.png",
  },
];

export const seasonalDrops: Array<{
  title: LocalizedText;
  body: LocalizedText;
  categoryId: CategoryId;
}> = [
  {
    title: { en: "Winter layers", ar: "طبقات شتوية" },
    body: {
      en: "Socks, gloves, hats, tracksuits, and warm pajamas.",
      ar: "جوارب وقفازات وقبعات وتريننغات وبيجامات دافئة.",
    },
    categoryId: "socks",
  },
  {
    title: { en: "Family basics", ar: "أساسيات العائلة" },
    body: {
      en: "Underwear, boxers, and daily cotton essentials.",
      ar: "ملابس داخلية وبوكسر وأساسيات قطنية يومية.",
    },
    categoryId: "underwear",
  },
  {
    title: { en: "Fresh home", ar: "منزل متجدد" },
    body: {
      en: "Pillows, bedsheets, and clean textile staples.",
      ar: "مخدات وشراشف وأساسيات منزلية ناعمة.",
    },
    categoryId: "bedsheets",
  },
];
