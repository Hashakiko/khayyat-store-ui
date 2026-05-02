"use client";

import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Languages,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Quote,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Truck,
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useState, type ReactNode } from "react";
import { createCashOrder, type CartItem } from "@/lib/orders";
import {
  audiences,
  categories,
  products,
  seasonalDrops,
  storeConfig,
  type Audience,
  type CategoryId,
  type Locale,
  type Product,
} from "@/lib/store-data";

type CheckoutStatus = "idle" | "submitting" | "success" | "error";
type FulfillmentMethod = "pickup" | "delivery";
type Review = {
  id: string;
  authorName: string;
  authorUrl: string | null;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime: string | null;
  googleMapsUri: string | null;
};

type ReviewsResponse = {
  configured: boolean;
  placeName: string;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string | null;
  reviews: Review[];
};

const copy = {
  en: {
    announcement: "Proudly serving Lebanon with quality and care since 1990.",
    navShop: "Shop",
    navAbout: "About",
    navVisit: "Visit",
    heroEyebrow: "Local clothing and home essentials",
    heroTitle: "Comfort essentials for every family",
    heroBody:
      "Underwear, boxers, pajamas, socks, tracksuits, hats, gloves, pillows, and bedsheets for men, women, and children.",
    shopCatalog: "Shop the catalog",
    whatsapp: "WhatsApp us",
    trusted: "Trusted since 1990",
    trustedBody: "Over 30 years of neighborhood service.",
    quality: "Quality you can feel",
    qualityBody: "Soft everyday materials selected for family use.",
    local: "Local & reliable",
    localBody: "A Lebanon-based shop with practical essentials.",
    categoryTitle: "Shop by category",
    categoryKicker: "Browse the store",
    viewCatalog: "View catalog",
    dropsTitle: "Seasonal essentials",
    dropsBody: "Simple, useful drops built around what families ask for most.",
    catalogTitle: "Catalog preview",
    catalogBody:
      "Pick a size, add items to your cart, then place a cash order. Product data is sample content until real inventory is added.",
    allCategories: "All categories",
    sizes: "Sizes",
    inquire: "Ask about this",
    addToCart: "Add to cart",
    cart: "Cart",
    checkout: "Cash checkout",
    checkoutBody:
      "No online card payment. Submit the order and the store confirms by phone or WhatsApp.",
    emptyCart: "Your cart is empty.",
    emptyCartBody: "Add catalog items before placing a cash order.",
    quantity: "Qty",
    remove: "Remove",
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Phone number",
    addressLine1: "Address 1",
    buildingName: "Building name",
    floorNumber: "Floor number",
    landline: "Landline",
    required: "*",
    optionalDetails: "Optional details",
    fulfillment: "Fulfillment",
    pickup: "Pickup",
    delivery: "Delivery",
    notes: "Notes",
    notesPlaceholder: "Sizes, color preferences, or timing details",
    cashOnly: "Cash only",
    submitOrder: "Place cash order",
    submitting: "Placing order...",
    orderSuccess: "Order received. The store will confirm it soon.",
    orderError: "Could not place the order. Try again or use WhatsApp.",
    supabaseMissing:
      "Portfolio demo only: backend order storage was purposely removed from this public UI copy.",
    noProductsTitle: "No matching products",
    noProductsBody: "Change the audience or category to see more catalog items.",
    sinceTitle: "A neighborhood store since 1990",
    sinceBody:
      "Rafik Al-khayyat Store is built around practical comfort: reliable basics, seasonal homewear, and textile essentials for the whole household.",
    aboutPointOne: "Men, women, and children covered in one catalog.",
    aboutPointTwo: "Everyday underwear, socks, pajamas, accessories, and home textiles.",
    aboutPointThree: "Cash orders and WhatsApp inquiries now, ready for real inventory later.",
    visitTitle: "Visit or message the store",
    visitBody:
      "Use the map link for the current location. Phone, address, hours, and social links are editable before launch.",
    map: "Open Google Maps",
    hours: "Hours",
    address: "Address",
    contactNote: "Contact placeholders",
    reviewsKicker: "Google reviews",
    reviewsTitle: "What customers say",
    reviewsBody:
      "Real Google reviews are imported from the store listing when the Google Places API is configured.",
    reviewsLoading: "Loading Google reviews...",
    reviewsUnavailable:
      "Google reviews will appear here after the Places API key is added in production.",
    reviewCount: "Google reviews",
    viewOnGoogle: "View on Google",
    footer: "Cash catalog checkout shown with portfolio-safe mock order handling.",
    catalogCount: "sample products",
    inSeason: "In season",
    since: "Since",
    nearby: "Everyday essentials nearby",
  },
  ar: {
    announcement: "نخدم لبنان بجودة واهتمام منذ عام 1990.",
    navShop: "المتجر",
    navAbout: "عن المحل",
    navVisit: "الزيارة",
    heroEyebrow: "ملابس وأساسيات منزلية محلية",
    heroTitle: "أساسيات مريحة لكل العائلة",
    heroBody:
      "ملابس داخلية، بوكسر، بيجامات، جوارب، تريننغات، قبعات، قفازات، مخدات وشراشف للرجال والنساء والأطفال.",
    shopCatalog: "تصفح الكتالوج",
    whatsapp: "راسلنا واتساب",
    trusted: "ثقة منذ 1990",
    trustedBody: "أكثر من 30 سنة خدمة محلية.",
    quality: "جودة تلمسها",
    qualityBody: "مواد يومية ناعمة مختارة للعائلة.",
    local: "محلي وموثوق",
    localBody: "محل في لبنان لأساسيات عملية.",
    categoryTitle: "تسوق حسب الفئة",
    categoryKicker: "تصفح المحل",
    viewCatalog: "عرض الكتالوج",
    dropsTitle: "أساسيات موسمية",
    dropsBody: "تشكيلات بسيطة ومفيدة مبنية على أكثر ما تحتاجه العائلات.",
    catalogTitle: "معاينة الكتالوج",
    catalogBody:
      "اختر المقاس، أضف المنتجات إلى السلة، ثم أرسل طلباً للدفع نقداً. بيانات المنتجات تجريبية حتى إضافة المخزون الحقيقي.",
    allCategories: "كل الفئات",
    sizes: "المقاسات",
    inquire: "اسأل عن هذا",
    addToCart: "أضف إلى السلة",
    cart: "السلة",
    checkout: "طلب نقدي",
    checkoutBody:
      "لا يوجد دفع بالبطاقة حالياً. أرسل الطلب وسيتم التأكيد عبر الهاتف أو واتساب.",
    emptyCart: "السلة فارغة.",
    emptyCartBody: "أضف منتجات من الكتالوج قبل إرسال الطلب.",
    quantity: "الكمية",
    remove: "حذف",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    addressLine1: "العنوان 1",
    buildingName: "اسم المبنى",
    floorNumber: "رقم الطابق",
    landline: "الهاتف الأرضي",
    required: "*",
    optionalDetails: "تفاصيل اختيارية",
    fulfillment: "طريقة الاستلام",
    pickup: "استلام من المحل",
    delivery: "توصيل",
    notes: "ملاحظات",
    notesPlaceholder: "المقاسات، الألوان، أو وقت الاستلام",
    cashOnly: "دفع نقداً فقط",
    submitOrder: "إرسال الطلب النقدي",
    submitting: "جاري إرسال الطلب...",
    orderSuccess: "تم استلام الطلب. سيتواصل المحل للتأكيد قريباً.",
    orderError: "تعذر إرسال الطلب. جرّب مرة أخرى أو استخدم واتساب.",
    supabaseMissing:
      "نسخة عرض فقط: تمت إزالة تخزين الطلبات الخلفي عمداً من نسخة الواجهة العامة.",
    noProductsTitle: "لا توجد منتجات مطابقة",
    noProductsBody: "غيّر الفئة أو الجمهور لعرض منتجات أخرى من الكتالوج.",
    sinceTitle: "محل حي منذ 1990",
    sinceBody:
      "محل رفيق الخياط قائم على الراحة العملية: أساسيات موثوقة، ملابس منزلية موسمية، ومنسوجات لكل البيت.",
    aboutPointOne: "كتالوج واحد للرجال والنساء والأطفال.",
    aboutPointTwo: "ملابس داخلية، جوارب، بيجامات، إكسسوارات ومنسوجات منزلية.",
    aboutPointThree: "طلبات نقدية واستفسارات واتساب الآن، وجاهز لإضافة مخزون حقيقي لاحقاً.",
    visitTitle: "زورونا أو راسلوا المحل",
    visitBody:
      "استخدم رابط الخريطة للموقع الحالي. الهاتف والعنوان والدوام وروابط التواصل قابلة للتحديث قبل الإطلاق.",
    map: "افتح Google Maps",
    hours: "الدوام",
    address: "العنوان",
    contactNote: "بيانات تواصل مؤقتة",
    reviewsKicker: "تقييمات Google",
    reviewsTitle: "ماذا يقول الزبائن",
    reviewsBody:
      "يتم استيراد تقييمات Google الحقيقية من صفحة المحل عند تفعيل Google Places API.",
    reviewsLoading: "جاري تحميل تقييمات Google...",
    reviewsUnavailable:
      "ستظهر تقييمات Google هنا بعد إضافة مفتاح Places API في بيئة الإنتاج.",
    reviewCount: "تقييمات Google",
    viewOnGoogle: "عرض على Google",
    footer: "كتالوج نقدي مع معالجة طلبات تجريبية آمنة للعرض.",
    catalogCount: "منتجات تجريبية",
    inSeason: "جديد الموسم",
    since: "منذ",
    nearby: "أساسيات قريبة منك",
  },
} satisfies Record<Locale, Record<string, string>>;

const audienceLabels: Record<Audience, Record<Locale, string>> = {
  men: { en: "Men", ar: "رجال" },
  women: { en: "Women", ar: "نساء" },
  kids: { en: "Kids", ar: "أطفال" },
  home: { en: "Home", ar: "منزل" },
};

const fulfillmentOptions: FulfillmentMethod[] = ["pickup", "delivery"];

function buildWhatsappLink(locale: Locale, subject: string) {
  const message =
    locale === "ar"
      ? `مرحباً Rafik Al-khayyat Store، أريد الاستفسار عن: ${subject}`
      : `Hello Rafik Al-khayyat Store, I would like to ask about: ${subject}`;

  return `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(
    message,
  )}`;
}

function productAudience(product: Product, locale: Locale) {
  return product.audiences
    .map((audience) => audienceLabels[audience][locale])
    .join(" / ");
}

function cartKey(productId: string, size: string) {
  return `${productId}:${size}`;
}

function WhatsappCta({
  locale,
  subject,
  className,
  children,
}: {
  locale: Locale;
  subject: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={buildWhatsappLink(locale, subject)}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-rust" aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${index < Math.round(rating) ? "fill-current" : "text-charcoal/20"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function ReviewsSection({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [reviewsData, setReviewsData] = useState<ReviewsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timeoutId = window.setTimeout(() => {
      setReviewsData({
        configured: false,
        placeName: storeConfig.name[locale],
        rating: 4.8,
        userRatingCount: 36,
        googleMapsUri: storeConfig.mapsUrl,
        reviews: [],
      });
      setIsLoading(false);
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [locale]);

  const positiveReviews =
    reviewsData?.reviews.filter((review) => review.rating >= 4).slice(0, 10) ?? [];
  const googleMapsUri = reviewsData?.googleMapsUri ?? storeConfig.mapsUrl;

  return (
    <section
      id="reviews"
      className="border-t border-charcoal/10 bg-cream px-5 py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">
              {t.reviewsKicker}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
              {t.reviewsTitle}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-charcoal/68">{t.reviewsBody}</p>
          </div>

          <div className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-semibold">
                {reviewsData?.rating?.toFixed(1) ?? "-"}
              </span>
              <div>
                {reviewsData?.rating ? <Stars rating={reviewsData.rating} /> : null}
                <p className="mt-1 text-sm text-charcoal/62">
                  {reviewsData?.userRatingCount ?? positiveReviews.length} {t.reviewCount}
                </p>
              </div>
            </div>
            <a
              href={googleMapsUri}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rust transition hover:text-rust-dark"
            >
              {t.viewOnGoogle}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        </div>

        {isLoading ? (
          <div className="rounded-lg border border-dashed border-charcoal/20 bg-white/65 p-8 text-center text-charcoal/65">
            {t.reviewsLoading}
          </div>
        ) : positiveReviews.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {positiveReviews.map((review) => (
              <article
                key={review.id}
                className="flex min-h-56 flex-col rounded-lg border border-charcoal/10 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Stars rating={review.rating} />
                    <p className="mt-3 font-semibold text-charcoal">{review.authorName}</p>
                    {review.relativeTime ? (
                      <p className="mt-1 text-sm text-charcoal/55">{review.relativeTime}</p>
                    ) : null}
                  </div>
                  <Quote className="h-6 w-6 shrink-0 text-sage/55" aria-hidden="true" />
                </div>
                <p className="mt-5 flex-1 leading-7 text-charcoal/70">
                  {review.text || reviewsData?.placeName}
                </p>
                <a
                  href={review.googleMapsUri ?? googleMapsUri}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-rust transition hover:text-rust-dark"
                >
                  {t.viewOnGoogle}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-charcoal/20 bg-white/65 p-8 text-center">
            <p className="font-semibold text-charcoal">{t.reviewsUnavailable}</p>
            <a
              href={googleMapsUri}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rust transition hover:text-rust-dark"
            >
              {t.viewOnGoogle}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function Storefront() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeAudience, setActiveAudience] = useState<"all" | Audience>("all");
  const [activeCategory, setActiveCategory] = useState<"all" | CategoryId>("all");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfillmentMethod, setFulfillmentMethod] = useState<FulfillmentMethod>("pickup");
  const [addressLine1, setAddressLine1] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [landline, setLandline] = useState("");
  const [notes, setNotes] = useState("");
  const [checkoutStatus, setCheckoutStatus] = useState<CheckoutStatus>("idle");
  const [checkoutError, setCheckoutError] = useState("");

  const t = copy[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const cartQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredCategories = useMemo(() => {
    if (activeAudience === "all") return categories;
    return categories.filter((category) => category.audiences.includes(activeAudience));
  }, [activeAudience]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const audienceMatch =
        activeAudience === "all" || product.audiences.includes(activeAudience);
      const categoryMatch = activeCategory === "all" || product.categoryId === activeCategory;
      return audienceMatch && categoryMatch;
    });
  }, [activeAudience, activeCategory]);

  function addToCart(product: Product) {
    const size = selectedSizes[product.id] || product.sizes[0];
    const key = cartKey(product.id, size);

    setCart((current) => {
      const existing = current.find((item) => cartKey(item.productId, item.size) === key);
      if (existing) {
        return current.map((item) =>
          cartKey(item.productId, item.size) === key
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...current,
        {
          productId: product.id,
          name: product.name[locale],
          categoryId: product.categoryId,
          quantity: 1,
          size,
          price: product.price,
        },
      ];
    });
  }

  function updateCartQuantity(item: CartItem, delta: number) {
    const key = cartKey(item.productId, item.size);
    setCart((current) =>
      current
        .map((cartItem) =>
          cartKey(cartItem.productId, cartItem.size) === key
            ? { ...cartItem, quantity: cartItem.quantity + delta }
            : cartItem,
        )
        .filter((cartItem) => cartItem.quantity > 0),
    );
  }

  function removeCartItem(item: CartItem) {
    const key = cartKey(item.productId, item.size);
    setCart((current) =>
      current.filter((cartItem) => cartKey(cartItem.productId, cartItem.size) !== key),
    );
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCheckoutError("");

    setCheckoutStatus("submitting");

    try {
      await createCashOrder({
        firstName,
        lastName,
        email,
        phone,
        addressLine1,
        buildingName,
        floorNumber,
        landline,
        fulfillmentMethod,
        notes,
        locale,
        items: cart,
      });

      setCheckoutStatus("success");
      setCart([]);
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setFulfillmentMethod("pickup");
      setAddressLine1("");
      setBuildingName("");
      setFloorNumber("");
      setLandline("");
      setNotes("");
    } catch (error) {
      setCheckoutStatus("error");
      setCheckoutError(error instanceof Error ? error.message : t.orderError);
    }
  }

  return (
    <main lang={locale} dir={dir} className="min-h-screen bg-warm text-charcoal">
      <div className="bg-rust px-5 py-3 text-center text-sm font-medium text-white">
        <span className="inline-flex items-center gap-2">
          <Truck className="h-4 w-4" aria-hidden="true" />
          {t.announcement}
        </span>
      </div>

      <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-warm/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5 lg:px-8">
          <a
            href="#top"
            className="group relative block h-16 w-28 shrink-0 overflow-hidden sm:h-20 sm:w-36"
            aria-label="Rafik Al-khayyat Store home"
          >
            <Image
              src="/brand/brand-logo.svg"
              alt="Rafik Al-khayyat Store"
              fill
              priority
              sizes="(min-width: 640px) 144px, 112px"
              className="object-contain"
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-charcoal/80 md:flex">
            <a className="transition hover:text-rust" href="#shop">
              {t.navShop}
            </a>
            <a className="transition hover:text-rust" href="#about">
              {t.navAbout}
            </a>
            <a className="transition hover:text-rust" href="#visit">
              {t.navVisit}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#checkout"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/10 bg-white/70 text-charcoal transition hover:border-rust/40 hover:text-rust"
              aria-label={t.cart}
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {cartQuantity > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rust px-1 text-xs font-bold text-white">
                  {cartQuantity}
                </span>
              ) : null}
            </a>
            <button
              type="button"
              onClick={() => setLocale((current) => (current === "en" ? "ar" : "en"))}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-charcoal/10 bg-white px-4 text-sm font-semibold text-charcoal shadow-sm transition hover:border-rust/40 hover:text-rust"
              aria-label="Toggle language"
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              {locale === "en" ? "AR" : "EN"}
            </button>
          </div>
        </div>
      </header>

      <a
        href="#top"
        aria-label="Back to Rafik Al-khayyat Store home"
        className="fixed bottom-20 right-3 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-sage/20 bg-warm/78 p-1 shadow-xl shadow-charcoal/10 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-rust/45 hover:bg-white md:bottom-6 md:right-6 md:h-20 md:w-20 md:p-1.5"
      >
        <Image
          src="/brand/brand-mark.svg"
          alt=""
          width={72}
          height={72}
          className="h-full w-full rounded-full object-contain"
          aria-hidden="true"
        />
      </a>

      <section id="top" className="relative overflow-hidden border-b border-charcoal/10">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-[0.05] mix-blend-multiply [mask-image:linear-gradient(to_bottom,black_0%,black_38%,transparent_86%)]"
          aria-hidden="true"
        >
          <Image
            src="/brand/brand-background.svg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>
        <div className="relative mx-auto grid max-w-7xl lg:min-h-[650px] lg:grid-cols-[0.78fr_1.22fr]">
          <div className="relative z-10 flex flex-col justify-center px-5 py-16 lg:px-8 lg:py-24">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-sage/35 bg-sage/10 px-4 py-2 text-sm font-semibold text-sage-dark">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t.heroEyebrow}
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-normal text-charcoal sm:text-6xl lg:text-7xl">
              {t.heroTitle}
            </h1>
            <div className="my-8 flex items-center gap-5 text-sage">
              <span className="h-px w-14 bg-rust" />
              <span className="text-2xl">*</span>
              <span className="h-px w-14 bg-rust" />
            </div>
            <p className="max-w-xl text-lg leading-8 text-charcoal/70">{t.heroBody}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#shop"
                className="inline-flex h-14 items-center justify-center gap-3 rounded-md bg-rust px-7 text-base font-semibold text-white shadow-lg shadow-rust/15 transition hover:bg-rust-dark"
              >
                {t.shopCatalog}
                <ArrowRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
              </a>
              <WhatsappCta
                locale={locale}
                subject={t.heroTitle}
                className="inline-flex h-14 items-center justify-center gap-3 rounded-md border border-sage/50 bg-white px-7 text-base font-semibold text-sage-dark transition hover:border-sage hover:bg-sage/10"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t.whatsapp}
              </WhatsappCta>
            </div>

            <div className="mt-14 grid gap-5 text-sm sm:grid-cols-3">
              {[
                { icon: BadgeCheck, title: t.trusted, body: t.trustedBody },
                { icon: Sparkles, title: t.quality, body: t.qualityBody },
                { icon: MapPin, title: t.local, body: t.localBody },
              ].map((item) => (
                <div key={item.title} className="border-sage/20 sm:border-e sm:pe-4 last:border-0">
                  <item.icon className="mb-3 h-6 w-6 text-sage" aria-hidden="true" />
                  <p className="font-semibold text-charcoal">{item.title}</p>
                  <p className="mt-1 leading-5 text-charcoal/60">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 min-h-[430px] overflow-hidden bg-cream/95 lg:min-h-full">
            <Image
              src="/images/hero-storefront.png"
              alt="Folded pajamas, socks, underwear, pillows, and bedsheets in Rafik Al-khayyat Store"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              priority
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/35 to-transparent p-5 lg:hidden">
              <p className="text-sm font-semibold text-white">{storeConfig.name[locale]}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">
                {t.categoryKicker}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
                {t.categoryTitle}
              </h2>
            </div>
            <a href="#catalog" className="inline-flex items-center gap-2 font-semibold text-rust">
              {t.viewCatalog}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              { id: "men" as const, label: audienceLabels.men[locale], image: "/images/family-essentials.png" },
              { id: "women" as const, label: audienceLabels.women[locale], image: "/images/family-essentials.png" },
              { id: "kids" as const, label: audienceLabels.kids[locale], image: "/images/socks-accessories.png" },
              { id: "home" as const, label: audienceLabels.home[locale], image: "/images/home-textiles.png" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveAudience(item.id);
                  setActiveCategory("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative min-h-52 overflow-hidden rounded-lg bg-white text-start shadow-sm ring-1 ring-charcoal/8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/10"
              >
                <Image
                  src={item.image}
                  alt={`${item.label} category`}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover opacity-88 transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5 text-white">
                  <span className="text-2xl font-semibold">{item.label}</span>
                  <ChevronRight className="h-6 w-6 rounded-full bg-white/20 p-1 rtl:rotate-180" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-cream px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">
              {t.inSeason}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
              {t.dropsTitle}
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-charcoal/68">{t.dropsBody}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {seasonalDrops.map((drop) => (
              <button
                key={drop.title.en}
                type="button"
                onClick={() => {
                  setActiveCategory(drop.categoryId);
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-lg border border-charcoal/10 bg-warm p-6 text-start transition hover:border-rust/35 hover:bg-white"
              >
                <p className="text-lg font-semibold">{drop.title[locale]}</p>
                <p className="mt-3 text-sm leading-6 text-charcoal/65">{drop.body[locale]}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-rust">
                  {t.viewCatalog}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="catalog" className="px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">
                {filteredProducts.length} {t.catalogCount}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
                {t.catalogTitle}
              </h2>
            </div>
            <p className="max-w-2xl leading-7 text-charcoal/68 lg:ms-auto">{t.catalogBody}</p>
          </div>

          <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
            {audiences.map((audience) => (
              <button
                key={audience.id}
                type="button"
                onClick={() => {
                  setActiveAudience(audience.id);
                  setActiveCategory("all");
                }}
                className={`h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition ${
                  activeAudience === audience.id
                    ? "border-charcoal bg-charcoal text-white"
                    : "border-charcoal/12 bg-white text-charcoal hover:border-rust/40 hover:text-rust"
                }`}
              >
                {audience.name[locale]}
              </button>
            ))}
          </div>

          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition ${
                activeCategory === "all"
                  ? "border-rust bg-rust text-white"
                  : "border-charcoal/12 bg-white text-charcoal/72 hover:border-rust/40"
              }`}
            >
              {t.allCategories}
            </button>
            {filteredCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition ${
                  activeCategory === category.id
                    ? "border-rust bg-rust text-white"
                    : "border-charcoal/12 bg-white text-charcoal/72 hover:border-rust/40"
                }`}
              >
                {category.name[locale]}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product) => {
                const selectedSize = selectedSizes[product.id] || product.sizes[0];

                return (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-lg border border-charcoal/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/10"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                      <Image
                        src={product.image}
                        alt={product.name[locale]}
                        fill
                        sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-500 hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-rust shadow-sm">
                        {product.badge[locale]}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
                        {productAudience(product, locale)}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold">{product.name[locale]}</h3>
                      <p className="mt-3 min-h-16 text-sm leading-6 text-charcoal/64">
                        {product.description[locale]}
                      </p>
                      <div className="mt-5 border-t border-charcoal/10 pt-4 text-sm text-charcoal/68">
                        <label className="block">
                          <span className="font-semibold text-charcoal">{t.sizes}</span>
                          <select
                            value={selectedSize}
                            onChange={(event) =>
                              setSelectedSizes((current) => ({
                                ...current,
                                [product.id]: event.target.value,
                              }))
                            }
                            className="mt-2 h-10 w-full rounded-md border border-charcoal/12 bg-warm px-3 text-sm font-medium text-charcoal outline-none transition focus:border-rust"
                          >
                            {product.sizes.map((size) => (
                              <option key={size} value={size}>
                                {size}
                              </option>
                            ))}
                          </select>
                        </label>
                        <p className="mt-3">{product.price}</p>
                      </div>
                      <div className="mt-5 grid gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-charcoal px-4 text-sm font-semibold text-white transition hover:bg-rust"
                        >
                          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                          {t.addToCart}
                        </button>
                        <WhatsappCta
                          locale={locale}
                          subject={product.name[locale]}
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-sage/35 px-4 text-sm font-semibold text-sage-dark transition hover:bg-sage/10"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          {t.inquire}
                        </WhatsappCta>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-lg border border-charcoal/10 bg-white p-8 text-center">
              <p className="text-xl font-semibold text-charcoal">{t.noProductsTitle}</p>
              <p className="mt-2 text-sm leading-6 text-charcoal/64">{t.noProductsBody}</p>
            </div>
          )}
        </div>
      </section>

      <section id="checkout" className="border-y border-charcoal/10 bg-cream px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[90rem] gap-8 xl:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">
              {t.cashOnly}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
              {t.checkout}
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-charcoal/68">{t.checkoutBody}</p>

            <div className="mt-6 flex gap-3 rounded-lg border border-rust/25 bg-rust/8 p-4 text-sm leading-6 text-rust-dark">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{t.supabaseMissing}</p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
            <div className="rounded-lg border border-charcoal/10 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{t.cart}</h3>
                <span className="rounded-full bg-cream px-3 py-1 text-sm font-semibold text-rust">
                  {cartQuantity}
                </span>
              </div>

              {cart.length > 0 ? (
                <div className="mt-5 grid gap-3">
                  {cart.map((item) => (
                    <div
                      key={cartKey(item.productId, item.size)}
                      className="rounded-lg border border-charcoal/10 bg-warm p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="mt-1 text-sm text-charcoal/62">
                            {t.sizes}: {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCartItem(item)}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-charcoal/55 transition hover:bg-white hover:text-rust"
                          aria-label={t.remove}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <p className="text-sm text-charcoal/62">{item.price}</p>
                        <div className="flex items-center rounded-full border border-charcoal/10 bg-white">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item, -1)}
                            className="inline-flex h-9 w-9 items-center justify-center text-charcoal transition hover:text-rust"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item, 1)}
                            className="inline-flex h-9 w-9 items-center justify-center text-charcoal transition hover:text-rust"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-lg border border-dashed border-charcoal/18 bg-warm p-6 text-center">
                  <p className="font-semibold">{t.emptyCart}</p>
                  <p className="mt-2 text-sm leading-6 text-charcoal/62">{t.emptyCartBody}</p>
                </div>
              )}
            </div>

            <form onSubmit={submitOrder} className="rounded-lg border border-charcoal/10 bg-white p-6 shadow-sm">
              <div className="grid gap-4">
                <div className="grid min-w-0 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
                  <label className="grid gap-2 text-sm font-semibold text-charcoal">
                    <span>{t.firstName} <span className="text-rust">{t.required}</span></span>
                    <input
                      required
                      value={firstName}
                      onChange={(event) => setFirstName(event.target.value)}
                      className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-charcoal">
                    <span>{t.lastName} <span className="text-rust">{t.required}</span></span>
                    <input
                      required
                      value={lastName}
                      onChange={(event) => setLastName(event.target.value)}
                      className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                    />
                  </label>
                </div>
                <label className="grid gap-2 text-sm font-semibold text-charcoal">
                  {t.email}
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-charcoal">
                  <span>{t.phone} <span className="text-rust">{t.required}</span></span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-charcoal">
                  <span>{t.addressLine1} <span className="text-rust">{t.required}</span></span>
                  <input
                    required
                    value={addressLine1}
                    onChange={(event) => setAddressLine1(event.target.value)}
                    className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                  />
                </label>
                <div className="grid min-w-0 gap-4 sm:grid-cols-2 [&>*]:min-w-0">
                  <label className="grid gap-2 text-sm font-semibold text-charcoal">
                    <span>{t.buildingName} <span className="text-rust">{t.required}</span></span>
                    <input
                      required
                      value={buildingName}
                      onChange={(event) => setBuildingName(event.target.value)}
                      className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-charcoal">
                    <span>{t.floorNumber} <span className="text-rust">{t.required}</span></span>
                    <input
                      required
                      value={floorNumber}
                      onChange={(event) => setFloorNumber(event.target.value)}
                      className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                    />
                  </label>
                </div>
                <fieldset className="grid gap-2">
                  <legend className="text-sm font-semibold text-charcoal">
                    {t.fulfillment} <span className="text-rust">{t.required}</span>
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {fulfillmentOptions.map((method) => (
                      <label
                        key={method}
                        className={`flex h-12 cursor-pointer items-center justify-center rounded-md border px-4 text-sm font-semibold transition ${
                          fulfillmentMethod === method
                            ? "border-charcoal bg-charcoal text-white"
                            : "border-charcoal/12 bg-warm text-charcoal hover:border-rust/35"
                        }`}
                      >
                        <input
                          type="radio"
                          name="fulfillment"
                          value={method}
                          checked={fulfillmentMethod === method}
                          onChange={() => setFulfillmentMethod(method)}
                          className="sr-only"
                        />
                        {method === "pickup" ? t.pickup : t.delivery}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="border-t border-charcoal/10 pt-4">
                  <p className="mb-3 text-sm font-semibold text-charcoal/68">
                    {t.optionalDetails}
                  </p>
                  <div className="grid gap-4">
                    <label className="grid gap-2 text-sm font-semibold text-charcoal">
                      {t.landline}
                      <input
                        type="tel"
                        value={landline}
                        onChange={(event) => setLandline(event.target.value)}
                        className="h-12 min-w-0 rounded-md border border-charcoal/12 bg-warm px-4 text-base font-normal outline-none transition focus:border-rust"
                      />
                    </label>
                  </div>
                </div>
                <label className="grid gap-2 text-sm font-semibold text-charcoal">
                  {t.notes}
                  <textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="min-h-24 rounded-md border border-charcoal/12 bg-warm px-4 py-3 text-base font-normal outline-none transition focus:border-rust"
                  />
                </label>
              </div>

              {checkoutStatus === "success" ? (
                <div className="mt-5 flex gap-3 rounded-lg border border-sage/25 bg-sage/10 p-4 text-sm leading-6 text-sage-dark">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{t.orderSuccess}</p>
                </div>
              ) : null}

              {checkoutStatus === "error" ? (
                <div className="mt-5 flex gap-3 rounded-lg border border-rust/25 bg-rust/8 p-4 text-sm leading-6 text-rust-dark">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{checkoutError || t.orderError}</p>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={cart.length === 0 || checkoutStatus === "submitting"}
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-rust px-5 text-sm font-semibold text-white transition hover:bg-rust-dark disabled:cursor-not-allowed disabled:bg-charcoal/30"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                {checkoutStatus === "submitting" ? t.submitting : t.submitOrder}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section id="about" className="border-b border-charcoal/10 bg-sage-dark px-5 py-16 text-white lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cream">
              {t.since} 1990
            </p>
            <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-normal sm:text-5xl">
              {t.sinceTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">{t.sinceBody}</p>
          </div>
          <div className="grid gap-4">
            {[t.aboutPointOne, t.aboutPointTwo, t.aboutPointThree].map((point) => (
              <div key={point} className="flex gap-4 rounded-lg border border-white/12 bg-white/8 p-5">
                <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-cream" aria-hidden="true" />
                <p className="leading-7 text-white/86">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="px-5 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="rounded-lg border border-charcoal/10 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rust">
              {t.contactNote}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
              {t.visitTitle}
            </h2>
            <p className="mt-5 leading-7 text-charcoal/68">{t.visitBody}</p>
            <div className="mt-8 grid gap-4">
              <div className="flex gap-4 rounded-lg bg-cream p-5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-rust" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{t.hours}</p>
                  <p className="mt-1 text-sm text-charcoal/64">{storeConfig.hours[locale]}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-lg bg-cream p-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-rust" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{t.address}</p>
                  <p className="mt-1 text-sm text-charcoal/64">{storeConfig.address[locale]}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-charcoal/10 bg-charcoal text-white">
            <div className="relative min-h-72">
              <Image
                src="/images/home-textiles.png"
                alt="Pillows and bedsheets display"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cream">
                  {storeConfig.name[locale]}
                </p>
                <p className="mt-2 text-2xl font-semibold">{t.nearby}</p>
              </div>
            </div>
            <div className="grid gap-3 p-6 sm:grid-cols-2">
              <a
                href={storeConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-md bg-white px-5 font-semibold text-charcoal transition hover:bg-cream"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t.map}
              </a>
              <WhatsappCta
                locale={locale}
                subject={storeConfig.name[locale]}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-md border border-white/20 px-5 font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.whatsapp}
              </WhatsappCta>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection locale={locale} />

      <footer className="border-t border-charcoal/10 px-5 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-charcoal/62 md:flex-row md:items-center">
          <p>
            {storeConfig.name[locale]} - {t.since} {storeConfig.since}
          </p>
          <p>{t.footer}</p>
        </div>
      </footer>
    </main>
  );
}
