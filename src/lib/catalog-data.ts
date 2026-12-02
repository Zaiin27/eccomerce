/**
 * Zenvocraft demo catalog. Everything the storefront needs to feel open for
 * business: collections, products with variants and gallery imagery, and a
 * pool of authored customer reviews.
 */

type Ratio = "portrait" | "square" | "wide" | "tall";

const SIZES: Record<Ratio, string> = {
  portrait: "w=1200&h=1500&fit=crop",
  tall: "w=1000&h=1600&fit=crop",
  square: "w=1200&h=1200&fit=crop",
  wide: "w=1800&h=1100&fit=crop",
};

export function img(id: number, ratio: Ratio = "portrait", ext = "jpeg") {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&${SIZES[ratio]}`;
}

export type SeedCollection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  accent: string;
  sortOrder: number;
};

export type SeedProduct = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  story: string;
  price: number;
  compareAtPrice?: number;
  collectionSlug: string;
  category: string;
  room: string;
  colors: string[];
  materials: string;
  dimensions: string;
  care: string;
  images: string[];
  badge?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  inStock?: boolean;
  stockCount: number;
  options: {
    label: string;
    choices: { name: string; priceDelta: number; swatch?: string }[];
  }[];
};

export const COLLECTIONS: SeedCollection[] = [
  {
    slug: "warm-minimal",
    name: "Warm Minimal",
    tagline: "Low-slung seating & honest oak",
    description:
      "Quietly sculptural furniture in solid oak and soft bouclé. Built to anchor a room for decades, not seasons.",
    imageUrl: img(12277201, "wide"),
    accent: "#b06d4c",
    sortOrder: 1,
  },
  {
    slug: "terra-clay",
    name: "Terra & Clay",
    tagline: "Hand-thrown ceramics & tableware",
    description:
      "Wheel-thrown stoneware glazed in small batches by our studio partners in Porto and Jingdezhen.",
    imageUrl: img(17619624, "wide"),
    accent: "#94563a",
    sortOrder: 2,
  },
  {
    slug: "soft-sanctuary",
    name: "Soft Sanctuary",
    tagline: "Bedding, throws & layering textiles",
    description:
      "European flax, undyed wools and slow-woven cottons that get better every time you wash them.",
    imageUrl: img(30618181, "wide"),
    accent: "#7d8c72",
    sortOrder: 3,
  },
  {
    slug: "light-shadow",
    name: "Light & Shadow",
    tagline: "Sculptural lamps & pendant lighting",
    description:
      "Diffused, dimmable, warm-to-the-touch lighting designed to make a room exhale at the end of the day.",
    imageUrl: img(34922354, "wide"),
    accent: "#c98865",
    sortOrder: 4,
  },
  {
    slug: "rooted-home",
    name: "Rooted Home",
    tagline: "Mirrors, greenery, baskets & scent",
    description:
      "The finishing layer — hand-woven storage, botanicals and fragrance that make a house feel lived in.",
    imageUrl: img(14656010, "wide"),
    accent: "#63705a",
    sortOrder: 5,
  },
  {
    slug: "little-zen",
    name: "Little Zen",
    tagline: "Heirloom pieces for small people",
    description:
      "FSC-certified furniture and toys finished with food-safe oils — designed to be handed down, not outgrown.",
    imageUrl: img(3661202, "wide"),
    accent: "#9aa88c",
    sortOrder: 6,
  },
];

export const PRODUCTS: SeedProduct[] = [
  // ——————————————————————————— WARM MINIMAL ———————————————————————————
  {
    slug: "harbor-lounge-chair",
    name: "Harbor Lounge Chair",
    tagline: "A deep, cradle-like reading chair in bouclé and ash",
    description:
      "The Harbor is our answer to the chair you never want to leave. A solid ash frame is joined by hand, wrapped in high-resilience foam and upholstered in a dense loop bouclé that softens without losing shape.",
    story:
      "Drawn from a 1960s Danish silhouette our founder found in a Flea market in Aarhus, the Harbor took eleven prototypes to get the recline exactly right — 14 degrees, the angle where a book stops feeling like work.",
    price: 124800,
    compareAtPrice: 148000,
    collectionSlug: "warm-minimal",
    category: "Seating",
    room: "Living Room",
    colors: ["Oat", "Clay", "Ink"],
    materials: "Solid ash frame, FSC-certified; recycled-loop bouclé (62% wool)",
    dimensions: 'W 78cm × D 84cm × H 72cm — seat height 41cm',
    care: "Vacuum weekly with a brush head. Spot clean with a damp cloth; professional clean annually.",
    images: [img(14110168, "portrait"), img(6373688, "portrait"), img(6186848, "portrait"), img(12277631, "portrait")],
    badge: "Bestseller",
    isFeatured: true,
    isBestseller: true,
    stockCount: 18,
    options: [
      {
        label: "Upholstery",
        choices: [
          { name: "Oat Bouclé", priceDelta: 0, swatch: "#e6dccb" },
          { name: "Clay Linen", priceDelta: 4000, swatch: "#c98865" },
          { name: "Ink Weave", priceDelta: 4000, swatch: "#2c2620" },
        ],
      },
      {
        label: "Leg finish",
        choices: [
          { name: "Natural Ash", priceDelta: 0 },
          { name: "Smoked Oak", priceDelta: 6000 },
        ],
      },
    ],
  },
  {
    slug: "aurora-three-seat-sofa",
    name: "Aurora Three-Seat Sofa",
    tagline: "Feather-topped cushions on a kiln-dried beech frame",
    description:
      "Low, generous and endlessly rearrangeable. Aurora's bench cushions are wrapped in a duck-down and fibre blend over a foam core, so they hold their edge without feeling stiff.",
    story:
      "We prototyped the arm height nine times. Too high and the sofa reads formal; too low and nobody can stand up after dinner. 58cm turned out to be the sweet spot for every age in our test panel — from our youngest reviewer (7) to our oldest (82).",
    price: 289000,
    collectionSlug: "warm-minimal",
    category: "Seating",
    room: "Living Room",
    colors: ["Sand", "Olive", "Charcoal"],
    materials: "Kiln-dried beech frame, feather-down blend cushions, washable covers",
    dimensions: "W 228cm × D 96cm × H 78cm",
    care: "Covers zip off and machine wash cold. Rotate cushions monthly.",
    images: [img(12277021, "portrait"), img(18470969, "portrait"), img(1421176, "portrait"), img(15867424, "portrait", "png")],
    isFeatured: true,
    isBestseller: true,
    stockCount: 9,
    options: [
      {
        label: "Fabric",
        choices: [
          { name: "Sand Weave", priceDelta: 0, swatch: "#e2d7c7" },
          { name: "Olive Slub", priceDelta: 12000, swatch: "#7d8c72" },
          { name: "Charcoal Wool", priceDelta: 18000, swatch: "#3a352f" },
        ],
      },
      {
        label: "Size",
        choices: [
          { name: "Two seat", priceDelta: -45000 },
          { name: "Three seat", priceDelta: 0 },
          { name: "Four seat", priceDelta: 62000 },
        ],
      },
    ],
  },
  {
    slug: "zenith-oak-coffee-table",
    name: "Zenith Oak Coffee Table",
    tagline: "One slab, four legs, zero hardware",
    description:
      "A single plank of European oak, planed to 4cm and finished with a hard-wax oil that lets the grain do the talking. Designed to sit 32cm off the floor so it never crowds a low sofa.",
    story: "Milled for us by a third-generation workshop in Galicia that supplies only four brands a year.",
    price: 69000,
    collectionSlug: "warm-minimal",
    category: "Tables",
    room: "Living Room",
    colors: ["Natural", "Smoked"],
    materials: "Solid European oak, hard-wax oil finish",
    dimensions: "W 120cm × D 62cm × H 32cm",
    care: "Wipe with a dry cloth. Re-oil once a year.",
    images: [img(12277201, "portrait"), img(7466411, "portrait"), img(10581374, "portrait")],
    isBestseller: true,
    stockCount: 22,
    options: [
      {
        label: "Finish",
        choices: [
          { name: "Natural Oak", priceDelta: 0, swatch: "#d9c3a3" },
          { name: "Smoked Oak", priceDelta: 8000, swatch: "#7a6449" },
        ],
      },
    ],
  },
  {
    slug: "linden-oak-sideboard",
    name: "Linden Oak Sideboard",
    tagline: "Reeded doors, soft-close everything",
    description:
      "Four reeded doors hide adjustable shelving and a cable channel big enough for a record player, a router and the box of chargers you pretend you don't own.",
    story: "The reeded fronts are cut on a 1930s moulding machine — 41 slats per door, each one hand-sanded.",
    price: 158000,
    compareAtPrice: 176000,
    collectionSlug: "warm-minimal",
    category: "Storage",
    room: "Living Room",
    colors: ["Natural", "Walnut"],
    materials: "Oak veneer carcass, solid oak doors, brass pulls",
    dimensions: "W 180cm × D 45cm × H 74cm",
    care: "Dust with a microfibre cloth; avoid silicone polishes.",
    images: [img(34984437, "portrait"), img(12277631, "portrait"), img(33326578, "portrait")],
    isFeatured: true,
    stockCount: 12,
    options: [
      {
        label: "Wood",
        choices: [
          { name: "Natural Oak", priceDelta: 0, swatch: "#d9c3a3" },
          { name: "Dark Walnut", priceDelta: 14000, swatch: "#5d4633" },
        ],
      },
    ],
  },
  {
    slug: "mellow-accent-chair",
    name: "Mellow Accent Chair",
    tagline: "A pair-worthy accent in leather or sage velvet",
    description:
      "Compact enough for a corner, generous enough for a Sunday nap. The Mellow's back is slightly sprung so it moves with you.",
    story: "Our most gifted piece — roughly one in five ships with a handwritten note.",
    price: 86000,
    collectionSlug: "warm-minimal",
    category: "Seating",
    room: "Home Office",
    colors: ["Sage", "Cognac", "Slate"],
    materials: "Beech frame, aniline leather or cotton velvet",
    dimensions: "W 68cm × D 76cm × H 80cm",
    care: "Leather: condition twice a year. Velvet: brush with the pile.",
    images: [img(1647662, "portrait"), img(27459712, "portrait"), img(6186848, "portrait")],
    stockCount: 15,
    options: [
      {
        label: "Upholstery",
        choices: [
          { name: "Sage Velvet", priceDelta: 0, swatch: "#7d8c72" },
          { name: "Cognac Leather", priceDelta: 22000, swatch: "#94563a" },
          { name: "Slate Wool", priceDelta: 9000, swatch: "#5c5f63" },
        ],
      },
    ],
  },
  {
    slug: "terra-dining-table",
    name: "Terra Dining Table",
    tagline: "Seats six, forgives everything",
    description:
      "A 240cm top with a butterfly leaf hidden inside, so Sunday dinner for eight is one movement away. The legs are set 18cm from each corner to keep knees happy.",
    story: "Designed with a family of six in Bilbao who told us, on the record, that a dining table is 'the second kitchen'.",
    price: 214000,
    collectionSlug: "warm-minimal",
    category: "Tables",
    room: "Dining Room",
    colors: ["Natural", "Espresso"],
    materials: "Solid oak with butterfly leaf extension",
    dimensions: "L 240cm × W 95cm × H 75cm (extends to 280cm)",
    care: "Coasters recommended. Re-oil annually.",
    images: [img(33326578, "portrait"), img(22743854, "portrait"), img(15668080, "portrait")],
    stockCount: 7,
    options: [
      {
        label: "Size",
        choices: [
          { name: "Seats 6", priceDelta: 0 },
          { name: "Seats 8", priceDelta: 38000 },
        ],
      },
    ],
  },

  // ——————————————————————————— TERRA & CLAY ———————————————————————————
  {
    slug: "solene-tall-ceramic-vase",
    name: "Solène Tall Ceramic Vase",
    tagline: "A statement vase with a hand-poured reactive glaze",
    description:
      "48cm of hand-thrown stoneware with a reactive glaze that pools differently on every piece. Watertight, so it works with branches or fresh stems.",
    story: "Thrown by Marta Ribeiro in her Porto studio, 60 pieces a month, no more.",
    price: 14800,
    collectionSlug: "terra-clay",
    category: "Ceramics",
    room: "Entryway",
    colors: ["Bone", "Clay", "Moss"],
    materials: "High-fired stoneware, reactive glaze, watertight",
    dimensions: "H 48cm × Ø 18cm",
    care: "Hand wash. Not dishwasher safe.",
    images: [img(17619624, "portrait"), img(34022883, "portrait"), img(29286721, "portrait")],
    badge: "Studio pick",
    isFeatured: true,
    stockCount: 30,
    options: [
      {
        label: "Glaze",
        choices: [
          { name: "Bone", priceDelta: 0, swatch: "#efe8de" },
          { name: "Terracotta", priceDelta: 2000, swatch: "#b06d4c" },
          { name: "Moss", priceDelta: 2000, swatch: "#63705a" },
        ],
      },
    ],
  },
  {
    slug: "atelier-vase-trio",
    name: "Atelier Vase Trio",
    tagline: "Three heights, one glaze family, endless arrangements",
    description:
      "A 12cm, 20cm and 28cm vase that look intentional whether they're together or scattered through the house. Comes in a gift-ready kraft box.",
    story: "The trio started as a customer request: 'I keep buying one vase and it always looks lonely.'",
    price: 9600,
    compareAtPrice: 12000,
    collectionSlug: "terra-clay",
    category: "Ceramics",
    room: "Living Room",
    colors: ["Bone", "Clay"],
    materials: "Stoneware, satin glaze",
    dimensions: "H 12 / 20 / 28cm",
    care: "Hand wash.",
    images: [img(34022883, "portrait"), img(26774901, "portrait"), img(17619624, "portrait")],
    isBestseller: true,
    stockCount: 44,
    options: [],
  },
  {
    slug: "kiln-breakfast-bowls",
    name: "Kiln Breakfast Bowls, Set of 4",
    tagline: "Wide, shallow and the right weight in the hand",
    description:
      "400ml speckled stoneware bowls with a footed base that keeps the table cool. Dishwasher, microwave and oven safe to 220°C.",
    story: "We tested 14 rim profiles with porridge, ramen and salad before landing on this one.",
    price: 7800,
    collectionSlug: "terra-clay",
    category: "Tableware",
    room: "Kitchen",
    colors: ["Speckle", "Ash"],
    materials: "Speckled stoneware, food-safe glaze",
    dimensions: "Ø 15cm × H 6.5cm, 400ml",
    care: "Dishwasher and microwave safe.",
    images: [img(3847451, "portrait"), img(3847440, "portrait"), img(14341974, "portrait")],
    isBestseller: true,
    stockCount: 60,
    options: [],
  },
  {
    slug: "hearth-serving-platters",
    name: "Hearth Serving Platters, Set of 2",
    tagline: "Oven-to-table platters with a matte finish",
    description:
      "A 34cm oval and a 24cm round, both thick enough to hold heat at the table and calm enough to leave out.",
    story: "The glaze is mixed in 20kg batches and sieved twice — that's what keeps it matte but wipeable.",
    price: 11200,
    collectionSlug: "terra-clay",
    category: "Tableware",
    room: "Dining Room",
    colors: ["Ash", "Clay"],
    materials: "Stoneware, matte glaze",
    dimensions: "34cm oval + 24cm round",
    care: "Dishwasher safe. Avoid thermal shock.",
    images: [img(3847482, "portrait"), img(14341984, "portrait"), img(3847440, "portrait")],
    isNew: true,
    stockCount: 38,
    options: [],
  },
  {
    slug: "dovetail-stoneware-mugs",
    name: "Dovetail Stoneware Mugs, Set of 2",
    tagline: "A thumb rest where you'd naturally put your thumb",
    description:
      "280ml mugs with a softly flared handle and a dipped glaze line. Heavy enough to feel like a ritual.",
    story: "The handle took four revisions; the final version fits hands from 6 to 96.",
    price: 5400,
    collectionSlug: "terra-clay",
    category: "Tableware",
    room: "Kitchen",
    colors: ["Bone", "Ink", "Clay"],
    materials: "Stoneware, dipped glaze",
    dimensions: "280ml, H 9cm",
    care: "Dishwasher and microwave safe.",
    images: [img(14341974, "portrait"), img(3847451, "portrait"), img(14341984, "portrait")],
    stockCount: 72,
    options: [
      {
        label: "Colour",
        choices: [
          { name: "Bone", priceDelta: 0, swatch: "#efe8de" },
          { name: "Ink", priceDelta: 0, swatch: "#2c2620" },
          { name: "Clay", priceDelta: 0, swatch: "#c98865" },
        ],
      },
    ],
  },
  {
    slug: "fjord-glazed-plant-pot",
    name: "Fjord Glazed Plant Pot",
    tagline: "Deep sea glaze over a drainage-ready pot",
    description:
      "A 24cm pot with a matching saucer and a pre-drilled drainage hole. Heavy enough that a monstera won't topple it.",
    story: "The glaze is a happy accident from an over-fired kiln load in 2021. We've never matched it since.",
    price: 8800,
    collectionSlug: "terra-clay",
    category: "Ceramics",
    room: "Living Room",
    colors: ["Sea", "Sand"],
    materials: "Glazed stoneware with saucer",
    dimensions: "Ø 24cm × H 22cm",
    care: "Wipe clean; use the saucer indoors.",
    images: [img(4830420, "portrait"), img(40954598, "portrait"), img(14656010, "portrait")],
    stockCount: 26,
    options: [],
  },

  // ——————————————————————————— SOFT SANCTUARY ———————————————————————————
  {
    slug: "cloud-linen-duvet-set",
    name: "Cloud Linen Duvet Set",
    tagline: "Stonewashed European flax that breathes all year",
    description:
      "160gsm linen woven in Lithuania, stonewashed twice so it arrives already soft. Duvet cover with coconut buttons and four corner ties; two pillowcases included.",
    story:
      "We wash ours. Never iron them. The creases are the point — linen's texture is what keeps air moving next to your skin.",
    price: 32800,
    collectionSlug: "soft-sanctuary",
    category: "Bedding",
    room: "Bedroom",
    colors: ["Fog", "Oat", "Sage", "Clay"],
    materials: "100% European flax linen, 160gsm, OEKO-TEX certified",
    dimensions: "Double 200×200 / King 230×220cm",
    care: "Machine wash cool, line dry. Gets softer every wash.",
    images: [img(30618181, "portrait"), img(28536693, "portrait"), img(28536695, "portrait"), img(18084887, "portrait")],
    badge: "Most loved",
    isFeatured: true,
    isBestseller: true,
    stockCount: 40,
    options: [
      {
        label: "Size",
        choices: [
          { name: "Double", priceDelta: 0 },
          { name: "King", priceDelta: 7000 },
          { name: "Super King", priceDelta: 12000 },
        ],
      },
      {
        label: "Colour",
        choices: [
          { name: "Fog", priceDelta: 0, swatch: "#e2d7c7" },
          { name: "Oat", priceDelta: 0, swatch: "#d9c3a3" },
          { name: "Sage", priceDelta: 0, swatch: "#9aa88c" },
          { name: "Clay", priceDelta: 0, swatch: "#c98865" },
        ],
      },
    ],
  },
  {
    slug: "hush-waffle-blanket",
    name: "Hush Waffle Blanket",
    tagline: "A waffle-weave cotton layer for sofa and bed",
    description:
      "Deep-waffle cotton with a bound edge, woven in Portugal. Light enough for July, warm enough under a duvet in January.",
    story: "Our design team fought over the colour palette for six weeks. Fog won.",
    price: 14800,
    collectionSlug: "soft-sanctuary",
    category: "Textiles",
    room: "Living Room",
    colors: ["Fog", "Clay", "Sage"],
    materials: "100% long-staple cotton waffle weave, 320gsm",
    dimensions: "130 × 180cm",
    care: "Machine wash cool, tumble low.",
    images: [img(5603255, "portrait"), img(30618181, "portrait"), img(28536695, "portrait")],
    stockCount: 55,
    options: [],
  },
  {
    slug: "ember-wool-throw",
    name: "Ember Wool Throw",
    tagline: "Brushed lambswool with a hand-knotted fringe",
    description:
      "Woven in a Yorkshire mill that's been running since 1891, then brushed for a cloud-soft finish. Warm without weight.",
    story: "The fringe is knotted by hand — 320 knots per throw, about 25 minutes each.",
    price: 19600,
    compareAtPrice: 24000,
    collectionSlug: "soft-sanctuary",
    category: "Textiles",
    room: "Living Room",
    colors: ["Camel", "Charcoal", "Rust"],
    materials: "100% brushed lambswool",
    dimensions: "140 × 200cm",
    care: "Dry clean or hand wash cool, dry flat.",
    images: [img(32168950, "portrait"), img(1248586, "portrait"), img(34951509, "portrait")],
    isFeatured: true,
    stockCount: 31,
    options: [],
  },
  {
    slug: "drift-linen-pillow-set",
    name: "Drift Linen Pillow Set",
    tagline: "Two covers, two inserts, ready in ten seconds",
    description:
      "A 50×50cm and a 35×55cm lumbar, both with hidden zips and plump feather inserts included — no separate shopping trip.",
    story: "Sold as a pair because a single cushion on a sofa is a lonely cushion.",
    price: 11800,
    collectionSlug: "soft-sanctuary",
    category: "Textiles",
    room: "Living Room",
    colors: ["Oat", "Olive", "Terracotta"],
    materials: "Washed linen covers, feather-down inserts",
    dimensions: "50×50cm + 35×55cm",
    care: "Covers machine wash cool.",
    images: [img(1421176, "portrait"), img(1248586, "portrait"), img(27471034, "portrait")],
    stockCount: 48,
    options: [
      {
        label: "Colour",
        choices: [
          { name: "Oat", priceDelta: 0, swatch: "#d9c3a3" },
          { name: "Olive", priceDelta: 0, swatch: "#7d8c72" },
          { name: "Terracotta", priceDelta: 0, swatch: "#b06d4c" },
        ],
      },
    ],
  },
  {
    slug: "quiet-hours-sheet-set",
    name: "Quiet Hours Percale Sheet Set",
    tagline: "Crisp, matte, 300-thread-count cotton",
    description:
      "For people who find linen too rumpled and sateen too slippery. Percale woven long-staple cotton with a cool, dry hand.",
    story: "Named for the hour when the house finally goes quiet.",
    price: 18600,
    collectionSlug: "soft-sanctuary",
    category: "Bedding",
    room: "Bedroom",
    colors: ["White", "Fog", "Sage"],
    materials: "100% long-staple cotton percale, 300TC",
    dimensions: "Double / King / Super King, 40cm pocket",
    care: "Machine wash warm, tumble low.",
    images: [img(18084887, "portrait"), img(18601964, "portrait"), img(10060712, "portrait")],
    stockCount: 42,
    options: [
      {
        label: "Size",
        choices: [
          { name: "Double", priceDelta: 0 },
          { name: "King", priceDelta: 5000 },
          { name: "Super King", priceDelta: 9000 },
        ],
      },
    ],
  },
  {
    slug: "siesta-floor-cushion",
    name: "Siesta Floor Cushion",
    tagline: "A 70cm landing pad for reading nooks",
    description:
      "A dense-but-yielding floor cushion with a carry handle, wrapped in heavy cotton canvas with a contrast topstitch.",
    story: "Kids claim it first. Adults reclaim it after 8pm.",
    price: 13200,
    collectionSlug: "soft-sanctuary",
    category: "Textiles",
    room: "Nursery & Kids",
    colors: ["Clay", "Olive", "Sand"],
    materials: "Heavy cotton canvas, recycled fibre fill",
    dimensions: "Ø 70cm × H 16cm",
    care: "Spot clean; cover unzips for washing.",
    images: [img(34951509, "portrait"), img(27471034, "portrait"), img(32168950, "portrait")],
    isNew: true,
    stockCount: 24,
    options: [],
  },

  // ——————————————————————————— LIGHT & SHADOW ———————————————————————————
  {
    slug: "halo-paper-pendant",
    name: "Halo Paper Pendant",
    tagline: "Ribbed rice-paper diffuser, no glare",
    description:
      "A 45cm pendant that turns a bare bulb into a soft, even halo. Ships flat and opens like an umbrella — installed in ten minutes.",
    story: "Inspired by isakai lanterns but re-engineered with a flame-retardant inner coating.",
    price: 26800,
    collectionSlug: "light-shadow",
    category: "Lighting",
    room: "Dining Room",
    colors: ["Ivory"],
    materials: "Ribbed rice paper, steel frame, 3m braided cord",
    dimensions: "Ø 45cm × H 30cm",
    care: "Dust with a soft brush. E27 fitting, 9W LED included.",
    images: [img(34922354, "portrait"), img(13720335, "portrait"), img(631411, "portrait")],
    isFeatured: true,
    stockCount: 34,
    options: [
      {
        label: "Cord finish",
        choices: [
          { name: "Natural", priceDelta: 0 },
          { name: "Black", priceDelta: 2000 },
        ],
      },
    ],
  },
  {
    slug: "bruma-table-lamp",
    name: "Bruma Table Lamp",
    tagline: "A dimmable bedside glow with a ceramic base",
    description:
      "Hand-glazed base, linen shade, inline dimmer. Bright enough to read by at 100%, soft enough to leave on all night at 15%.",
    story: "Our sleep-obsessed customers buy these in pairs more than any other product.",
    price: 18400,
    collectionSlug: "light-shadow",
    category: "Lighting",
    room: "Bedroom",
    colors: ["Bone", "Clay", "Moss"],
    materials: "Glazed ceramic base, linen shade",
    dimensions: "H 42cm × Ø 24cm",
    care: "Dust shade with a lint roller.",
    images: [img(7511702, "portrait"), img(967016, "portrait"), img(18601964, "portrait")],
    isBestseller: true,
    stockCount: 39,
    options: [
      {
        label: "Base glaze",
        choices: [
          { name: "Bone", priceDelta: 0, swatch: "#efe8de" },
          { name: "Clay", priceDelta: 1500, swatch: "#c98865" },
          { name: "Moss", priceDelta: 1500, swatch: "#63705a" },
        ],
      },
    ],
  },
  {
    slug: "orbit-cluster-chandelier",
    name: "Orbit Cluster Chandelier",
    tagline: "Six hand-blown globes on a brass ring",
    description:
      "A statement piece that still reads quiet: six opal glass globes of varying diameter suspended from a brushed brass ring, all dimmable from one point.",
    story: "Each globe is blown separately, so no two chandeliers are identical.",
    price: 74200,
    collectionSlug: "light-shadow",
    category: "Lighting",
    room: "Dining Room",
    colors: ["Brass", "Bronze"],
    materials: "Hand-blown opal glass, brushed brass, 1.8m drop",
    dimensions: "Ø 78cm × H 60cm (adjustable drop)",
    care: "Professional installation recommended.",
    images: [img(13720335, "portrait"), img(34922354, "portrait"), img(5094550, "portrait")],
    stockCount: 6,
    options: [
      {
        label: "Metal",
        choices: [
          { name: "Brushed Brass", priceDelta: 0, swatch: "#c9a227" },
          { name: "Oil-Rubbed Bronze", priceDelta: 6000, swatch: "#4a3d2f" },
        ],
      },
    ],
  },
  {
    slug: "north-wall-sconce",
    name: "North Wall Sconce",
    tagline: "An adjustable reading sconce, hardwire or plug-in",
    description:
      "Swings 180 degrees and tilts 90. Ships with both a hardwire kit and a plug-in cord so renters aren't left out.",
    story: "Designed after we counted how many people read in bed — nearly all of them.",
    price: 15600,
    collectionSlug: "light-shadow",
    category: "Lighting",
    room: "Bedroom",
    colors: ["Ivory", "Ink"],
    materials: "Powder-coated steel, opal diffuser",
    dimensions: "H 26cm, arm reach 24cm",
    care: "Wipe with a dry cloth.",
    images: [img(5094550, "portrait"), img(631411, "portrait"), img(967016, "portrait")],
    stockCount: 28,
    options: [],
  },
  {
    slug: "lumen-arc-floor-lamp",
    name: "Lumen Arc Floor Lamp",
    tagline: "Reaches over a sofa without a side table",
    description:
      "A weighted marble base keeps the 1.4m arc steady, while the linen drum swivels to point light exactly where you need it.",
    story: "Made for small rooms where a side table is a luxury.",
    price: 39800,
    collectionSlug: "light-shadow",
    category: "Lighting",
    room: "Living Room",
    colors: ["Ivory", "Ink"],
    materials: "Carrara-style marble base, steel arc, linen shade",
    dimensions: "H 190cm, reach 140cm, base Ø 26cm",
    care: "Assemble in the room; the base is heavy.",
    images: [img(6186848, "portrait"), img(12277631, "portrait"), img(34922354, "portrait")],
    isFeatured: true,
    stockCount: 14,
    options: [],
  },

  // ——————————————————————————— ROOTED HOME ———————————————————————————
  {
    slug: "arca-arch-mirror",
    name: "Arca Arch Mirror",
    tagline: "A full-length arch with a hand-shaped oak frame",
    description:
      "Leans against the wall or hangs flush. The frame is steam-bent oak, so the curve has no visible joint at the apex.",
    story: "Steam-bending takes 90 minutes per frame and a two-week rest before glass goes in.",
    price: 41200,
    collectionSlug: "rooted-home",
    category: "Mirrors",
    room: "Entryway",
    colors: ["Natural", "Smoked"],
    materials: "Steam-bent oak frame, 5mm float glass",
    dimensions: "W 70cm × H 170cm",
    care: "Clean glass with a vinegar-free spray; dust the frame.",
    images: [img(13865079, "portrait"), img(15269290, "portrait"), img(36173241, "portrait")],
    isFeatured: true,
    stockCount: 16,
    options: [
      {
        label: "Frame",
        choices: [
          { name: "Natural Oak", priceDelta: 0, swatch: "#d9c3a3" },
          { name: "Smoked Oak", priceDelta: 5000, swatch: "#7a6449" },
        ],
      },
    ],
  },
  {
    slug: "solstice-round-mirror",
    name: "Solstice Round Mirror",
    tagline: "A brass-rimmed circle that doubles the daylight",
    description:
      "Ø 80cm with a slim brushed brass rim and an offset mount that gives it a slight, intentional tilt on the wall.",
    story: "Our most photographed product — usually hanging above a sideboard in someone's hallway.",
    price: 22800,
    compareAtPrice: 26000,
    collectionSlug: "rooted-home",
    category: "Mirrors",
    room: "Entryway",
    colors: ["Brass", "Black"],
    materials: "Brass rim, 5mm float glass",
    dimensions: "Ø 80cm",
    care: "Wipe glass; polish rim sparingly.",
    images: [img(15269290, "portrait"), img(17203214, "portrait"), img(9305395, "portrait")],
    isBestseller: true,
    stockCount: 21,
    options: [],
  },
  {
    slug: "meadow-woven-wall-art",
    name: "Meadow Woven Wall Art",
    tagline: "Hand-loomed wool tapestry, 90 × 120cm",
    description:
      "A graduated field of undyed wool woven on a foot loom in Oaxaca, mounted on a hidden ash batten so it hangs flat.",
    story: "Each one takes nine days on the loom. We name them by the dye lot.",
    price: 26400,
    collectionSlug: "rooted-home",
    category: "Wall Decor",
    room: "Living Room",
    colors: ["Natural", "Dusk"],
    materials: "Undyed wool, ash batten",
    dimensions: "W 90cm × H 120cm",
    care: "Shake out dust; keep out of direct sun.",
    images: [img(40374788, "portrait"), img(17203214, "portrait"), img(14870469, "portrait")],
    isNew: true,
    stockCount: 11,
    options: [],
  },
  {
    slug: "ember-cedar-candle-duo",
    name: "Ember & Cedar Candle Duo",
    tagline: "Two 220g soy candles, 45 hours each",
    description:
      "Ember: smoked cedar, clove, dried orange. Cedar: vetiver, fig leaf, cold air. Poured into reusable stoneware vessels.",
    story: "Blended with a perfumer in Grasse; the wick is cotton and paper, no metal core.",
    price: 6800,
    collectionSlug: "rooted-home",
    category: "Fragrance",
    room: "Bedroom",
    colors: ["Cedar", "Ember"],
    materials: "Soy-coconut wax, cotton wick, stoneware vessel",
    dimensions: "220g each, Ø 8.5cm",
    care: "Trim the wick to 5mm before each burn.",
    images: [img(6724505, "portrait"), img(18267927, "portrait"), img(13662408, "portrait")],
    isBestseller: true,
    stockCount: 84,
    options: [],
  },
  {
    slug: "willow-seagrass-baskets",
    name: "Willow Seagrass Baskets, Set of 3",
    tagline: "Storage that hides the mess, not the style",
    description:
      "Three nesting baskets hand-woven from seagrass with leather tabs. Toys, kindling, yarn, or the blanket you use daily.",
    story: "Woven by a co-op of 22 women in Java; the leather tabs are vegetable-tanned offcuts.",
    price: 12400,
    collectionSlug: "rooted-home",
    category: "Storage",
    room: "Nursery & Kids",
    colors: ["Natural"],
    materials: "Hand-woven seagrass, vegetable-tanned leather",
    dimensions: "Ø 28 / 34 / 42cm",
    care: "Wipe dry; keep out of damp rooms.",
    images: [img(14656010, "portrait"), img(4641441, "portrait"), img(4830420, "portrait")],
    stockCount: 33,
    options: [],
  },
  {
    slug: "potted-olive-tree",
    name: "Potted Olive Tree, 150cm",
    tagline: "A convinced-it's-real faux olive in a clay pot",
    description:
      "1.5m of hand-painted silk foliage on a natural trunk, set in a heavy terracotta pot. No light, no watering, no apologies.",
    story: "We replaced the plastic-coated leaves used industry-wide with dipped silk — it changes the light.",
    price: 24600,
    collectionSlug: "rooted-home",
    category: "Greenery",
    room: "Living Room",
    colors: ["Green", "Terracotta"],
    materials: "Dipped silk foliage, natural trunk, terracotta pot",
    dimensions: "H 150cm, pot Ø 30cm",
    care: "Dust monthly with a hairdryer on cool.",
    images: [img(10676926, "portrait"), img(40374788, "portrait"), img(40954598, "portrait")],
    stockCount: 19,
    options: [],
  },

  // ——————————————————————————— LITTLE ZEN ———————————————————————————
  {
    slug: "pippin-wooden-train-set",
    name: "Pippin Wooden Train Set",
    tagline: "22 beech pieces, no batteries, no screen",
    description:
      "A 22-piece figure-of-eight with two engines, a bridge and three carriages, finished with food-safe oil. Fits most leading wooden track brands.",
    story: "Tested for 400 hours by a very honest panel of four-year-olds.",
    price: 6400,
    collectionSlug: "little-zen",
    category: "Toys",
    room: "Nursery & Kids",
    colors: ["Natural", "Multicolour"],
    materials: "FSC beech, food-safe oil finish, water-based paint",
    dimensions: "Track layout 68 × 44cm",
    care: "Wipe with a damp cloth.",
    images: [img(32720288, "portrait"), img(3661247, "portrait"), img(3661197, "portrait")],
    badge: "Gift favourite",
    isFeatured: true,
    isBestseller: true,
    stockCount: 58,
    options: [],
  },
  {
    slug: "cubby-low-bookcase",
    name: "Cubby Low Bookcase",
    tagline: "Four forward-facing cubbies at child height",
    description:
      "Forward-facing storage means small children can actually see and reach their books. Anti-tip wall fixings included.",
    story: "Designed with a Montessori teacher who told us 'rows of spines are for adults'.",
    price: 34800,
    collectionSlug: "little-zen",
    category: "Kids Furniture",
    room: "Nursery & Kids",
    colors: ["Natural", "Sage"],
    materials: "FSC birch ply, water-based lacquer",
    dimensions: "W 90cm × D 30cm × H 60cm",
    care: "Wipe clean; fix to the wall.",
    images: [img(3661197, "portrait"), img(3661200, "portrait"), img(4964273, "portrait")],
    stockCount: 17,
    options: [
      {
        label: "Finish",
        choices: [
          { name: "Natural Birch", priceDelta: 0, swatch: "#e3cfaf" },
          { name: "Sage", priceDelta: 3000, swatch: "#9aa88c" },
        ],
      },
    ],
  },
  {
    slug: "little-cloud-canopy-bed",
    name: "Little Cloud Canopy Bed",
    tagline: "A low loft bed they can climb into themselves",
    description:
      "A 70×160cm toddler bed with a low entry rail and an optional muslin canopy. Sits 24cm off the floor with rounded corners throughout.",
    story: "The canopy is optional because some small people need to see the whole room at bedtime.",
    price: 78000,
    collectionSlug: "little-zen",
    category: "Kids Furniture",
    room: "Nursery & Kids",
    colors: ["Natural", "Cloud White"],
    materials: "FSC solid pine, water-based finish, cotton muslin canopy",
    dimensions: "W 84cm × L 172cm × H 110cm, mattress 70×160cm",
    care: "Check fixings every six months.",
    images: [img(3661202, "portrait"), img(3661200, "portrait"), img(4964273, "portrait")],
    stockCount: 8,
    options: [
      {
        label: "Canopy",
        choices: [
          { name: "Without canopy", priceDelta: 0 },
          { name: "With muslin canopy", priceDelta: 9000 },
        ],
      },
    ],
  },
  {
    slug: "bloom-nursery-rocker",
    name: "Bloom Nursery Rocker",
    tagline: "A quiet, deep rocker for 3am feeds",
    description:
      "Silent runners, a high back for tired necks and a washable cover. Rocks gently enough not to wake anyone.",
    story: "Prototype 3 squeaked. Prototype 4 was silent. Prototype 4 is what you get.",
    price: 52000,
    collectionSlug: "little-zen",
    category: "Kids Furniture",
    room: "Nursery & Kids",
    colors: ["Oat", "Sage", "Ink"],
    materials: "Beech frame, silent runner base, washable cotton cover",
    dimensions: "W 74cm × D 92cm × H 104cm",
    care: "Covers machine wash cold.",
    images: [img(4964273, "portrait"), img(3661202, "portrait"), img(18601964, "portrait")],
    isFeatured: true,
    stockCount: 13,
    options: [
      {
        label: "Upholstery",
        choices: [
          { name: "Oat Bouclé", priceDelta: 0, swatch: "#e6dccb" },
          { name: "Sage Cotton", priceDelta: 4000, swatch: "#9aa88c" },
          { name: "Ink Weave", priceDelta: 4000, swatch: "#2c2620" },
        ],
      },
    ],
  },
];

type SeedReview = {
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  verified?: boolean;
};

/**
 * Authored review pool. `{product}` tokens are replaced with the product name
 * at seed time so reviews read naturally for every item.
 */
export const REVIEW_POOL: SeedReview[] = [
  {
    author: "Marta Whitfield",
    location: "Copenhagen, DK",
    rating: 5,
    title: "Better in person",
    body:
      "I've bought enough furniture online to be suspicious of every photo. The {product} is the first piece that looked better in our hallway than it did on the site. Weight, finish, the way it catches light at 6pm — all of it is right.",
  },
  {
    author: "Deniz Aydın",
    location: "Bristol, UK",
    rating: 5,
    title: "Three months in and it's already softened beautifully",
    body:
      "Ordered the {product} in the natural finish and it has settled into our room like it was always there. My partner was sceptical about the price; after two weeks he stopped mentioning it.",
  },
  {
    author: "Priya Raghavan",
    location: "Toronto, CA",
    rating: 5,
    title: "The delivery team was excellent",
    body:
      "Two people, floor protection, took the packaging away with them. The {product} itself is genuinely well made — joints are tight, nothing rattles, no chemical smell on day one.",
  },
  {
    author: "Owen Llewellyn",
    location: "Cardiff, UK",
    rating: 4,
    title: "Lovely, with one small caveat",
    body:
      "Quality is excellent and it photographs honestly. Only note: the {product} runs slightly larger than the dimensions suggested, so measure your space twice before ordering.",
  },
  {
    author: "Hannah Bergström",
    location: "Malmö, SE",
    rating: 5,
    title: "Bought a second one",
    body:
      "We liked the first {product} so much we ordered a second six weeks later for the other side of the room. They match perfectly, which says a lot about the consistency of the workshop.",
  },
  {
    author: "Kenji Watanabe",
    location: "Vancouver, CA",
    rating: 5,
    title: "Quiet, calm, exactly what we wanted",
    body:
      "Our living room was busy and loud with colour. The {product} did more to calm it down than repainting would have. Feels considered rather than trendy.",
  },
  {
    author: "Amara Okonkwo",
    location: "Dublin, IE",
    rating: 5,
    title: "My mother asked where it came from",
    body:
      "She is 71 and has opinions about furniture. She sat in the {product}, went quiet, and then asked for the website. Highest possible endorsement.",
  },
  {
    author: "Tom Ferris",
    location: "Portland, US",
    rating: 4,
    title: "Great piece, slow to arrive",
    body:
      "Shipping took eleven days rather than the five quoted, which is why four stars. The {product} itself arrived flawless and the packaging was the best I've seen from any brand.",
  },
  {
    author: "Lucia Moretti",
    location: "Bologna, IT",
    rating: 5,
    title: "You can feel the hand behind it",
    body:
      "Slight irregularities in the glaze and that's precisely why I love it. The {product} reads handmade in the best sense — not clumsy, just human.",
  },
  {
    author: "Grace Adeyemi",
    location: "Manchester, UK",
    rating: 5,
    title: "Survived a toddler and a cat",
    body:
      "Eight months of juice spills, felt-tip pens and a cat who thinks everything is hers. The {product} wipes clean and still looks new. Genuinely family-proof.",
  },
  {
    author: "Robert Nkemelu",
    location: "Lagos, NG",
    rating: 5,
    title: "Worth the wait and the money",
    body:
      "I saved for this for a while and was nervous about spending so much on one item. The {product} is the piece everyone comments on when they visit. No regrets at all.",
  },
  {
    author: "Ines Ferreira",
    location: "Lisbon, PT",
    rating: 4,
    title: "Beautiful, wanted more colour options",
    body:
      "The finish is lovely and the proportions are perfect. I'd have liked a deeper green option for the {product} — I nearly bought it twice just to see.",
  },
  {
    author: "Yuki Tanaka",
    location: "Melbourne, AU",
    rating: 5,
    title: "Made our small flat feel designed",
    body:
      "We have 54 square metres and no storage. The {product} solved a real problem and still looks like something from a magazine, which is rare.",
  },
  {
    author: "Claudia Devereux",
    location: "Austin, US",
    rating: 5,
    title: "The care instructions actually helped",
    body:
      "Small thing, but the card in the box explained exactly how to look after the {product} and it has made a difference. It still looks like the photos four months later.",
  },
  {
    author: "Samuel Okoye",
    location: "Brooklyn, US",
    rating: 5,
    title: "Assembled alone in twenty minutes",
    body:
      "No missing hardware, clear diagrams, and no absurdly tight fittings. I put the {product} together on my own with the included tool and had time to make dinner after.",
  },
  {
    author: "Freya Lindqvist",
    location: "Oslo, NO",
    rating: 5,
    title: "The sort of thing you keep for 20 years",
    body:
      "Solid, repairable, and nothing about it will look dated in a decade. The {product} feels like the anti-fast-furniture purchase I was hoping to make.",
  },
  {
    author: "Daniel Abara",
    location: "Leeds, UK",
    rating: 4,
    title: "Very good, slightly firmer than expected",
    body:
      "Comfort took about a week to break in. Now it's perfect, but if you like sinking in immediately, know the {product} starts firm.",
  },
  {
    author: "Naomi Castellanos",
    location: "Madrid, ES",
    rating: 5,
    title: "Guests always touch it",
    body:
      "That's the real test, isn't it? People walk past the {product} and put a hand on it without thinking. Texture and weight are exactly right.",
  },
  {
    author: "Alistair Blyth",
    location: "Edinburgh, UK",
    rating: 5,
    title: "Photos don't oversell it",
    body:
      "The listing images are accurate, which is unusual. Colour matched our existing scheme exactly. Would buy from Zenvocraft again without hesitating.",
  },
  {
    author: "Chidi Eze",
    location: "Accra, GH",
    rating: 5,
    title: "Gifted it and got a phone call",
    body:
      "Sent the {product} to my sister for her new place. She called me mid-unboxing to say the packaging and finishing were gorgeous. Easy win.",
  },
  {
    author: "Marguerite Hall",
    location: "Nashville, US",
    rating: 5,
    title: "Softness without looking sloppy",
    body:
      "It reads relaxed rather than rumpled, which was the whole reason I chose it. The {product} makes the room feel finished with only one piece.",
  },
  {
    author: "Bastien Roche",
    location: "Lyon, FR",
    rating: 4,
    title: "Excellent, though heavier than expected",
    body:
      "Plan for two people when it arrives — the {product} is genuinely substantial. That weight is part of why it feels premium, but moving it is a job.",
  },
  {
    author: "Ayla Demir",
    location: "Berlin, DE",
    rating: 5,
    title: "Six months, zero complaints",
    body:
      "No sagging, no fading, no wobble. The {product} has done exactly what it promised and the room looks calmer for it.",
  },
  {
    author: "Jonah Meier",
    location: "Zürich, CH",
    rating: 5,
    title: "Solved a hard corner",
    body:
      "We had an awkward alcove nothing fit. The {product} was the only piece that worked and it turned the dead corner into the best seat in the house.",
  },
  {
    author: "Fatima Noor",
    location: "Amsterdam, NL",
    rating: 5,
    title: "Sustainability claims hold up",
    body:
      "I emailed to ask about sourcing and got a real answer with the actual mill name within a day. That transparency made me comfortable buying the {product}.",
  },
  {
    author: "Peter Halloran",
    location: "Galway, IE",
    rating: 5,
    title: "Our first 'grown up' purchase",
    body:
      "After years of flatpack, this felt like a rite of passage. The {product} is heavy, quiet and solid — the opposite of everything we owned before.",
  },
  {
    author: "Sofia Barros",
    location: "São Paulo, BR",
    rating: 4,
    title: "Gorgeous, wanted a wider choice of sizes",
    body:
      "Love it. Would happily pay for a slimmer version of the {product} for a narrow hallway — hoping that comes next.",
  },
  {
    author: "Elena Petrova",
    location: "Vienna, AT",
    rating: 5,
    title: "The texture is the whole point",
    body:
      "You notice it every time you walk past. The {product} added warmth to a room that had too much white in it, and it took ten minutes to style.",
  },
];

export const COLLECTION_FILTER_GROUPS = [
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Kitchen",
  "Entryway",
  "Home Office",
  "Nursery & Kids",
] as const;

export const CATEGORY_FILTER_GROUPS = [
  "Seating",
  "Tables",
  "Storage",
  "Ceramics",
  "Tableware",
  "Bedding",
  "Textiles",
  "Lighting",
  "Mirrors",
  "Wall Decor",
  "Fragrance",
  "Greenery",
  "Toys",
  "Kids Furniture",
] as const;

export const SWATCH_MAP: Record<string, string> = {
  Oat: "#e0d3bd",
  Clay: "#c98865",
  Ink: "#2c2620",
  Sand: "#e2d7c7",
  Olive: "#7d8c72",
  Charcoal: "#3a352f",
  Natural: "#d9c3a3",
  Smoked: "#7a6449",
  Walnut: "#5d4633",
  Sage: "#9aa88c",
  Cognac: "#94563a",
  Slate: "#5c5f63",
  Espresso: "#2c2620",
  Bone: "#efe8de",
  Moss: "#63705a",
  Speckle: "#d8cdbd",
  Ash: "#b9b2a5",
  Sea: "#4f6f79",
  Fog: "#dcd8d2",
  White: "#f7f5f2",
  Camel: "#c2a173",
  Rust: "#a9573a",
  Terracotta: "#b06d4c",
  Ivory: "#efe9df",
  Brass: "#c9a227",
  Black: "#1b1917",
  Bronze: "#8a6a4a",
  Dusk: "#8b8fa3",
  Cedar: "#7a5c44",
  Ember: "#a9573a",
  Green: "#6f7d5f",
  Multicolour: "#dcae93",
  "Natural Birch": "#e3cfaf",
  "Cloud White": "#f7f5f2",
  "Oat Bouclé": "#e6dccb",
  "Clay Linen": "#c98865",
  "Ink Weave": "#2c2620",
  "Sand Weave": "#e2d7c7",
  "Olive Slub": "#7d8c72",
  "Charcoal Wool": "#3a352f",
  "Natural Oak": "#d9c3a3",
  "Smoked Oak": "#7a6449",
  "Dark Walnut": "#5d4633",
  "Sage Velvet": "#7d8c72",
  "Cognac Leather": "#94563a",
  "Slate Wool": "#5c5f63",
  "Sage Cotton": "#9aa88c",
  "Brushed Brass": "#c9a227",
  "Oil-Rubbed Bronze": "#4a3d2f",
  "Cotton Velvet": "#7d8c72",
};

/** Deterministic fallback swatch so every colour chip renders. */
export function swatchFor(name: string): string {
  const direct = SWATCH_MAP[name];
  if (direct) return direct;
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % 360;
  }
  const hue = 25 + (hash % 60);
  return `hsl(${hue} 28% 68%)`;
}
