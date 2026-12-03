export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: 'LayoutGrid' | 'SlidersHorizontal' | 'Search' | 'Megaphone';
}

export interface StoreProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  variantLabel: string;
  variants: string[];
  image: string;
  note: string;
}

export interface PortfolioProject {
  id: 'atelier' | 'nuve-skin' | 'form-tech';
  index: string;
  title: string;
  industry: string;
  conceptLabel: string;
  tagline: string;
  description: string;
  servicesDelivered: string[];
  heroImage: string;
  secondaryImage: string;
  accentHex: string;
  themeBg: string;
  themeSurface: string;
  themeText: string;
  themeMuted: string;
  themeBorder: string;
  storeNav: string[];
  storeHeadline: string;
  storeSubheadline: string;
  products: StoreProduct[];
}

export interface CreatorPlatformFocus {
  index: string;
  platform: string;
  context: string;
  howWeHelp: string;
}

export interface CreatorOutcome {
  index: string;
  title: string;
  description: string;
}

export const VALUE_PILLARS = [
  {
    index: '01',
    title: 'Purposeful Design',
    description:
      'Clean, structured storefronts tailored to your brand and physical products.',
    detail:
      'Every visual decision — from typographic hierarchy to product framing — is built to earn buyer trust and make your products stand out.',
  },
  {
    index: '02',
    title: 'Better Shopping Flow',
    description:
      'Clear navigation and product pages designed so customers can buy with confidence.',
    detail:
      'Intuitive layouts, scannable product details, and mobile-ready shopping experiences that remove friction between discovery and checkout.',
  },
  {
    index: '03',
    title: 'Search & Reach Ready',
    description:
      'Storefronts structured to help new buyers discover your products online.',
    detail:
      'Thoughtful storefront architecture paired with SEO and digital marketing foundations so your physical products reach beyond your existing feed.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'online-store-design',
    title: 'Online Store Design',
    description:
      'Professional, attractive storefronts designed to present products effectively.',
    deliverables: ['Physical-Product Layouts', 'Brand-Aligned Visuals', 'Mobile-Ready Storefronts'],
    iconName: 'LayoutGrid',
  },
  {
    id: 'store-optimization',
    title: 'Store Optimization',
    description:
      'Improve existing storefront layouts, navigation, product presentation, and customer experience.',
    deliverables: ['Layout & Navigation Cleanup', 'Product Page Structure', 'Checkout Clarity'],
    iconName: 'SlidersHorizontal',
  },
  {
    id: 'seo',
    title: 'SEO',
    description:
      'Improve storefront visibility and help potential customers discover products through search.',
    deliverables: ['Search-Ready Structure', 'Product & Category Metadata', 'Discovery Optimization'],
    iconName: 'Search',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      'Help businesses improve their online reach and attract potential buyers.',
    deliverables: ['Audience Traffic Strategy', 'Storefront Funnel Alignment', 'Buyer Acquisition Support'],
    iconName: 'Megaphone',
  },
];

export const CREATOR_PLATFORMS: CreatorPlatformFocus[] = [
  {
    index: '01',
    platform: 'Stan Store',
    context: 'Creator storefronts & physical product add-ons',
    howWeHelp:
      'Upgrade basic product listings with sharper visual presentation, clear product descriptions, and cohesive storefront branding.',
  },
  {
    index: '02',
    platform: 'Beacons',
    context: 'Link-in-bio hubs & creator merchandise',
    howWeHelp:
      'Turn scattered links into a focused shopping experience that separates digital offers from physical products clearly.',
  },
  {
    index: '03',
    platform: 'Gumroad',
    context: 'Digital-first sellers expanding into physical goods',
    howWeHelp:
      'Improve product pages, storefront navigation, and search visibility so physical items look trustworthy and easy to buy.',
  },
];

export const CREATOR_OUTCOMES: CreatorOutcome[] = [
  {
    index: '01',
    title: 'Present Physical Products Professionally',
    description:
      'Move beyond generic link-page listings with clear imagery, structured product details, and cohesive brand styling.',
  },
  {
    index: '02',
    title: 'Remove Friction From the Buyer Journey',
    description:
      'Give visitors intuitive navigation, transparent pricing and sizing, and a clear path from product page to checkout.',
  },
  {
    index: '03',
    title: 'Attract Buyers Beyond Social Feeds',
    description:
      'Combine stronger storefront structure with SEO and digital marketing so potential customers can find and trust your store.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'atelier',
    index: '01',
    title: 'ATELIER',
    industry: 'Fashion & Lifestyle Products',
    conceptLabel: 'Concept Project',
    tagline: 'Editorial apparel and leather goods storefront for physical-product brands.',
    description:
      'A concept storefront demonstrating how fashion and lifestyle sellers can present coats, knitwear, and leather accessories with clean grids, clear sizing, and a distraction-free shopping bag.',
    servicesDelivered: [
      'Online Store Design',
      'Store Optimization',
      'SEO',
    ],
    heroImage: '/src/assets/images/atelier_fashion_hero_1796164285401.jpg',
    secondaryImage: '/src/assets/images/atelier_fashion_product_1796164287050.jpg',
    accentHex: '#D6C7B2',
    themeBg: '#11100F',
    themeSurface: '#191816',
    themeText: '#F5F2EC',
    themeMuted: '#A8A298',
    themeBorder: 'rgba(245, 242, 236, 0.12)',
    storeNav: ['New Arrivals', 'Outerwear', 'Knitwear', 'Leather Goods'],
    storeHeadline: 'Autumn Silhouette Study',
    storeSubheadline: 'Tailored wool coats, structured leather, and fine merino essentials.',
    products: [
      {
        id: 'atelier-coat',
        name: 'Belted Double-Faced Wool Coat',
        category: 'Outerwear',
        price: 680,
        variantLabel: 'Size',
        variants: ['XS', 'S', 'M', 'L'],
        image: '/src/assets/images/atelier_fashion_hero_1796164285401.jpg',
        note: 'Charcoal Italian virgin wool',
      },
      {
        id: 'atelier-knit',
        name: 'Fine Merino Rollneck & Trouser Set',
        category: 'Knitwear',
        price: 390,
        variantLabel: 'Size',
        variants: ['S', 'M', 'L', 'XL'],
        image: '/src/assets/images/atelier_fashion_product_1796164287050.jpg',
        note: 'Espresso cashmere-merino blend',
      },
      {
        id: 'atelier-tote',
        name: 'Structured Calfskin Gallery Tote',
        category: 'Leather Goods',
        price: 540,
        variantLabel: 'Finish',
        variants: ['Obsidian', 'Espresso'],
        image: '/src/assets/images/atelier_fashion_hero_1796164285401.jpg',
        note: 'Hand-stitched gusset & brass hardware',
      },
    ],
  },
  {
    id: 'nuve-skin',
    index: '02',
    title: 'NUVÉ SKIN',
    industry: 'Beauty & Skincare Products',
    conceptLabel: 'Concept Project',
    tagline: 'Calm, trustworthy skincare storefront built for physical product clarity.',
    description:
      'A concept storefront showing how creators and beauty brands selling serums, oils, and balms can highlight ingredients, size options, and product pairings cleanly across desktop and mobile.',
    servicesDelivered: [
      'Online Store Design',
      'Store Optimization',
      'Digital Marketing',
    ],
    heroImage: '/src/assets/images/nuve_skincare_hero_1796164286738.jpg',
    secondaryImage: '/src/assets/images/nuve_skincare_product_1796164288068.jpg',
    accentHex: '#C9B396',
    themeBg: '#161412',
    themeSurface: '#201D19',
    themeText: '#F6F2EB',
    themeMuted: '#B2A899',
    themeBorder: 'rgba(246, 242, 235, 0.12)',
    storeNav: ['All Formulas', 'Serums', 'Moisturizers', 'Ritual Sets'],
    storeHeadline: 'Barrier-First Botanical Formulations',
    storeSubheadline: 'Cold-pressed botanical actives and ceramide balms for daily skin equilibrium.',
    products: [
      {
        id: 'nuve-serum',
        name: 'Replenishing Botanical Serum',
        category: 'Serums',
        price: 78,
        variantLabel: 'Volume',
        variants: ['30 ml', '50 ml'],
        image: '/src/assets/images/nuve_skincare_hero_1796164286738.jpg',
        note: 'Squalane, sea buckthorn & niacinamide',
      },
      {
        id: 'nuve-oil',
        name: 'Daily Moisture & Facial Oil Duo',
        category: 'Ritual Sets',
        price: 112,
        variantLabel: 'Skin Type',
        variants: ['Balanced', 'Dry / Sensitive'],
        image: '/src/assets/images/nuve_skincare_product_1796164288068.jpg',
        note: 'Two-step hydration & lipid restoration',
      },
      {
        id: 'nuve-balm',
        name: 'Alabaster Ceramide Hydrating Balm',
        category: 'Moisturizers',
        price: 64,
        variantLabel: 'Volume',
        variants: ['50 ml', 'Refill Pod'],
        image: '/src/assets/images/nuve_skincare_hero_1796164286738.jpg',
        note: 'Fragrance-free ceramic vessel',
      },
    ],
  },
  {
    id: 'form-tech',
    index: '03',
    title: 'FORM TECH',
    industry: 'Consumer Electronics & Accessories',
    conceptLabel: 'Concept Project',
    tagline: 'Structured hardware and accessories storefront designed for confident buying.',
    description:
      'A concept storefront demonstrating how electronics and accessory sellers can pair studio product photography with scannable specs, finish options, and clear mobile purchasing.',
    servicesDelivered: [
      'Online Store Design',
      'Store Optimization',
      'SEO',
    ],
    heroImage: '/src/assets/images/form_tech_hero_1796164287721.jpg',
    secondaryImage: '/src/assets/images/form_tech_hero_1796164287721.jpg',
    accentHex: '#A7B4C4',
    themeBg: '#0E1013',
    themeSurface: '#15191E',
    themeText: '#F2F4F7',
    themeMuted: '#98A1AE',
    themeBorder: 'rgba(242, 244, 247, 0.12)',
    storeNav: ['Audio', 'Charging Docks', 'Accessories', 'Specs'],
    storeHeadline: 'Reference Acoustics. Machined Form.',
    storeSubheadline: 'Precision-milled titanium headphones and solid aluminum desktop power.',
    products: [
      {
        id: 'form-headphones',
        name: 'Monitor 01 Wireless Headphones',
        category: 'Audio',
        price: 420,
        variantLabel: 'Finish',
        variants: ['Raw Titanium', 'Matte Slate'],
        image: '/src/assets/images/form_tech_hero_1796164287721.jpg',
        note: '40mm beryllium drivers · 48h battery',
      },
      {
        id: 'form-dock',
        name: 'Monolith Aluminum Charging Dock',
        category: 'Charging Docks',
        price: 135,
        variantLabel: 'Finish',
        variants: ['Brushed Silver', 'Anodized Black'],
        image: '/src/assets/images/form_tech_hero_1796164287721.jpg',
        note: 'CNC-milled 6061 aluminum · USB-C PD',
      },
      {
        id: 'form-bundle',
        name: 'Studio Desk Audio Bundle',
        category: 'Accessories',
        price: 510,
        variantLabel: 'Edition',
        variants: ['Standard', 'Balanced Cable Kit'],
        image: '/src/assets/images/form_tech_hero_1796164287721.jpg',
        note: 'Headphones + weighted dock + braided cable',
      },
    ],
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'Understanding your platform, physical products, target buyers, and storefront goals.',
  },
  {
    step: '02',
    title: 'Strategy & Design',
    description:
      'Improving storefront structure, visual presentation, navigation, and product clarity.',
  },
  {
    step: '03',
    title: 'Optimization & Build',
    description:
      'Refining pages, search readiness, and shopping flows across desktop and mobile.',
  },
  {
    step: '04',
    title: 'Launch & Growth',
    description:
      'Preparing your improved store for launch alongside SEO and digital marketing support.',
  },
];

export const AUDIENCE_PROFILES = [
  'Course Creators Selling Physical Goods',
  'Stan Store Sellers',
  'Beacons Store Owners',
  'Gumroad Creators & Brands',
  'Independent Physical-Product Businesses',
];

export const BUDGET_TIERS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not sure yet',
];
