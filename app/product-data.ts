export const products = [
  {
    slug: "nourishing-hair-duo",
    name: "Nourishing Hair Duo",
    category: "Haircare ritual",
    price: "$39",
    size: "2 x 250 ml",
    image: "/WhatsApp Image 2026-05-03 at 10.55.45.jpeg",
    detail: "Argan, lavender, and geranium for a soft, clean finish.",
    description:
      "A salon-soft cleanse and condition ritual for hair that needs polish without weight.",
    benefits: ["Softens dry lengths", "Leaves hair glossy", "Balances scalp comfort"],
    ingredients: ["Argan oil", "Lavender", "Geranium", "Aloe vera"],
    howToUse:
      "Massage shampoo into wet hair, rinse, then apply conditioner through mid-lengths and ends for two minutes.",
  },
  {
    slug: "botanical-body-wash",
    name: "Botanical Body Wash",
    category: "Body care",
    price: "$44",
    size: "1000 ml + 100 ml",
    image: "/WhatsApp Image 2026-05-03 at 10.55.45 (1).jpeg",
    detail: "A generous wash with calming botanicals and travel companion.",
    description:
      "A spa-scale body wash with a soft botanical lather and a travel mini for ritual continuity.",
    benefits: ["Cleanses without stripping", "Leaves skin comfortable", "Includes travel format"],
    ingredients: ["Rose water", "Olive leaf", "Aloe vera", "Glycerin"],
    howToUse:
      "Apply to damp skin with hands or a cloth. Rinse and follow with oil or mist while skin is warm.",
  },
  {
    slug: "lumiere-milk-beauty-bar",
    name: "Lumiere Milk Beauty Bar",
    category: "Beauty bar",
    price: "$8",
    size: "250 g",
    image: "/lumiere-milk-beauty-bar-250g-full-size.png",
    detail: "A creamy botanical cleansing bar for soft, quietly luminous skin.",
    description:
      "A velvety beauty bar designed for face, hands, and body with a creamy lather and a soft, conditioned finish.",
    benefits: ["Creamy non-stripping cleanse", "Leaves skin soft", "Beautiful sink-side ritual"],
    ingredients: ["Oat milk", "Shea butter", "Olive oil", "Rose clay"],
    howToUse:
      "Work into a creamy lather between wet hands, massage over skin, and rinse. Store dry between uses.",
  },
  {
    slug: "hair-growth-cream",
    name: "Hair Growth Cream",
    category: "Treatment",
    price: "$22",
    size: "100 ml",
    image: "/WhatsApp Image 2026-05-03 at 10.55.46.jpeg",
    detail: "Biotin, rosemary oil, and natural extracts for a richer routine.",
    description:
      "A cushiony leave-in cream designed to nourish fragile hair and smooth the look of flyaways.",
    benefits: ["Supports stronger-feeling hair", "Smooths frizz", "Adds creamy hydration"],
    ingredients: ["Biotin", "Rosemary oil", "Shea butter", "Plant proteins"],
    howToUse:
      "Warm a small amount between palms and smooth through damp or dry hair, focusing on ends.",
  },
  {
    slug: "deep-hydration-set",
    name: "Deep Hydration Set",
    category: "Curated set",
    price: "$54",
    size: "3 piece set",
    image: "/WhatsApp Image 2026-05-03 at 10.55.46 (1).jpeg",
    detail: "Shampoo, conditioner, and mask wrapped as a complete ceremony.",
    description:
      "The full hydration wardrobe: cleanse, condition, and mask for hair that craves softness.",
    benefits: ["Complete ritual", "Deeply conditions", "Gift-ready presentation"],
    ingredients: ["Coconut oil", "Jojoba", "Rosehip", "Shea butter"],
    howToUse:
      "Use shampoo and conditioner regularly. Replace conditioner with the mask once weekly for richer care.",
  },
  {
    slug: "body-mist-bath-oil",
    name: "Body Mist & Bath Oil",
    category: "Scented body",
    price: "$44",
    size: "100 ml + 200 ml",
    image: "/WhatsApp Image 2026-05-03 at 10.55.46 (2).jpeg",
    detail: "Sweet almond, rosehip, citrus, lavender, and vetiver.",
    description:
      "A glow-focused pairing for skin that wants scent, slip, and soft luminosity.",
    benefits: ["Adds body glow", "Layers scent softly", "Doubles as bath ritual"],
    ingredients: ["Sweet almond oil", "Rosehip seed", "Citrus", "Vetiver"],
    howToUse:
      "Mist over skin after showering, then press oil onto damp skin or pour a capful into a warm bath.",
  },
  {
    slug: "essential-oil-perfume",
    name: "Essential Oil Perfume",
    category: "Fragrance",
    price: "$18",
    size: "10 ml",
    image: "/WhatsApp Image 2026-05-03 at 10.55.46 (3).jpeg",
    detail: "A compact perfume oil made with pure essential oils.",
    description:
      "A close-wearing oil perfume for pulse points, travel, and quiet scent layering.",
    benefits: ["Pocket-sized", "Alcohol-free feel", "Layerable aroma"],
    ingredients: ["Bergamot", "Neroli", "Cedarwood", "Jojoba oil"],
    howToUse:
      "Roll onto wrists, neck, and collarbone. Reapply through the day for a softer scent cloud.",
  },
  {
    slug: "curated-selection-gift",
    name: "Curated Selection Gift",
    category: "Gifting",
    price: "$58",
    size: "Gift set",
    image: "/WhatsApp Image 2026-05-03 at 10.55.46 (4).jpeg",
    detail: "A polished gift bag moment with oil and mist essentials.",
    description:
      "A ready-to-give selection for birthdays, thank-yous, and beautifully stocked guest bathrooms.",
    benefits: ["Gift-ready", "Best-selling body ritual", "Premium presentation"],
    ingredients: ["Lavender", "Ylang ylang", "Rosehip", "Sweet almond"],
    howToUse:
      "Gift as a complete scented body ritual or keep together as an elevated bathroom display.",
  },
  {
    slug: "glow-mist-facial-scrub",
    name: "Glow Mist & Facial Scrub",
    category: "Skin refresh",
    price: "$32",
    size: "250 ml + 100 ml",
    image: "/WhatsApp Image 2026-05-03 at 10.55.46 (6).jpeg",
    detail: "Hydrate, smooth, and renew with a clean two-step refresh.",
    description:
      "A fresh-skin duo for weekly polish and daily hydration with a soft, clean finish.",
    benefits: ["Renews texture", "Refreshes skin", "Creates a healthy-looking glow"],
    ingredients: ["Aloe vera", "Niacinamide", "Walnut shell powder", "Oat extract"],
    howToUse:
      "Use scrub one to two times weekly on damp skin. Mist morning and night before moisturizer.",
  },
];

export type Product = (typeof products)[number];
