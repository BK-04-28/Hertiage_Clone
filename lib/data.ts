export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  href?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "curd",
    image: "/images/homeslider/curd.webp",
    alt: "Heritage Greek Yogurt & Curd",
    href: "/products?category=greek-yogurt",
  },
  {
    id: "nourish",
    image: "/images/homeslider/nourish.webp",
    alt: "Heritage Nourish+ Range",
    href: "/products?category=nourish",
  },
  {
    id: "banner-12",
    image: "/images/homeslider/main-banner-12.jpg",
    alt: "Heritage Pure Dairy Goodness",
    href: "/products?category=milk",
  },
  {
    id: "banner-13",
    image: "/images/homeslider/main-banner-13.jpg",
    alt: "Heritage Fresh Milk Everyday",
    href: "/products",
  },
];

export interface GheeFeature {
  icon: string;
  line1: string;
  line2: string;
}

export const GHEE_FEATURES: GheeFeature[] = [
  { icon: "/images/ghee-icon-1.png", line1: "Great", line2: "for taste" },
  { icon: "/images/ghee-icon-2.png", line1: "Rich in", line2: "Vitamins A & E" },
  { icon: "/images/ghee-icon-3.png", line1: "Promotes", line2: "Better Digestion" },
  { icon: "/images/ghee-icon-4.png", line1: "Improves", line2: "Immunity" },
];

export interface MilkSlide {
  id: string;
  name: string;
  uppercase?: boolean;
  titleColor: string;
  bgImage: string;
  productImage: string;
  description: string;
  leftSpecs: { icon: string; label: string }[];
  rightSpecs: { icon: string; label: string }[];
  href: string;
}

export const MILK_SLIDES: MilkSlide[] = [
  {
    id: "toned-milk",
    name: "Toned Milk",
    titleColor: "#007dc3",
    bgImage: "/images/bg/milk-bg.jpg",
    productImage: "/images/milk-1.png",
    description:
      "Fresh & pure milk is procured from our farmers and processed, pasteurized, homogenized and packed at state-of-the-art processing plants with utmost care to ensure goodness.",
    leftSpecs: [
      { icon: "/images/mlk-icon-1.png", label: "3.0%" },
      { icon: "/images/snf-blue.png", label: "8.5%" },
    ],
    rightSpecs: [
      { icon: "/images/mlk-icon-5.png", label: "Vitamin A & D" },
      { icon: "/images/storage-icon.png", label: "48hrs at 4° C" },
    ],
    href: "/products?category=milk",
  },
  {
    id: "super-gold-milk",
    name: "Super Gold Milk",
    uppercase: true,
    titleColor: "#f1ae2d",
    bgImage: "/images/bg/milk-bg2.jpg",
    productImage: "/images/home-super-gold-img.png",
    description:
      "Our Super Gold milk presents a luxurious blend, featuring 3.8% fat. Sourced from the finest, fresh, and pure milk provided by our dedicated farmers...",
    leftSpecs: [{ icon: "/images/fat-gold.png", label: "3.8%" }],
    rightSpecs: [{ icon: "/images/deg-gold.png", label: "500 ml" }],
    href: "/products?category=milk",
  },
  {
    id: "gold-milk",
    name: "Gold Milk",
    uppercase: true,
    titleColor: "#f1ae2d",
    bgImage: "/images/bg/milk-bg2.jpg",
    productImage: "/images/home-gold-milk.png",
    description:
      "Boasting a substantial 5.5% fat content, our Gold milk is a symbol of richness. We source fresh and pure milk from our dedicated farmers...",
    leftSpecs: [{ icon: "/images/gree.png", label: "5.5%" }],
    rightSpecs: [{ icon: "/images/gree1.png", label: "500 ml" }],
    href: "/products?category=milk",
  },
  {
    id: "full-cream-milk",
    name: "Full cream milk",
    uppercase: true,
    titleColor: "#dd4b2e",
    bgImage: "/images/bg/milk-bg1.jpg",
    productImage: "/images/milk-2.png",
    description:
      "Full Cream Milk is rich in fat, so it is suitable for those with a low BMI. What’s more, it is at its purest and best because it is processed at our state-of-the-art processing plants.",
    leftSpecs: [
      { icon: "/images/fat-ora.png", label: "6.0%" },
      { icon: "/images/snf-do.png", label: "9.0%" },
    ],
    rightSpecs: [{ icon: "/images/storage-icon-do.png", label: "48hrs at 4° C" }],
    href: "/products?category=milk",
  },
  {
    id: "cow-milk",
    name: "Cow Milk",
    uppercase: true,
    titleColor: "#f1ae2d",
    bgImage: "/images/bg/milk-bg2.jpg",
    productImage: "/images/milk-3.png",
    description:
      "Golden Cow Milk is the culmination of a series of steps such as procurement, processing, pasteurization, homogenization and packaging at state-of-the-art processing plants with utmost care to ensure goodness.",
    leftSpecs: [
      { icon: "/images/fat-gold.png", label: "3.5%" },
      { icon: "/images/snf-gold.png", label: "8.5%" },
    ],
    rightSpecs: [{ icon: "/images/deg-gold.png", label: "48hrs at 4° C" }],
    href: "/products?category=milk",
  },
];

export interface GoodnessCard {
  id: string;
  title: string;
  hasSup?: boolean;
  image: string;
  href: string;
  variant: "purple" | "cream" | "blue" | "green" | "pink" | "yellow";
}

export const GOODNESS_CARDS: GoodnessCard[] = [
  {
    id: "greek-yogurt",
    title: "Greek Yogurt",
    image: "/images/goodness/greekyogurt-img.webp",
    href: "/products?category=greek-yogurt",
    variant: "purple",
  },
  {
    id: "nourish",
    title: "Nourish",
    hasSup: true,
    image: "/images/goodness/nourish-img.webp",
    href: "/products?category=nourish",
    variant: "purple",
  },
  {
    id: "ghee",
    title: "Ghee",
    image: "/images/goodness/ghee-f-img.webp",
    href: "/products?category=ghee",
    variant: "purple",
  },
  {
    id: "laddu",
    title: "Laddu",
    image: "/images/goodness/our-goodness-sweet-n.webp",
    href: "/products?category=sweets",
    variant: "purple",
  },
  {
    id: "curd",
    title: "Curd",
    image: "/images/goodness/our-goodness-2.png",
    href: "/products?category=curd",
    variant: "blue",
  },
  {
    id: "buttermilk",
    title: "A-one Butter Milk",
    image: "/images/goodness/our-goodness-1.png",
    href: "/products?category=beverages",
    variant: "cream",
  },
  {
    id: "lassi",
    title: "Lassi",
    image: "/images/goodness/Lassi-Listing.png",
    href: "/products?category=lassi",
    variant: "green",
  },
  {
    id: "flavoured-milk",
    title: "LIVO Flavoured Milk",
    image: "/images/goodness/livo-our-goodness-flmilk.png",
    href: "/products?category=flavoured-milk",
    variant: "green",
  },
  {
    id: "paneer",
    title: "Paneer",
    image: "/images/goodness/Paneer-Final-nw.webp",
    href: "/products?category=paneer",
    variant: "pink",
  },
  {
    id: "butter",
    title: "Butter",
    image: "/images/goodness/our-goodness-butter-n.webp",
    href: "/products?category=butter-cheese",
    variant: "yellow",
  },
];

export interface HappinessStat {
  id: string;
  value: string;
  target: number;
  suffix: string;
  formatIndian?: boolean;
  icon: string;
  lines: string[];
}

export const HAPPINESS_STATS: {
  left: HappinessStat[];
  center: HappinessStat;
  right: HappinessStat[];
} = {
  left: [
    {
      id: "consumers",
      value: "10",
      target: 10,
      suffix: "",
      icon: "/images/happyness-icon-1.png",
      lines: ["Million Consumers Consume", "Heritage Products Daily"],
    },
    {
      id: "parlours",
      value: "850+",
      target: 850,
      suffix: "+",
      icon: "/images/happyness-icon-2.png",
      lines: ["Heritage Parlours Operated", "by Our Franchisees"],
    },
  ],
  center: {
    id: "farmers",
    value: "3,00,000+",
    target: 300000,
    suffix: "+",
    formatIndian: true,
    icon: "/images/happyness-icon-3.png",
    lines: ["Farmers Supply Fresh,", "Pure Milk Twice a Day"],
  },
  right: [
    {
      id: "outlets",
      value: "1,80,000",
      target: 180000,
      suffix: "",
      formatIndian: true,
      icon: "/images/happyness-icon-4.png",
      lines: ["Retail Outlets Sell Heritage", "Products From Their Stores"],
    },
    {
      id: "coolers",
      value: "190",
      target: 190,
      suffix: "",
      icon: "/images/happyness-icon-5.png",
      lines: [
        "Bulk Coolers, Mini Chilling",
        "& Chilling Centres",
        "Procure Milk Daily",
      ],
    },
  ],
};

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  image: string;
  description: string;
  fat?: string;
  snf?: string;
  pack?: string;
  badge?: string;
}

export const PRODUCT_CATEGORIES = [
  { slug: "all", label: "All Products" },
  { slug: "milk", label: "Milk" },
  { slug: "curd", label: "Curd" },
  { slug: "paneer", label: "Paneer" },
  { slug: "ghee", label: "Ghee" },
  { slug: "butter-cheese", label: "Butter & Cheese" },
  { slug: "beverages", label: "Buttermilk & Shakes" },
  { slug: "lassi", label: "Lassi" },
  { slug: "flavoured-milk", label: "LIVO Flavoured Milk" },
  { slug: "greek-yogurt", label: "Greek Yogurt" },
  { slug: "nourish", label: "Nourish+" },
  { slug: "sweets", label: "Sweets & Laddus" },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  // Milk
  { id: "toned-milk", name: "Toned Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/tonemilk.jpg", description: "Fresh, pure, pasteurized & homogenized milk fortified with Vitamins A & D.", fat: "3.0%", snf: "8.5%", pack: "500 ml / 1 L" },
  { id: "double-toned-milk", name: "Double Toned Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/dbtoned-milk.jpg", description: "Light, healthy milk with lower fat ideal for fitness-conscious families.", fat: "1.5%", snf: "9.0%", pack: "500 ml / 1 L" },
  { id: "standardized-milk", name: "Standardized Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/standardized-milk.jpg", description: "Balanced creaminess and everyday nutrition for tea, coffee & cooking.", fat: "4.5%", snf: "8.5%", pack: "500 ml / 1 L" },
  { id: "full-cream-milk", name: "Full Cream Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/fullcream-milk.jpg", description: "Rich, creamy full-fat milk perfect for desserts, curd setting & growing kids.", fat: "6.0%", snf: "9.0%", pack: "500 ml / 1 L", badge: "Rich" },
  { id: "cow-milk", name: "Cow Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/cowmilk.jpg", description: "Pure golden cow milk procured directly from farmer partners twice daily.", fat: "3.5%", snf: "8.5%", pack: "500 ml / 1 L" },
  { id: "gold-milk", name: "Gold Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/gold-milk.png", description: "Premium high-fat milk delivering extra richness and authentic taste.", fat: "5.5%", pack: "500 ml", badge: "Bestseller" },
  { id: "super-gold-milk", name: "Super Gold Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/super-gold-milk.png", description: "Luxurious blend crafted from the finest farm-fresh milk.", fat: "3.8%", pack: "500 ml" },
  { id: "uht-milk", name: "UHT Milk", category: "milk", categoryLabel: "Milk", image: "/images/mega/uhtmilk.jpg", description: "Long-life ultra-heat-treated milk requiring no refrigeration before opening.", pack: "500 ml / 1 L" },
  { id: "smp", name: "Skimmed Milk Powder", category: "milk", categoryLabel: "Milk", image: "/images/mega/smpowder.jpg", description: "Hygienically spray-dried pure milk powder for beverages & sweets.", pack: "500 g / 1 kg" },
  // Curd
  { id: "total-curd", name: "Total Curd", category: "curd", categoryLabel: "Curd", image: "/images/mega/totalcurd.jpg", description: "Thick, creamy, naturally set curd made from fresh pasteurized milk.", pack: "200 g / 400 g / 1 kg" },
  { id: "probiotic-curd", name: "Probiotic Curd", category: "curd", categoryLabel: "Curd", image: "/images/mega/probiotic-curd-img-nw.webp", description: "Enriched with live probiotic cultures supporting gut health & digestion.", pack: "400 g", badge: "Probiotic" },
  { id: "sampurna-curd", name: "Sampurna A2 Curd", category: "curd", categoryLabel: "Curd", image: "/images/mega/sampurna.png", description: "Traditional wholesome curd crafted from A2 buffalo milk.", pack: "400 g" },
  // Paneer
  { id: "total-paneer", name: "Total Fresh Paneer", category: "paneer", categoryLabel: "Paneer", image: "/images/mega/total-paneer-img-nw.webp", description: "Soft, velvety fresh cottage cheese made from pure rich milk.", pack: "200 g / 500 g", badge: "Fresh" },
  { id: "lite-paneer", name: "Lite Paneer", category: "paneer", categoryLabel: "Paneer", image: "/images/mega/paneer.jpg", description: "High-protein, low-fat paneer tailored for active and healthy lifestyles.", pack: "200 g" },
  // Ghee
  { id: "cow-ghee", name: "Cow Ghee", category: "ghee", categoryLabel: "Ghee", image: "/images/mega/cow-ghee-img-nw.webp", description: "Golden aromatic cow ghee rich in Vitamins A & E with traditional danedar texture.", pack: "200 ml / 500 ml / 1 L", badge: "Classic" },
  { id: "buffalo-ghee", name: "Buffalo Ghee", category: "ghee", categoryLabel: "Ghee", image: "/images/mega/buffalo-ghee-img-nw.webp", description: "Pure, granular buffalo ghee prized for rich flavor in Indian cooking.", pack: "200 ml / 500 ml / 1 L" },
  { id: "hi-aroma-ghee", name: "Hi Aroma Ghee", category: "ghee", categoryLabel: "Ghee", image: "/images/mega/special-ghee-nw.webp", description: "Slow-clarified special ghee crafted for an unmistakable homemade aroma.", pack: "500 ml / 1 L", badge: "Signature" },
  // Butter & Cheese
  { id: "table-butter", name: "Premium Butter", category: "butter-cheese", categoryLabel: "Butter & Cheese", image: "/images/mega/butter-premium-h.png", description: "Smooth, salted table butter churned from fresh dairy cream.", pack: "100 g / 500 g" },
  { id: "cooking-butter", name: "Cooking Butter", category: "butter-cheese", categoryLabel: "Butter & Cheese", image: "/images/mega/cooking-butter-h.png", description: "Unsalted creamy butter ideal for baking, curries & gourmet dishes.", pack: "500 g" },
  { id: "cheese-cubes", name: "Processed Cheese Cubes", category: "butter-cheese", categoryLabel: "Butter & Cheese", image: "/images/mega/chees-cube-top.png", description: "Deliciously creamy cheese cubes rich in calcium and protein.", pack: "200 g" },
  { id: "cheese-slices", name: "Processed Cheese Slices", category: "butter-cheese", categoryLabel: "Butter & Cheese", image: "/images/mega/chees-slice-top.png", description: "Individually wrapped smooth slices for sandwiches & burgers.", pack: "100 g / 200 g" },
  { id: "fresh-cream", name: "Fresh Cream", category: "butter-cheese", categoryLabel: "Butter & Cheese", image: "/images/mega/freshcream.jpg", description: "Silky smooth dairy cream for soups, gravies & whipped desserts.", pack: "250 ml / 1 L" },
  // Buttermilk & Shakes
  { id: "spiced-buttermilk", name: "Spiced Buttermilk", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/buttermilk.jpg", description: "Refreshing spiced chaas blended with traditional Indian herbs.", pack: "200 ml" },
  { id: "plain-buttermilk", name: "Plain Buttermilk", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/plain-buttermilk.png", description: "Cooling, natural plain buttermilk for light everyday hydration.", pack: "200 ml" },
  { id: "shake-vanilla", name: "Vanilla Milkshake", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/milkshake-vanilla.jpg", description: "Classic thick vanilla shake made with real farm-fresh milk.", pack: "180 ml" },
  { id: "shake-choco", name: "Chocolate Milkshake", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/milkshake-chocolate.jpg", description: "Rich, indulgent chocolate milkshake loved by kids and adults alike.", pack: "180 ml" },
  { id: "shake-straw", name: "Strawberry Milkshake", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/milkshake-strawberry.jpg", description: "Fruity pink strawberry shake blended with creamy milk goodness.", pack: "180 ml" },
  { id: "cold-coffee", name: "Cold Coffee", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/coldcoffee.jpg", description: "Smooth chilled coffee beverage crafted for instant refreshment.", pack: "180 ml" },
  { id: "cafe-latte", name: "Cafe Latte", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/Cafe-Latte.jpg", description: "Silky espresso-style milk beverage ready to drink on the go.", pack: "180 ml" },
  { id: "cafe-mocha", name: "Cafe Mocha", category: "beverages", categoryLabel: "Buttermilk & Shakes", image: "/images/mega/Cafe_Mocha_1.jpg", description: "Velvety fusion of rich cocoa and aromatic coffee with milk.", pack: "180 ml" },
  // Lassi
  { id: "sweet-lassi", name: "Sweet Lassi", category: "lassi", categoryLabel: "Lassi", image: "/images/mega/sweet-lassi.png", description: "Thick, creamy Punjabi-style sweet yogurt drink.", pack: "200 ml" },
  { id: "mango-lassi", name: "Mango Lassi", category: "lassi", categoryLabel: "Lassi", image: "/images/mega/mango-lassi.png", description: "Deliciously fruity blend of real mango pulp and thick curd.", pack: "200 ml", badge: "Favourite" },
  { id: "strawberry-lassi", name: "Strawberry Lassi", category: "lassi", categoryLabel: "Lassi", image: "/images/mega/straberry.png", description: "Chilled sweet curd drink infused with tangy strawberry goodness.", pack: "200 ml" },
  { id: "sabja-lassi", name: "Sabja Lassi", category: "lassi", categoryLabel: "Lassi", image: "/images/mega/subjalassi.jpg", description: "Cooling lassi enriched with nutritious basil (sabja) seeds.", pack: "200 ml" },
  // LIVO Flavoured Milk
  { id: "livo-badam", name: "LIVO Badam", category: "flavoured-milk", categoryLabel: "LIVO Flavoured Milk", image: "/images/mega/livo-fmilk-badam-nw.jpg", description: "Nutritious almond-flavoured milk crafted for refreshing energy.", pack: "180 ml" },
  { id: "livo-pista", name: "LIVO Pista", category: "flavoured-milk", categoryLabel: "LIVO Flavoured Milk", image: "/images/mega/livo-fmilk-pista-nw.jpg", description: "Delightful pistachio-flavoured toned milk with natural goodness.", pack: "180 ml" },
  { id: "livo-strawberry", name: "LIVO Strawberry", category: "flavoured-milk", categoryLabel: "LIVO Flavoured Milk", image: "/images/mega/livo-fmilk-strawberry-nw.jpg", description: "Fun and tasty strawberry milk for anytime refreshment.", pack: "180 ml" },
  { id: "livo-chocolate", name: "LIVO Chocolate", category: "flavoured-milk", categoryLabel: "LIVO Flavoured Milk", image: "/images/mega/livo-chocolate-img.jpg", description: "Smooth chocolate milk crafted to delight every sip.", pack: "180 ml" },
  // Greek Yogurt
  { id: "greek-classic", name: "Greek Yogurt Classic", category: "greek-yogurt", categoryLabel: "Greek Yogurt", image: "/images/mega/yogurt-classic-img.jpg", description: "Thick, high-protein strained Greek yogurt with pure creamy taste.", pack: "100 g / 400 g", badge: "High Protein" },
  { id: "greek-blueberry", name: "Greek Yogurt Blueberry", category: "greek-yogurt", categoryLabel: "Greek Yogurt", image: "/images/mega/yogurt-blueberry-img.jpg", description: "Creamy Greek yogurt layered with luscious blueberry fruit.", pack: "100 g" },
  { id: "greek-strawberry", name: "Greek Yogurt Strawberry", category: "greek-yogurt", categoryLabel: "Greek Yogurt", image: "/images/mega/yogurt-strawberry-img.jpg", description: "Smooth strained yogurt paired with juicy strawberry flavour.", pack: "100 g" },
  { id: "greek-mango", name: "Greek Yogurt Mango", category: "greek-yogurt", categoryLabel: "Greek Yogurt", image: "/images/mega/yogurt-mango-img.jpg", description: "Tropical Alphonso mango goodness swirled in protein-rich yogurt.", pack: "100 g" },
  // Nourish+
  { id: "nourish-milk", name: "Nourish+ Milk", category: "nourish", categoryLabel: "Nourish+", image: "/images/mega/nourish-milk.png", description: "Fortified next-generation nutrition milk for growing families.", pack: "500 ml", badge: "New" },
  { id: "nourish-curd", name: "Nourish+ Curd", category: "nourish", categoryLabel: "Nourish+", image: "/images/mega/nourish-curd.png", description: "Nutrient-dense creamy curd supporting everyday wellness.", pack: "400 g", badge: "New" },
  { id: "nourish-paneer", name: "Nourish+ Paneer", category: "nourish", categoryLabel: "Nourish+", image: "/images/mega/nourish-paneer.png", description: "Wholesome protein-rich paneer designed for modern diets.", pack: "200 g", badge: "New" },
  // Sweets & Laddus
  { id: "doodh-peda", name: "Doodh Peda", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/doodhpedas.jpg", description: "Soft, melt-in-the-mouth milk sweet slow-cooked with rich khoya.", pack: "250 g" },
  { id: "milk-cake", name: "Milk Cake", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/milkcake.jpg", description: "Traditional caramelized milk sweet with authentic grainy texture.", pack: "250 g" },
  { id: "gulab-jamun", name: "Gulab Jamun", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/gulab-jamun1.png", description: "Soft milk-solid dumplings soaked in fragrant cardamom syrup.", pack: "500 g / 1 kg" },
  { id: "rasagulla", name: "Rasagulla", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/rasagulla1.png", description: "Spongy chhena balls steeped in light, refreshing sugar syrup.", pack: "500 g / 1 kg" },
  { id: "ghee-besan-laddu", name: "Ghee Besan Laddu", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/gbl.jpg", description: "Truly Good festive laddu prepared with pure Heritage ghee & roasted gram flour.", pack: "250 g" },
  { id: "ghee-jowar-laddu", name: "Ghee Jowar Laddu", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/gjl.jpg", description: "Wholesome millet laddu crafted with jowar and pure cow ghee.", pack: "250 g" },
  { id: "ghee-millet-laddu", name: "Ghee Millet Laddu", category: "sweets", categoryLabel: "Sweets & Laddus", image: "/images/mega/gml.jpg", description: "Nutritious multi-millet laddu sweetened delicately with pure ghee.", pack: "250 g" },
];

export const INVESTOR_GROUPS = [
  {
    title: "Charters and Reports",
    links: [
      { label: "Details of business", href: "/corporate/about_us" },
      { label: "Board of Directors", href: "/investors#governance" },
      { label: "Board Committees", href: "/investors#governance" },
      { label: "Policies", href: "/investors#governance" },
      { label: "Annual Return", href: "/investors#reports" },
      { label: "Research Reports", href: "/investors#reports" },
    ],
  },
  {
    title: "Financial Information",
    links: [
      { label: "Quarterly Financial Results", href: "/investors#financials" },
      { label: "Investor Presentation", href: "/investors#financials" },
      { label: "Annual Report", href: "/investors#reports" },
      { label: "Three Years Overview", href: "/investors#financials" },
    ],
  },
  {
    title: "Meetings",
    links: [
      { label: "Notice of Board Meetings", href: "/investors#meetings" },
      { label: "Outcome of Board Meeting", href: "/investors#meetings" },
      { label: "Annual General Meetings", href: "/investors#meetings" },
      { label: "EGM / Postal Ballot", href: "/investors#meetings" },
    ],
  },
  {
    title: "Disclosures & Announcements",
    links: [
      { label: "Sustainability Report", href: "/investors#reports" },
      { label: "Shareholding Pattern", href: "/investors#governance" },
      { label: "Corporate Governance Reports", href: "/investors#governance" },
      { label: "BRSR", href: "/investors#reports" },
    ],
  },
  {
    title: "Dividend",
    links: [
      { label: "Dividend History", href: "/investors#dividend" },
      { label: "Unclaimed Dividend", href: "/investors#dividend" },
      { label: "Shares transfer to IEPFA", href: "/investors#dividend" },
    ],
  },
  {
    title: "Investor Contacts",
    links: [
      { label: "Investor Grievance", href: "/investors#contacts" },
      { label: "RTA & Compliance Officer", href: "/investors#contacts" },
      { label: "Listing Information", href: "/investors#contacts" },
      { label: "Nodal Officer", href: "/investors#contacts" },
    ],
  },
];

export const CORPORATE_NAV = [
  { label: "Vision & Mission", href: "/corporate/about_us#vision" },
  { label: "Corporate Management Team", href: "/corporate/about_us#leadership" },
  { label: "Our Commitments", href: "/corporate/about_us#commitments" },
  { label: "Awards & Recognitions", href: "/corporate/about_us#milestones" },
  { label: "CSR", href: "/corporate/about_us#csr" },
  { label: "GSTN Numbers", href: "/contact_us" },
];

export const DAIRY_SUBNAV = [
  { label: "Dairy Home", href: "/dairy" },
  { label: "Heritage Parlour", href: "/dairy#parlours" },
  { label: "Heritage Distribution Centre", href: "/dairy#distribution" },
  { label: "Locations", href: "/dairy#network" },
  { label: "Manufacturing Unit", href: "/dairy#manufacturing" },
  { label: "Excellence in Quality", href: "/dairy#quality" },
];

export const MEGA_MENU_CATEGORIES = [
  {
    label: "Milk",
    slug: "milk",
    items: [
      { name: "Toned Milk", img: "/images/mega/tonemilk.jpg" },
      { name: "Double Toned Milk", img: "/images/mega/dbtoned-milk.jpg" },
      { name: "Standardized Milk", img: "/images/mega/standardized-milk.jpg" },
      { name: "Full Cream Milk", img: "/images/mega/fullcream-milk.jpg" },
      { name: "Cow Milk", img: "/images/mega/cowmilk.jpg" },
      { name: "Gold Milk", img: "/images/mega/gold-milk.png" },
      { name: "Super Gold Milk", img: "/images/mega/super-gold-milk.png" },
      { name: "UHT Milk", img: "/images/mega/uhtmilk.jpg" },
    ],
  },
  {
    label: "Curd",
    slug: "curd",
    items: [
      { name: "Total Curd", img: "/images/mega/totalcurd.jpg" },
      { name: "Probiotic Curd", img: "/images/mega/probiotic-curd-img-nw.webp" },
      { name: "Sampurna A2 Curd", img: "/images/mega/sampurna.png" },
    ],
  },
  {
    label: "Paneer",
    slug: "paneer",
    items: [
      { name: "Total Fresh Paneer", img: "/images/mega/total-paneer-img-nw.webp" },
      { name: "Lite Paneer", img: "/images/mega/paneer.jpg" },
    ],
  },
  {
    label: "Ghee",
    slug: "ghee",
    items: [
      { name: "Cow Ghee", img: "/images/mega/cow-ghee-img-nw.webp" },
      { name: "Buffalo Ghee", img: "/images/mega/buffalo-ghee-img-nw.webp" },
      { name: "Hi Aroma Ghee", img: "/images/mega/special-ghee-nw.webp" },
    ],
  },
  {
    label: "Butter & Cheese",
    slug: "butter-cheese",
    items: [
      { name: "Premium Butter", img: "/images/mega/butter-premium-h.png" },
      { name: "Cooking Butter", img: "/images/mega/cooking-butter-h.png" },
      { name: "Cheese Cubes", img: "/images/mega/chees-cube-top.png" },
      { name: "Cheese Slices", img: "/images/mega/chees-slice-top.png" },
      { name: "Fresh Cream", img: "/images/mega/freshcream.jpg" },
    ],
  },
  {
    label: "Lassi & Beverages",
    slug: "lassi",
    items: [
      { name: "Sweet Lassi", img: "/images/mega/sweet-lassi.png" },
      { name: "Mango Lassi", img: "/images/mega/mango-lassi.png" },
      { name: "Strawberry Lassi", img: "/images/mega/straberry.png" },
      { name: "Sabja Lassi", img: "/images/mega/subjalassi.jpg" },
      { name: "Spiced Buttermilk", img: "/images/mega/buttermilk.jpg" },
      { name: "Cold Coffee", img: "/images/mega/coldcoffee.jpg" },
    ],
  },
  {
    label: "LIVO Flavoured Milk",
    slug: "flavoured-milk",
    items: [
      { name: "Badam", img: "/images/mega/livo-fmilk-badam-nw.jpg" },
      { name: "Pista", img: "/images/mega/livo-fmilk-pista-nw.jpg" },
      { name: "Strawberry", img: "/images/mega/livo-fmilk-strawberry-nw.jpg" },
      { name: "Chocolate", img: "/images/mega/livo-chocolate-img.jpg" },
    ],
  },
  {
    label: "Greek Yogurt",
    slug: "greek-yogurt",
    items: [
      { name: "Classic", img: "/images/mega/yogurt-classic-img.jpg" },
      { name: "Blueberry", img: "/images/mega/yogurt-blueberry-img.jpg" },
      { name: "Strawberry", img: "/images/mega/yogurt-strawberry-img.jpg" },
      { name: "Mango", img: "/images/mega/yogurt-mango-img.jpg" },
    ],
  },
  {
    label: "Nourish+",
    slug: "nourish",
    items: [
      { name: "Nourish+ Milk", img: "/images/mega/nourish-milk.png" },
      { name: "Nourish+ Curd", img: "/images/mega/nourish-curd.png" },
      { name: "Nourish+ Paneer", img: "/images/mega/nourish-paneer.png" },
    ],
  },
  {
    label: "Sweets & Laddus",
    slug: "sweets",
    items: [
      { name: "Doodh Peda", img: "/images/mega/doodhpedas.jpg" },
      { name: "Milk Cake", img: "/images/mega/milkcake.jpg" },
      { name: "Gulab Jamun", img: "/images/mega/gulab-jamun1.png" },
      { name: "Rasagulla", img: "/images/mega/rasagulla1.png" },
      { name: "Ghee Besan Laddu", img: "/images/mega/gbl.jpg" },
      { name: "Ghee Jowar Laddu", img: "/images/mega/gjl.jpg" },
    ],
  },
];
