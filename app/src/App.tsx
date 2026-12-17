import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  loadEasyReading,
  loadQuotes,
  saveEasyReading,
  saveQuotes,
  type SavedQuote,
} from "./storage";

const heroImage =
  "https://images.unsplash.com/photo-1679364297777-1db77b6199be?auto=format&fit=crop&w=2200&q=88";

const collections = [
  {
    title: "Driveway Gates",
    description: "Custom swing and sliding gates built for lasting curb appeal.",
    image:
      "https://images.unsplash.com/photo-1645005047304-223bb24b355a?auto=format&fit=crop&w=1000&q=82",
    category: "gates",
  },
  {
    title: "Gate Automation",
    description: "Reliable operators, access controls and safety systems.",
    image:
      "https://images.unsplash.com/photo-1744858207708-6c3cfccc9319?auto=format&fit=crop&w=1000&q=82",
    category: "openers",
  },
  {
    title: "Fences & Railings",
    description: "Coordinated aluminum and steel work for a complete property.",
    image:
      "https://images.unsplash.com/photo-1645005047809-8a7740441037?auto=format&fit=crop&w=1000&q=82",
    category: "fences",
  },
] as const;

type CatalogCategory = (typeof collections)[number]["category"];

const catalog = {
  gates: {
    label: "Gates",
    heading: "A gate for every entrance.",
    description:
      "Explore custom driveway, privacy and pedestrian gates. Every design can be adapted to your dimensions, finish and opening system.",
    items: [
      {
        title: "Automatic Driveway Gates",
        type: "Swing & sliding",
        image:
          "https://www.gatesnfences.com/sitebuilder/images/Driveway_Gates_Safety_Design_Sliding_Estate_Swing_Aluminum_Metal_Iron_Security-210x135.jpg",
      },
      {
        title: "Aluminum Estate Gates",
        type: "Custom ornamental",
        image:
          "https://www.gatesnfences.com/sitebuilder/images/Aluminum_Wrought_Iron_Driveway_Gate_Golden_Orchid-210x135.jpg",
      },
      {
        title: "Privacy Gates",
        type: "Modern & traditional",
        image:
          "https://images.unsplash.com/photo-1645005047304-223bb24b355a?auto=format&fit=crop&w=900&q=82",
      },
      {
        title: "Garden & Walk Gates",
        type: "Pedestrian entrances",
        image:
          "https://www.gatesnfences.com/sitebuilder/images/Garden_Gate_Walk_Pedestrian_Yard_Patio_Gate-135x177-141x173-150x173.jpg",
      },
    ],
  },
  openers: {
    label: "Openers",
    heading: "Automation you can rely on.",
    description:
      "Find residential and commercial operators, access controls and safety equipment from leading gate automation brands.",
    items: [
      {
        title: "Swing Gate Openers",
        type: "Residential & commercial",
        image:
          "https://images.unsplash.com/photo-1744858207708-6c3cfccc9319?auto=format&fit=crop&w=900&q=82",
      },
      {
        title: "Slide Gate Operators",
        type: "Residential & commercial",
        image:
          "https://images.unsplash.com/photo-1679364297777-1db77b6199be?auto=format&fit=crop&w=900&q=82",
      },
      {
        title: "Barrier Gate Systems",
        type: "Traffic control",
        image:
          "https://images.unsplash.com/photo-1645005047809-8a7740441037?auto=format&fit=crop&w=900&q=82",
      },
      {
        title: "Access Control",
        type: "Keypads, remotes & entry",
        image:
          "https://images.unsplash.com/photo-1613850011958-cfb3e7364058?auto=format&fit=crop&w=900&q=82",
      },
    ],
  },
  fences: {
    label: "Fences & Railings",
    heading: "Finish the property beautifully.",
    description:
      "Coordinate your gate with custom aluminum fencing, garden enclosures, balcony rails and architectural handrails.",
    items: [
      {
        title: "Aluminum Fences",
        type: "Pool, garden & perimeter",
        image:
          "https://www.gatesnfences.com/sitebuilder/images/Pool_Garden_Aluminum_Fence_Candy_cane-210x135.jpg",
      },
      {
        title: "Balcony Railings",
        type: "Decorative metalwork",
        image:
          "https://www.gatesnfences.com/sitebuilder/images/Sunshine_Decorative_Balcony_HandRails_or_Railings-210x150.jpg",
      },
      {
        title: "Modern Railings",
        type: "Clean architectural lines",
        image:
          "https://images.unsplash.com/photo-1645005047809-8a7740441037?auto=format&fit=crop&w=900&q=82",
      },
      {
        title: "Garden Fencing",
        type: "Matching enclosures",
        image:
          "https://www.gatesnfences.com/sitebuilder/images/Garden_Gate_Aluminum_Fence_Rolling_Calm-210x135.jpg",
      },
    ],
  },
} satisfies Record<
  CatalogCategory,
  {
    label: string;
    heading: string;
    description: string;
    items: { title: string; type: string; image: string }[];
  }
>;

type CatalogProduct = (typeof catalog)[CatalogCategory]["items"][number];

const productDetails: Record<
  CatalogProduct["title"],
  { introduction: string; features: string[]; applications: string }
> = {
  "Automatic Driveway Gates": {
    introduction:
      "A complete custom entrance designed around your property, traffic flow and preferred opening style. Choose a classic swing configuration or a space-efficient sliding system.",
    features: ["Custom aluminum construction", "Swing or slide configurations", "Automation-ready fabrication", "Powder-coated exterior finish"],
    applications: "Estate entrances, residential driveways and private communities.",
  },
  "Aluminum Estate Gates": {
    introduction:
      "Architectural gates with the presence of traditional ornamental iron and the low-maintenance performance of aluminum. Every pattern is scaled and fabricated for your entrance.",
    features: ["Fully custom ornamental patterns", "Lightweight, corrosion-resistant aluminum", "Coordinated columns and pedestrian gates", "Wide selection of colors and accents"],
    applications: "Luxury residences, estates and signature property entrances.",
  },
  "Privacy Gates": {
    introduction:
      "Solid and semi-private gate designs that create a secure, refined boundary without sacrificing curb appeal. Slat spacing and decorative details are tailored to your privacy goals.",
    features: ["Full or partial privacy layouts", "Horizontal and vertical designs", "Custom spacing and infill options", "Manual or automated operation"],
    applications: "Driveways, side yards, service entrances and private courtyards.",
  },
  "Garden & Walk Gates": {
    introduction:
      "Pedestrian gates built to complement your home, landscape and surrounding fence. Each gate is sized for the opening and finished with dependable, easy-to-use hardware.",
    features: ["Custom widths and heights", "Matching fence designs available", "Quality hinges and latches", "Decorative or contemporary styles"],
    applications: "Garden paths, pool areas, patios, courtyards and side entrances.",
  },
  "Swing Gate Openers": {
    introduction:
      "Smooth, dependable automation for single and dual swing gates. We help match the operator to the gate weight, opening geometry and expected daily use.",
    features: ["Residential and commercial systems", "Single or dual gate setups", "Safety sensor compatibility", "Battery backup options"],
    applications: "Homes, estates, gated communities and commercial properties.",
  },
  "Slide Gate Operators": {
    introduction:
      "Powerful operators for gates that travel parallel to the property line. Systems are selected for the gate size, site conditions and frequency of operation.",
    features: ["Residential and high-cycle options", "Chain-driven gate movement", "Safety loop and photo-eye support", "Access control integration"],
    applications: "Space-conscious driveways, commercial lots and community entrances.",
  },
  "Barrier Gate Systems": {
    introduction:
      "Fast, controlled vehicle access for parking facilities and managed entrances. Barrier arms can be paired with readers, loops and staffed access points.",
    features: ["Rapid opening cycles", "Multiple arm lengths available", "Vehicle detection integration", "Commercial-duty components"],
    applications: "Parking lots, garages, guard houses and restricted traffic lanes.",
  },
  "Access Control": {
    introduction:
      "Convenient entry systems that put the right level of control at your gate. Build a solution around codes, remotes, credentials or telephone-based visitor entry.",
    features: ["Keypads and card readers", "Remote controls and receivers", "Telephone entry systems", "Residential and commercial solutions"],
    applications: "Private homes, multifamily communities, offices and managed facilities.",
  },
  "Aluminum Fences": {
    introduction:
      "Durable aluminum fencing designed to define and protect your property while coordinating with its architecture. Picket profiles, spacing and decorative details are customizable.",
    features: ["Corrosion-resistant aluminum", "Custom heights and layouts", "Pool and perimeter options", "Matching gates available"],
    applications: "Pools, gardens, yards, estates and property perimeters.",
  },
  "Balcony Railings": {
    introduction:
      "Custom decorative railings that add safety and architectural character to balconies, porches and elevated outdoor areas.",
    features: ["Made to project dimensions", "Ornamental and classic patterns", "Interior or exterior applications", "Durable powder-coated finishes"],
    applications: "Balconies, porches, decks, terraces and stair landings.",
  },
  "Modern Railings": {
    introduction:
      "Clean-lined metal railings for contemporary architecture. Proportions, spacing and mounting details are carefully resolved for a precise finished installation.",
    features: ["Minimal horizontal or vertical profiles", "Custom architectural detailing", "Interior and exterior systems", "Coordinated handrails available"],
    applications: "Modern homes, decks, balconies, stairs and commercial spaces.",
  },
  "Garden Fencing": {
    introduction:
      "Decorative enclosures that protect landscaped areas while remaining light and inviting. Designs can coordinate with walk gates and other metalwork across the property.",
    features: ["Custom panel dimensions", "Low and full-height options", "Matching pedestrian gates", "Weather-resistant finishes"],
    applications: "Gardens, courtyards, patios, pools and landscape boundaries.",
  },
};

const quotePricing: Record<
  CatalogProduct["title"],
  { low: number; high: number; unit: string }
> = {
  "Automatic Driveway Gates": { low: 6500, high: 18000, unit: "per custom entrance" },
  "Aluminum Estate Gates": { low: 4500, high: 14000, unit: "per custom entrance" },
  "Privacy Gates": { low: 5000, high: 15000, unit: "per custom entrance" },
  "Garden & Walk Gates": { low: 1200, high: 4500, unit: "per gate" },
  "Swing Gate Openers": { low: 1800, high: 5200, unit: "per installed system" },
  "Slide Gate Operators": { low: 2500, high: 6500, unit: "per installed system" },
  "Barrier Gate Systems": { low: 3200, high: 9000, unit: "per installed system" },
  "Access Control": { low: 450, high: 3800, unit: "per system" },
  "Aluminum Fences": { low: 95, high: 225, unit: "per linear foot" },
  "Balcony Railings": { low: 180, high: 450, unit: "per linear foot" },
  "Modern Railings": { low: 160, high: 400, unit: "per linear foot" },
  "Garden Fencing": { low: 80, high: 190, unit: "per linear foot" },
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Icon({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Catalog({
  activeCategory,
  onChangeCategory,
  onClose,
  onSelectProduct,
  onRequestQuote,
}: {
  activeCategory: CatalogCategory;
  onChangeCategory: (category: CatalogCategory) => void;
  onClose: () => void;
  onSelectProduct: (product: CatalogProduct) => void;
  onRequestQuote: () => void;
}) {
  const activeCatalog = catalog[activeCategory];

  return (
    <div
      className="catalog-panel fixed inset-0 z-50 overflow-y-auto bg-[#f5f3ee] text-[#17221c]"
      role="dialog"
      aria-modal="true"
      aria-label="Product catalog"
    >
      <header className="sticky top-0 z-20 border-b border-[#ced0ca] bg-[#f5f3ee]/95 backdrop-blur-md">
        <div className="page-shell flex min-h-[82px] items-center justify-between gap-5">
          <button className="flex items-center gap-3 text-left" type="button" onClick={onClose}>
            <span className="brand-mark brand-mark-dark">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="font-display text-lg tracking-[0.1em]">GATES N FENCES</span>
          </button>
          <button className="catalog-close" type="button" onClick={onClose} aria-label="Close catalog">
            <Icon className="h-5 w-5">
              <path d="M5 5l14 14M19 5 5 19" />
            </Icon>
          </button>
        </div>
      </header>

      <main className="page-shell pb-20 pt-12 md:pt-16">
        <div className="flex flex-col gap-8 border-b border-[#ced0ca] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-[#8a5e18]">Product catalog</p>
            <h2 className="section-title mt-4 max-w-3xl">{activeCatalog.heading}</h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#526057]">
            {activeCatalog.description}
          </p>
        </div>

        <div className="my-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Catalog categories">
          {(Object.keys(catalog) as CatalogCategory[]).map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`catalog-tab ${activeCategory === category ? "catalog-tab-active" : ""}`}
              onClick={() => onChangeCategory(category)}
            >
              {catalog[category].label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activeCatalog.items.map((item, index) => (
            <article key={item.title} className="catalog-item group bg-white">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#d9ddd9]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 bg-[#17221c] px-3 py-2 text-[9px] font-bold tracking-[0.18em] text-white">
                  0{index + 1}
                </span>
              </div>
              <div className="p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a5e18]">
                  {item.type}
                </p>
                <h3 className="mt-3 min-h-[3.5rem] font-display text-2xl leading-tight">
                  {item.title}
                </h3>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]"
                  onClick={() => onSelectProduct(item)}
                >
                  View products <ArrowIcon />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 bg-[#17221c] p-7 text-white md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="eyebrow text-[#efc878]">Need a custom design?</p>
            <p className="mt-3 font-display text-3xl">We can build it to your exact specifications.</p>
          </div>
          <button
            type="button"
            className="button button-gold shrink-0"
            onClick={onRequestQuote}
          >
            Request a quote <ArrowIcon />
          </button>
        </div>
      </main>
    </div>
  );
}

function ProductPage({
  product,
  category,
  onBack,
  onClose,
  onRequestQuote,
}: {
  product: CatalogProduct;
  category: CatalogCategory;
  onBack: () => void;
  onClose: () => void;
  onRequestQuote: (product: CatalogProduct) => void;
}) {
  const details = productDetails[product.title];

  return (
    <div className="product-page fixed inset-0 z-[60] overflow-y-auto bg-[#f5f3ee] text-[#17221c]">
      <header className="sticky top-0 z-20 border-b border-[#ced0ca] bg-[#f5f3ee]/95 backdrop-blur-md">
        <div className="page-shell flex min-h-[82px] items-center justify-between gap-5">
          <button className="flex items-center gap-3 text-left" type="button" onClick={onClose}>
            <span className="brand-mark brand-mark-dark">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="font-display text-lg tracking-[0.1em]">GATES N FENCES</span>
          </button>
          <button className="catalog-close" type="button" onClick={onClose} aria-label="Return home">
            <Icon className="h-5 w-5">
              <path d="M5 5l14 14M19 5 5 19" />
            </Icon>
          </button>
        </div>
      </header>

      <main>
        <section className="page-shell py-8 md:py-12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#526057] transition hover:text-[#8a5e18]"
          >
            <Icon className="h-4 w-4">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </Icon>
            Back to {catalog[category].label}
          </button>

          <div className="mt-8 grid overflow-hidden bg-[#17221c] text-white lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative min-h-[380px] lg:min-h-[620px]">
              <img
                src={product.image}
                alt={product.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b120e]/55 via-transparent to-transparent" />
            </div>
            <div className="flex items-center px-7 py-12 sm:px-12 lg:px-[clamp(3rem,5vw,6rem)]">
              <div>
                <p className="eyebrow text-[#efc878]">{product.type}</p>
                <h1 className="mt-5 font-display text-[clamp(3rem,5vw,5.5rem)] leading-[0.92] tracking-[-0.035em]">
                  {product.title}
                </h1>
                <p className="mt-7 max-w-xl text-base leading-7 text-white/68">
                  {details.introduction}
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <button className="button button-gold" type="button" onClick={() => onRequestQuote(product)}>
                    Request a quote <ArrowIcon />
                  </button>
                  <a className="button button-ghost" href="tel:+13056960419">
                    Call 305 696 0419
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="page-shell grid gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="eyebrow text-[#8a5e18]">Made for your property</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,4vw,4.5rem)] leading-[0.96] tracking-[-0.035em]">
              Designed around the way you live.
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#526057]">
              Every project is measured, designed and specified individually by our Miami team. We will help you choose the right dimensions, materials, finish and hardware.
            </p>
          </div>
          <div>
            <p className="eyebrow text-[#8a5e18]">Product details</p>
            <div className="mt-5 grid sm:grid-cols-2">
              {details.features.map((feature, index) => (
                <div key={feature} className="border-t border-[#c9c8c1] py-5 sm:pr-8">
                  <span className="font-display text-sm text-[#8a5e18]">0{index + 1}</span>
                  <p className="mt-2 font-display text-xl">{feature}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 border-l-2 border-[#e9bd69] pl-6">
              <p className="eyebrow text-[#8a5e18]">Ideal for</p>
              <p className="mt-3 text-sm leading-7 text-[#526057]">{details.applications}</p>
            </div>
          </div>
        </section>

        <section className="bg-[#e9bd69]">
          <div className="page-shell flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
            <div>
              <p className="eyebrow text-[#67420b]">Built to your specifications</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Ready to plan your project?</h2>
            </div>
            <button className="button button-dark shrink-0" type="button" onClick={() => onRequestQuote(product)}>
              Build my estimate <ArrowIcon />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

function QuotePage({
  initialProduct,
  onClose,
}: {
  initialProduct: CatalogProduct | null;
  onClose: () => void;
}) {
  const initialCategory =
    (Object.keys(catalog) as CatalogCategory[]).find((category) =>
      catalog[category].items.some((item) => item.title === initialProduct?.title),
    ) ?? "gates";
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct>(
    initialProduct ?? catalog[initialCategory].items[0],
  );
  const price = quotePricing[selectedProduct.title];

  const changeCategory = (category: CatalogCategory) => {
    setActiveCategory(category);
    setSelectedProduct(catalog[category].items[0]);
  };

  const [quotes, setQuotes] = useState<SavedQuote[]>(loadQuotes);
  const [sentQuote, setSentQuote] = useState<SavedQuote | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // Al confirmar, lleva la vista y el lector de pantalla al mensaje
  useEffect(() => {
    if (!sentQuote) return;
    confirmationRef.current?.focus({ preventScroll: true });
    confirmationRef.current?.scrollIntoView({ block: "center" });
  }, [sentQuote]);

  // Guarda la solicitud en este navegador. No envía nada a la empresa real.
  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (field: string) => String(data.get(field) ?? "").trim();
    const quote: SavedQuote = {
      id: String(Date.now()),
      date: new Date().toLocaleDateString("en-US", { dateStyle: "medium" }),
      product: selectedProduct.title,
      range: `${formatPrice(price.low)}–${formatPrice(price.high)} ${price.unit}`,
      name: text("name"),
      email: text("email"),
      phone: text("phone"),
      zip: text("zip"),
      dimensions: text("dimensions"),
      contactPreference: text("contactPreference"),
      details: text("details"),
    };
    const next = [quote, ...quotes];
    if (!saveQuotes(next)) {
      setSaveFailed(true);
      return;
    }
    setSaveFailed(false);
    setQuotes(next);
    setSentQuote(quote);
  };

  const deleteQuote = (id: string) => {
    const next = quotes.filter((quote) => quote.id !== id);
    if (saveQuotes(next)) setQuotes(next);
  };

  return (
    <div className="quote-page fixed inset-0 z-[70] overflow-y-auto bg-[#f5f3ee] text-[#17221c]">
      <header className="sticky top-0 z-20 border-b border-[#ced0ca] bg-[#f5f3ee]/95 backdrop-blur-md">
        <div className="page-shell flex min-h-[82px] items-center justify-between gap-5">
          <button className="flex items-center gap-3 text-left" type="button" onClick={onClose}>
            <span className="brand-mark brand-mark-dark">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="font-display text-lg tracking-[0.1em]">GATES N FENCES</span>
          </button>
          <button className="catalog-close" type="button" onClick={onClose} aria-label="Close quote page">
            <Icon className="h-5 w-5">
              <path d="M5 5l14 14M19 5 5 19" />
            </Icon>
          </button>
        </div>
      </header>

      <main>
        <section className="bg-[#17221c] text-white">
          <div className="page-shell grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#efc878]">Plan your project</p>
              <h1 className="mt-5 max-w-4xl font-display text-[clamp(3.2rem,7vw,7rem)] leading-[0.88] tracking-[-0.045em]">
                Build your estimate.
              </h1>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/65">
              Compare planning ranges for our gates, automation and metalwork. Select a product below to see its typical price and available package savings.
            </p>
          </div>
        </section>

        <section className="page-shell py-12 md:py-20">
          <div className="flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Quote categories">
            {(Object.keys(catalog) as CatalogCategory[]).map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`catalog-tab ${activeCategory === category ? "catalog-tab-active" : ""}`}
                onClick={() => changeCategory(category)}
              >
                {catalog[category].label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div>
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[#8a5e18]">Select a product</p>
                  <h2 className="mt-2 font-display text-3xl">{catalog[activeCategory].label}</h2>
                </div>
                <p className="hidden text-xs text-[#5f6a63] sm:block">Typical project ranges</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {catalog[activeCategory].items.map((item) => {
                  const itemPrice = quotePricing[item.title];
                  const isSelected = selectedProduct.title === item.title;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      className={`quote-option flex min-h-[190px] flex-col justify-between p-6 text-left ${isSelected ? "quote-option-selected" : ""}`}
                      onClick={() => setSelectedProduct(item)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a5e18]">
                          {item.type}
                        </p>
                        <span className="quote-radio" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl leading-tight">{item.title}</h3>
                        <p className="mt-3 text-sm font-semibold">
                          {formatPrice(itemPrice.low)}–{formatPrice(itemPrice.high)}
                        </p>
                        <p className="mt-1 text-[11px] text-[#5f6a63]">{itemPrice.unit}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="sticky top-[106px] bg-[#17221c] p-7 text-white md:p-9">
              <p className="eyebrow text-[#efc878]">Your selection</p>
              <h2 className="mt-4 font-display text-3xl leading-tight">{selectedProduct.title}</h2>
              <div className="my-7 border-y border-white/15 py-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">
                  Estimated range
                </p>
                <p className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-none text-[#efc878]">
                  {formatPrice(price.low)}
                  <span className="mx-2 text-xl text-white/45">–</span>
                  {formatPrice(price.high)}
                </p>
                <p className="mt-3 text-xs text-white/50">{price.unit}</p>
              </div>
              <p className="text-xs leading-6 text-white/55">
                Planning estimate only. Final pricing depends on dimensions, design, finish, site conditions, permits and installation.
              </p>
              <a
                className="button button-gold mt-7 w-full"
                href="#final-quote"
              >
                Request final quote <ArrowIcon />
              </a>
              <a className="mt-4 block text-center text-xs font-semibold text-white/65 transition hover:text-[#efc878]" href="tel:+13056960419">
                Or call 305 696 0419
              </a>
            </aside>
          </div>
        </section>

        <section className="bg-[#e9bd69]">
          <div className="page-shell py-14 md:py-20">
            <p className="eyebrow text-[#67420b]">Available package savings</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em]">
              More value for complete projects.
            </h2>
            <div className="mt-10 grid gap-px bg-[#9f762d]/35 md:grid-cols-3">
              {[
                ["5% package savings", "Pair a custom driveway gate with a new automation system."],
                ["7% volume savings", "Available on qualifying fence or railing projects over 100 linear feet."],
                ["Complimentary consultation", "Review materials, style and site needs with our Miami team."],
              ].map(([title, description]) => (
                <div key={title} className="bg-[#e9bd69] p-7 md:p-9">
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#67420b]">{description}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-xs leading-6 text-[#67420b]">
              Discounts are subject to project eligibility and cannot be combined. Contact L.A. Ornamental Corp. to confirm current availability and final pricing.
            </p>
          </div>
        </section>

        <section id="final-quote" className="scroll-mt-20 bg-[#f5f3ee]">
          <div className="page-shell grid gap-12 py-16 md:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="eyebrow text-[#8a5e18]">Final quote request</p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,5vw,5rem)] leading-[0.94] tracking-[-0.035em]">
                Tell us about your project.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#526057]">
                Share your contact information and any measurements you have. Your selected product and planning range will be included automatically.
              </p>
              <div className="mt-8 border-l-2 border-[#e9bd69] pl-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a5e18]">
                  Selected product
                </p>
                <p className="mt-2 font-display text-2xl">{selectedProduct.title}</p>
                <p className="mt-2 text-sm text-[#526057]">
                  {formatPrice(price.low)}–{formatPrice(price.high)} {price.unit}
                </p>
              </div>
              <p className="mt-8 text-xs leading-6 text-[#5f6a63]">
                Prefer to speak with us? Call{" "}
                <a className="font-bold text-[#17221c] underline underline-offset-4" href="tel:+13056960419">
                  305 696 0419
                </a>
                .
              </p>
            </div>

            <div>
              {sentQuote ? (
                <div
                  ref={confirmationRef}
                  tabIndex={-1}
                  role="status"
                  className="bg-white p-6 shadow-[0_18px_50px_rgba(23,34,28,0.08)] outline-none sm:p-9"
                >
                  <p className="eyebrow text-[#8a5e18]">Request saved</p>
                  <h3 className="mt-3 font-display text-4xl">Thank you, {sentQuote.name}.</h3>
                  <dl className="quote-summary mt-6">
                    <dt>Product</dt>
                    <dd>{sentQuote.product}</dd>
                    <dt>Planning range</dt>
                    <dd>{sentQuote.range}</dd>
                    <dt>Contact by</dt>
                    <dd>
                      {sentQuote.contactPreference} ({sentQuote.contactPreference === "Email" ? sentQuote.email : sentQuote.phone})
                    </dd>
                  </dl>
                  <button className="button button-dark mt-7" type="button" onClick={() => setSentQuote(null)}>
                    Make another request
                  </button>
                </div>
              ) : (
            <form className="quote-form bg-white p-6 shadow-[0_18px_50px_rgba(23,34,28,0.08)] sm:p-9" onSubmit={handleQuoteSubmit}>
              <div className="grid gap-6 sm:grid-cols-2">
                <label>
                  <span>Full name *</span>
                  <input className="quote-field" type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email address *</span>
                  <input className="quote-field" type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  <span>Phone number *</span>
                  <input className="quote-field" type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label>
                  <span>Project ZIP code *</span>
                  <input className="quote-field" type="text" name="zip" autoComplete="postal-code" inputMode="numeric" required />
                </label>
                <label className="sm:col-span-2">
                  <span>Approximate dimensions</span>
                  <input className="quote-field" type="text" name="dimensions" placeholder="Example: 14 ft wide × 6 ft high" />
                </label>
                <label className="sm:col-span-2">
                  <span>How should we contact you?</span>
                  <select className="quote-field" name="contactPreference" defaultValue="Phone">
                    <option>Phone</option>
                    <option>Email</option>
                    <option>Text message</option>
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span>Project details</span>
                  <textarea
                    className="quote-field min-h-36 resize-y"
                    name="details"
                    placeholder="Tell us about the style, finish, automation needs, site conditions or timeline."
                  />
                </label>
              </div>
              {saveFailed && (
                <p role="alert" className="mt-6 border-l-4 border-[#b3261e] bg-[#fbeceb] p-4 text-sm leading-6">
                  We could not save your request. Turn off private browsing and press “Send quote request” again.
                </p>
              )}
              <div className="mt-7 flex flex-col gap-5 border-t border-[#deddd7] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-[11px] leading-5 text-[#5f6a63]">
                  This is a student project. Your request is saved only in this browser and is not sent to the company.
                </p>
                <button className="button button-dark shrink-0" type="submit">
                  Send quote request <ArrowIcon />
                </button>
              </div>
            </form>
              )}

              {quotes.length > 0 && (
                <div className="mt-10">
                  <h3 className="font-display text-3xl">Your requests</h3>
                  <ul className="mt-4">
                    {quotes.map((quote) => (
                      <li key={quote.id} className="flex items-center justify-between gap-4 border-t border-[#c9c8c1] py-4">
                        <div>
                          <p className="font-semibold">{quote.product}</p>
                          <p className="mt-1 text-sm text-[#526057]">
                            {quote.date} · {quote.range}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="catalog-tab"
                          aria-label={`Delete request: ${quote.product}, ${quote.date}`}
                          onClick={() => deleteQuote(quote.id)}
                        >
                          Delete
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState<CatalogCategory | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<CatalogProduct | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<CatalogProduct | null>(null);
  const [easyReading, setEasyReading] = useState(loadEasyReading);

  // La clase "easy-read" agranda la letra y sube el contraste (index.css)
  useEffect(() => {
    document.documentElement.classList.toggle("easy-read", easyReading);
    saveEasyReading(easyReading);
  }, [easyReading]);

  useEffect(() => {
    if (!catalogCategory && !selectedProduct && !quoteOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (quoteOpen) {
        setQuoteOpen(false);
      } else if (selectedProduct) {
        setSelectedProduct(null);
      } else {
        setCatalogCategory(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [catalogCategory, selectedProduct, quoteOpen]);

  const openCatalog = (category: CatalogCategory) => {
    setMenuOpen(false);
    setCatalogCategory(category);
  };

  const openQuote = (product: CatalogProduct | null = null) => {
    setMenuOpen(false);
    setQuoteProduct(product);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f3ee] text-[#17221c]">
      <div className="project-bar">
        <p>Student redesign. Not the official site. Example prices.</p>
        <button type="button" aria-pressed={easyReading} onClick={() => setEasyReading((on) => !on)}>
          Easy reading: {easyReading ? "on" : "off"}
        </button>
      </div>
      {catalogCategory && (
        <Catalog
          activeCategory={catalogCategory}
          onChangeCategory={setCatalogCategory}
          onClose={() => setCatalogCategory(null)}
          onSelectProduct={setSelectedProduct}
          onRequestQuote={() => openQuote()}
        />
      )}
      {catalogCategory && selectedProduct && (
        <ProductPage
          product={selectedProduct}
          category={catalogCategory}
          onBack={() => setSelectedProduct(null)}
          onClose={() => {
            setSelectedProduct(null);
            setCatalogCategory(null);
          }}
          onRequestQuote={openQuote}
        />
      )}
      {quoteOpen && (
        <QuotePage
          initialProduct={quoteProduct}
          onClose={() => setQuoteOpen(false)}
        />
      )}
      <header className="absolute inset-x-0 top-0 z-30 text-white">
        <div className="border-b border-white/20 bg-[#142019]/35 backdrop-blur-sm">
          <div className="page-shell flex h-10 items-center justify-between text-[11px] font-semibold uppercase tracking-[0.13em]">
            <p>Custom-made in Miami, Florida</p>
            <div className="hidden items-center gap-6 sm:flex">
              <a className="transition hover:text-[#e5bc6c]" href="tel:+13056960419">
                305 696 0419
              </a>
              <span className="h-3 w-px bg-white/35" />
              <a
                className="transition hover:text-[#e5bc6c]"
                href="mailto:LAOrnamental@aol.com"
              >
                Email us
              </a>
            </div>
          </div>
        </div>

        <nav className="page-shell flex h-[86px] items-center justify-between">
          <a href="#top" className="flex items-center gap-3" aria-label="Gates N Fences home">
            <span className="brand-mark">
              <span />
              <span />
              <span />
              <span />
            </span>
            <span className="leading-none">
              <strong className="block font-display text-[19px] tracking-[0.11em]">
                GATES N FENCES
              </strong>
              <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.32em] text-white/70">
                L.A. Ornamental Corp.
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.12em] lg:flex">
            <a href="#driveway-gates">Gates</a>
            <a href="#automation">Openers</a>
            <a href="#fences">Fences & Railings</a>
            <a href="#about">Our Craft</a>
            <a href="#contact">Contact</a>
          </div>

          <button className="button button-light max-lg:hidden!" type="button" onClick={() => openQuote()}>
            Request a quote
          </button>

          <button
            className="grid h-10 w-10 place-items-center border border-white/35 lg:hidden"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative h-4 w-5">
              <i className={`menu-line top-0 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <i className={`menu-line top-[7px] ${menuOpen ? "opacity-0" : ""}`} />
              <i
                className={`menu-line top-[14px] ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </nav>

        {menuOpen && (
          <div className="mx-4 border border-white/15 bg-[#142019] px-6 py-6 shadow-2xl lg:hidden">
            <div className="flex flex-col gap-5 text-sm font-semibold uppercase tracking-[0.12em]">
              <a href="#driveway-gates" onClick={() => setMenuOpen(false)}>Gates</a>
              <a href="#automation" onClick={() => setMenuOpen(false)}>Openers</a>
              <a href="#fences" onClick={() => setMenuOpen(false)}>Fences & Railings</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>Our Craft</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              <button className="button button-gold" type="button" onClick={() => openQuote()}>
                Request a quote
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="hero relative flex min-h-[760px] items-end overflow-hidden text-white md:min-h-[820px]">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={heroImage}
            alt="Contemporary home with a custom dark metal entrance gate"
          />
          <div className="hero-shade absolute inset-0" />
          <div className="page-shell relative z-10 grid w-full gap-8 pb-16 pt-44 md:pb-20 lg:grid-cols-[1fr_360px] lg:items-end">
            <div className="max-w-4xl">
              <p className="eyebrow mb-6 text-[#efc878]">Built for a grand entrance</p>
              <h1 className="font-display text-[clamp(3.3rem,7.2vw,7.4rem)] leading-[0.86] tracking-[-0.045em]">
                Gates made to
                <br />
                <span className="italic text-[#efc878]">stand apart.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/80 md:text-lg">
                Custom aluminum and wrought steel gates, fencing and automation—
                designed, fabricated and finished under one roof.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a className="button button-gold" href="#collections">
                  Explore our work <ArrowIcon />
                </a>
                <button className="button button-ghost" type="button" onClick={() => openQuote()}>
                  Start your project
                </button>
              </div>
            </div>

            <div className="hidden border-l border-white/30 pl-8 lg:block">
              <p className="font-display text-5xl text-[#efc878]">35+</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em]">
                Years of craftsmanship
              </p>
              <p className="mt-3 text-sm leading-6 text-white/65">
                Decorative metalwork made by skilled craftspeople for homes and
                properties across South Florida.
              </p>
            </div>
          </div>
          <a
            href="#collections"
            aria-label="Scroll to collections"
            className="absolute bottom-0 right-0 z-10 hidden h-20 w-20 place-items-center bg-[#f5f3ee] text-[#17221c] md:grid"
          >
            <Icon className="h-5 w-5">
              <path d="M12 4v16M6 14l6 6 6-6" />
            </Icon>
          </a>
        </section>

        <section id="collections" className="page-shell py-20 md:py-28">
          <div className="mb-11 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-[#8a5e18]">Made for your property</p>
              <h2 className="section-title mt-4">One source. Every detail.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#526057]">
              From the first sketch to the final operator, we bring every part of
              your entrance together with a consistent eye for quality.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {collections.map((collection, index) => (
              <button
                type="button"
                id={index === 1 ? "automation" : index === 2 ? "fences" : "driveway-gates"}
                className="collection-card group relative min-h-[470px] overflow-hidden bg-[#17221c] text-white"
                onClick={() => openCatalog(collection.category)}
                key={collection.title}
              >
                <img
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  src={collection.image}
                  alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <span className="absolute left-6 top-6 border border-white/40 px-3 py-2 text-[10px] font-semibold tracking-[0.2em]">
                  0{index + 1}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-display text-3xl">{collection.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-white/70">
                    {collection.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-[#efc878]">
                    View collection <ArrowIcon />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section id="about" className="bg-[#16221b] text-white">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[520px] overflow-hidden lg:min-h-[720px]">
              <img
                className="absolute inset-0 h-full w-full object-cover"
                src="https://images.unsplash.com/photo-1781155922144-21323fb774a0?auto=format&fit=crop&w=1400&q=84"
                alt="Detailed geometric metal gate"
              />
              <div className="absolute inset-0 bg-[#111b16]/20" />
              <div className="absolute bottom-8 left-8 max-w-[250px] bg-[#e9bd69] p-6 text-[#17221c] md:bottom-12 md:left-12">
                <Icon className="h-8 w-8">
                  <path d="M4 20h16M6 20V8l6-4 6 4v12M9 20v-7h6v7" />
                </Icon>
                <p className="mt-5 font-display text-2xl leading-tight">
                  Designed and built at our Miami workshop.
                </p>
              </div>
            </div>

            <div className="flex items-center px-6 py-20 sm:px-12 lg:px-[clamp(4rem,8vw,9rem)]">
              <div className="max-w-xl">
                <p className="eyebrow text-[#efc878]">The L.A. Ornamental difference</p>
                <h2 className="section-title mt-5 text-white">
                  Metalwork with
                  <br />
                  an architect&apos;s eye.
                </h2>
                <p className="mt-7 text-base leading-7 text-white/65">
                  A gate is more than security—it&apos;s the first architectural
                  statement your property makes. We pair durable materials with
                  refined proportions, thoughtful details and finishes selected
                  for the South Florida climate.
                </p>
                <div className="mt-10 grid gap-7 sm:grid-cols-2">
                  {[
                    ["Custom fabrication", "Made to your dimensions, style and site."],
                    ["Premium finishes", "Powder-coated for beauty and durability."],
                    ["Complete systems", "Gate, operator and access control in one place."],
                    ["Expert guidance", "The right materials and hardware for your project."],
                  ].map(([title, text]) => (
                    <div key={title} className="border-t border-white/20 pt-5">
                      <h3 className="text-sm font-bold uppercase tracking-[0.1em]">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/55">{text}</p>
                    </div>
                  ))}
                </div>
                <button className="button button-gold mt-10" type="button" onClick={() => openQuote()}>
                  Discuss your project <ArrowIcon />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="page-shell py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow text-[#8a5e18]">Why aluminum</p>
              <h2 className="section-title mt-4">Strength without the upkeep.</h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#526057]">
                Aluminum gives you the presence and detail of ornamental metalwork
                without rust, excessive weight or constant maintenance.
              </p>
            </div>
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {[
                ["01", "Corrosion resistant", "Built to withstand humidity, rain and coastal conditions."],
                ["02", "Operator friendly", "Lighter gates reduce strain on hinges, rollers and automation."],
                ["03", "Design flexibility", "Modern, traditional, privacy and fully custom patterns."],
                ["04", "Low maintenance", "A durable powder-coated finish keeps its color for years."],
              ].map(([number, title, text]) => (
                <div key={title} className="flex gap-5 border-t border-[#c9c8c1] pt-5">
                  <span className="font-display text-lg text-[#a87525]">{number}</span>
                  <div>
                    <h3 className="font-display text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#5f6a63]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#e9bd69]">
          <div className="page-shell grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow text-[#67420b]">Your entrance starts here</p>
              <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em]">
                Let&apos;s build something remarkable.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a className="button button-dark" href="tel:+13056960419">
                Call 305 696 0419
              </a>
              <button
                type="button"
                className="button border border-[#17221c] text-[#17221c] hover:bg-[#17221c] hover:text-white"
                onClick={() => openQuote()}
              >
                View prices & quote <ArrowIcon />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#101813] text-white">
        <div className="page-shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <a href="#top" className="font-display text-xl tracking-[0.1em]">
              GATES N FENCES
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/55">
              Custom driveway gates, fences, railings, gate operators and access
              control systems by L.A. Ornamental Corp.
            </p>
          </div>
          <div>
            <p className="footer-heading">Visit our workshop</p>
            <address className="mt-4 text-sm not-italic leading-7 text-white/55">
              3708 N.W. 82nd Street
              <br />
              Miami, Florida 33147
            </address>
          </div>
          <div>
            <p className="footer-heading">Get in touch</p>
            <div className="mt-4 flex flex-col items-start gap-2 text-sm text-white/55">
              <a href="tel:+13056960419">305 696 0419</a>
              <a href="mailto:LAOrnamental@aol.com">LAOrnamental@aol.com</a>
            </div>
          </div>
        </div>
        <div className="page-shell flex flex-col gap-3 border-t border-white/10 py-6 text-[10px] uppercase tracking-[0.15em] text-white/35 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} L.A. Ornamental Corp.</p>
          <p>Custom metalwork · Miami, Florida</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
