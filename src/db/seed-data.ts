export const FAMILIES = [
  "Fresh & Clean",
  "Fruity",
  "Floral",
  "Gourmand & Sweet",
  "Warm & Cozy",
  "Woody & Earthy",
  "Masculine",
] as const;

export type Family = (typeof FAMILIES)[number];

export const FAMILY_NOTES: Record<string, string> = {
  "Fresh & Clean": "Crisp, laundered, airy — the scent of a beautifully kept home.",
  Fruity: "Juicy, sunlit and lighthearted, with a polished finish.",
  Floral: "Soft petals and quiet elegance, feminine without fuss.",
  "Gourmand & Sweet": "Warm sugar, vanilla and bakery comfort.",
  "Warm & Cozy": "Amber, spice and cashmere — the candlelight category.",
  "Woody & Earthy": "Grounded, mossy, refined and unisex.",
  Masculine: "Structured, clean and confident.",
};

// name | top | middle | base | description | badge
type F = [string, string, string, string, string, (string | null)?];

const fresh: F[] = [
  ["Linen & Light", "Bergamot, Lemon Zest", "White Cotton, Lily", "Musk, Soft Amber", "Line-dried sheets carried on a spring breeze.", "Bestseller"],
  ["Sea Salt Driftwood", "Sea Salt, Ozone", "Coastal Sage", "Driftwood, Musk", "Cool salt air over sun-bleached wood."],
  ["Cucumber Mint", "Crushed Mint", "Cucumber Water", "Green Musk", "Bright, spa-cool and instantly refreshing."],
  ["White Tea & Ginger", "Ginger Root", "White Tea, Jasmine", "Cedar, Musk", "Quiet mornings and a warm cup of tea.", "Bestseller"],
  ["Rain Water", "Ozone, Aldehydes", "Water Lily", "Blonde Woods", "The clean hush just after a summer rain."],
  ["Eucalyptus Spearmint", "Spearmint", "Eucalyptus Leaf", "Vetiver", "A steam-room exhale for body and home."],
  ["Fresh Laundry", "Citrus Peel", "Powder, Lily", "Cotton Musk", "Our most requested clean scent."],
  ["Bamboo & Aloe", "Aloe, Lemon", "Bamboo Leaf", "Soft Musk", "Green, dewy and effortless."],
  ["Lemon Verbena", "Sicilian Lemon", "Verbena, Basil", "Cedarwood", "Sunny citrus with an herbal backbone."],
  ["Clean Cashmere", "Bergamot", "Iris, Cotton", "Cashmere Musk", "Soft-focus, second-skin freshness."],
  ["Blue Agave & Sea Grass", "Grapefruit", "Agave, Sea Grass", "Amber, Musk", "Airy, coastal and modern."],
  ["Crisp Apple Mint", "Green Apple", "Mint Leaf", "White Musk", "Clean fruit with a cool finish."],
  ["Pool House", "Ozone, Lime", "Chlorine Accord, Fig Leaf", "Teak", "Summer afternoons, unmistakably."],
  ["Snow & Cotton", "Icy Ozone", "Cotton Blossom", "Soft Woods", "Weightless winter clean.", "Seasonal"],
];

const fruity: F[] = [
  ["Peach Bellini", "Champagne, Citrus", "White Peach", "Vanilla Musk", "Sparkling, sunny and celebratory.", "Bestseller"],
  ["Black Cherry Bourbon", "Black Cherry", "Almond, Plum", "Bourbon, Oak", "Dark fruit with a warm pour."],
  ["Strawberry Cream", "Wild Strawberry", "Sugared Cream", "Vanilla Bean", "Nostalgic and softly sweet."],
  ["Blood Orange & Fig", "Blood Orange", "Fig, Green Leaf", "Sandalwood", "Juicy citrus grounded in fig."],
  ["Mango Papaya", "Mango", "Papaya, Coconut", "Amber", "Tropical without being loud."],
  ["Sugared Pomelo", "Pomelo, Grapefruit", "Pink Berry", "Musk", "Bittersweet citrus, beautifully polished."],
  ["Raspberry Guava", "Raspberry", "Guava, Hibiscus", "Blonde Musk", "Bright pink and effortless."],
  ["Pear & Amber", "Green Pear", "Freesia", "Amber, Musk", "Crisp fruit softened by amber.", "New"],
  ["Watermelon Sugar", "Watermelon", "Melon Nectar", "Sugar Musk", "Cool, sweet and playful."],
  ["Coconut Lime", "Lime Zest", "Coconut Milk", "Tonka", "Vacation in a bottle."],
  ["Blackberry Vanilla", "Blackberry", "Plum, Violet", "Vanilla, Musk", "Deep fruit, creamy finish.", "Bestseller"],
  ["Apple Orchard", "Red Apple", "Cider, Cinnamon", "Woods", "Fall arriving at the front door.", "Seasonal"],
  ["Cranberry Prosecco", "Cranberry", "Prosecco, Orange", "Musk", "Festive, crisp and lively.", "Seasonal"],
  ["Passionfruit Nectar", "Passionfruit", "Nectarine", "Soft Amber", "Golden and glowing."],
];

const floral: F[] = [
  ["Gardenia Blanc", "Green Stem", "Gardenia, Tuberose", "White Musk", "A single perfect bloom.", "Bestseller"],
  ["Peony & Pink Pepper", "Pink Pepper", "Peony, Rose", "Cedar, Musk", "Feminine with a little spine.", "New"],
  ["Velvet Rose & Oud", "Raspberry", "Damask Rose", "Oud, Patchouli", "Rose made modern and rich."],
  ["Lavender Fields", "Bergamot", "French Lavender", "Tonka, Musk", "Calm, herbal and timeless."],
  ["Magnolia Morning", "Lemon Blossom", "Magnolia, Neroli", "Sandalwood", "Southern porches in bloom."],
  ["Jasmine Noir", "Black Currant", "Night Jasmine", "Vanilla, Amber", "Elegant after dark."],
  ["Honeysuckle Nectar", "Citrus", "Honeysuckle", "Honey, Musk", "Sweet, sun-warmed petals."],
  ["Cherry Blossom Silk", "Yuzu", "Cherry Blossom", "Powdered Musk", "Delicate and quietly pretty."],
  ["Iris & Cashmere", "Violet Leaf", "Iris, Orris", "Cashmere Woods", "Powdery sophistication."],
  ["Wild Lilac", "Green Notes", "Lilac, Heliotrope", "White Woods", "Spring's first cut stems.", "Seasonal"],
  ["Tuberose Noir", "Bergamot", "Tuberose, Ylang", "Benzoin", "Opulent and unapologetic."],
  ["Freesia & Pear", "Pear", "Freesia, Lily", "Blonde Musk", "Fresh floral, everyday wearable."],
  ["Orange Blossom Honey", "Neroli", "Orange Blossom", "Honey, Amber", "Warm florals with a golden hum."],
  ["Garden Party", "Grapefruit", "Rose, Peony, Mint", "Musk", "Lively, bright and social."],
];

const gourmand: F[] = [
  ["Vanilla Bean Noir", "Bourbon Vanilla", "Tonka, Cream", "Sandalwood", "Our house vanilla — deep, never cloying.", "Bestseller"],
  ["Brown Sugar Fig", "Fig", "Brown Sugar", "Coconut, Musk", "Chewy, warm and comforting."],
  ["Salted Caramel", "Butter, Sugar", "Caramel", "Sea Salt, Vanilla", "Sweet with a savory edge."],
  ["Vanilla Chai", "Cardamom, Clove", "Black Tea, Milk", "Vanilla", "Spiced comfort in a cup."],
  ["Buttercream Frosting", "Sugar", "Buttercream", "Vanilla, Musk", "Birthday-cake happiness."],
  ["Toasted Marshmallow", "Sugar Cane", "Marshmallow", "Smoke, Vanilla", "Campfire sweetness.", "Seasonal"],
  ["Espresso & Cream", "Roasted Coffee", "Cream, Cocoa", "Vanilla, Woods", "Rich morning ritual."],
  ["Honey Almond", "Almond", "Honey, Milk", "Tonka", "Soft, nutty and nourishing."],
  ["Praline Pecan", "Toasted Pecan", "Praline", "Butter, Vanilla", "Dessert-table warm."],
  ["Lemon Pound Cake", "Lemon", "Cake Batter", "Vanilla Glaze", "Bright bakery classic."],
  ["Cinnamon Roll", "Cinnamon", "Dough, Butter", "Icing, Vanilla", "Sunday morning, always.", "Seasonal"],
  ["Maple Bourbon", "Maple", "Bourbon", "Oak, Vanilla", "Sweet and smoky."],
  ["Coconut Cream Pie", "Coconut", "Whipped Cream", "Graham, Vanilla", "Creamy and dreamy."],
  ["Cocoa Cashmere", "Cocoa", "Cashmere, Milk", "Amber, Musk", "Soft chocolate, grown-up."],
];

const cozy: F[] = [
  ["Amber & Cashmere", "Bergamot", "Amber, Cashmere", "Musk, Vanilla", "The scent of a soft throw blanket.", "Bestseller"],
  ["Fireside", "Smoke, Clove", "Cedar Embers", "Vanilla, Tonka", "Crackling and calm.", "Seasonal"],
  ["Spiced Pumpkin", "Pumpkin", "Cinnamon, Nutmeg", "Vanilla, Woods", "Autumn's headline scent.", "Seasonal"],
  ["Warm Flannel", "Aldehydes", "Cotton, Amber", "Musk, Sandalwood", "Cozy, clean and comforting."],
  ["Tobacco Vanilla", "Tobacco Leaf", "Cocoa, Spice", "Vanilla, Tonka", "Rich, smooth and refined.", "Bestseller"],
  ["Cider House", "Apple Cider", "Clove, Orange", "Oak", "Crisp air and a warm mug.", "Seasonal"],
  ["Golden Hour", "Saffron", "Amber, Honey", "Woods, Musk", "Warm light at the end of the day.", "New"],
  ["Chestnut & Clove", "Clove", "Roasted Chestnut", "Amber", "Holiday market warmth.", "Seasonal"],
  ["Cashmere Plum", "Plum", "Cashmere, Violet", "Amber, Musk", "Velvet-soft and elegant."],
  ["Hearth & Honey", "Honey", "Beeswax, Amber", "Sandalwood", "Homemade and heartfelt."],
  ["Mulled Wine", "Red Berries", "Cinnamon, Orange", "Clove, Woods", "Festive and full-bodied.", "Limited"],
  ["Sandalwood Vanilla", "Citrus", "Sandalwood", "Vanilla, Musk", "The perfect everyday warm."],
  ["Cozy Cabin", "Pine", "Smoke, Leather", "Amber", "Mountain weekend in a jar."],
  ["Nutmeg & Ginger", "Ginger", "Nutmeg, Clove", "Woods", "Spiced and grounding."],
];

const woody: F[] = [
  ["Cedar & Moss", "Green Moss", "Cedarwood", "Vetiver, Musk", "Forest floor after rain."],
  ["Palo Santo", "Citrus Peel", "Palo Santo", "Incense, Amber", "Meditative and smoky-sweet.", "New"],
  ["Teakwood & Tonka", "Bergamot", "Teak, Leather", "Tonka, Amber", "Polished and masculine-leaning.", "Bestseller"],
  ["Oakmoss & Amber", "Citrus", "Oakmoss, Sage", "Amber, Musk", "Classic chypre character."],
  ["Vetiver Smoke", "Grapefruit", "Vetiver", "Smoke, Cedar", "Dry, elegant, unisex."],
  ["Black Fig & Cedar", "Fig Leaf", "Black Fig", "Cedar, Musk", "Green fruit meets dry wood."],
  ["Desert Sage", "Sage", "Juniper, Lavender", "Sandalwood", "Wide-open and airy."],
  ["Birch & Bergamot", "Bergamot", "Birch Bark", "Amber, Musk", "Crisp and refined."],
  ["Leather & Oud", "Saffron", "Leather", "Oud, Patchouli", "Deep, luxurious, statement.", "Limited"],
  ["Balsam Fir", "Fir Needle", "Pine, Eucalyptus", "Cedar", "Fresh-cut greenery.", "Seasonal"],
  ["Tobacco & Teak", "Citrus", "Tobacco, Teak", "Amber, Vanilla", "Library-chair sophistication."],
  ["Smoked Bourbon Oak", "Bourbon", "Oak, Smoke", "Vanilla, Tonka", "Slow-sipping richness."],
  ["Rosewood & Amber", "Pink Pepper", "Rosewood", "Amber, Musk", "Warm wood with a floral hush."],
  ["Cypress Rain", "Ozone", "Cypress, Sage", "Wet Stone, Cedar", "Cool, green and grounding."],
];

const masc: F[] = [
  ["Boardroom", "Bergamot, Pepper", "Lavender, Sage", "Vetiver, Amber", "Sharp, tailored, confident.", "Bestseller"],
  ["Cologne Classic", "Citrus, Lavender", "Geranium", "Musk, Woods", "Timeless barbershop finish."],
  ["Bay Rum", "Bay Leaf", "Rum, Clove", "Vanilla, Woods", "Traditional and warm."],
  ["Gentleman's Study", "Citrus", "Leather, Tobacco", "Oak, Amber", "Books, leather, quiet."],
  ["Blue Suede", "Ozone, Citrus", "Suede, Lavender", "Musk, Cedar", "Modern and clean.", "New"],
  ["Sandalwood & Sea", "Sea Salt", "Sandalwood", "Driftwood, Musk", "Coastal masculine."],
  ["Espresso Leather", "Coffee", "Leather, Cardamom", "Amber, Woods", "Bold and magnetic."],
  ["Whiskey & Cedar", "Whiskey", "Cedar, Spice", "Tonka, Oak", "Nightcap in scent form."],
  ["Fresh Fade", "Lime, Mint", "Barbershop Powder", "Musk", "Just-left-the-chair clean."],
  ["Midnight Oud", "Saffron, Pepper", "Oud, Rose", "Leather, Amber", "Rich, opulent evening scent.", "Limited"],
  ["Trail & Timber", "Juniper", "Pine, Fir", "Cedar, Smoke", "Outdoor and rugged."],
  ["Silver Birch", "Grapefruit", "Birch, Sage", "Vetiver, Musk", "Crisp modern signature."],
  ["Clean Slate", "Aldehydes, Lemon", "Iris, Lavender", "White Musk", "Minimalist and fresh."],
  ["Amber Noir Homme", "Bergamot", "Amber, Spice", "Patchouli, Vanilla", "Warm, deep and lasting."],
];

const groups: [Family, F[]][] = [
  ["Fresh & Clean", fresh],
  ["Fruity", fruity],
  ["Floral", floral],
  ["Gourmand & Sweet", gourmand],
  ["Warm & Cozy", cozy],
  ["Woody & Earthy", woody],
  ["Masculine", masc],
];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const FRAGRANCE_SEED = groups.flatMap(([family, list], gi) =>
  list.map((f, i) => ({
    slug: slugify(f[0]),
    name: f[0],
    family,
    topNotes: f[1],
    middleNotes: f[2],
    baseNotes: f[3],
    description: f[4],
    badge: f[5] ?? null,
    active: true,
    sortOrder: gi * 100 + i,
  })),
);

const SHIP =
  "Handcrafted to order in small batches and shipped within 3–5 business days. Local pickup available in-studio Thursday–Saturday. Complimentary shipping on orders over $75.";

type P = {
  name: string;
  category: string;
  collection?: string;
  tagline: string;
  price: number;
  image: string;
  sizes: { label: string; price: number }[];
  scentable?: boolean;
  badge?: string;
  featured?: boolean;
  description: string;
  howToUse: string;
  ingredients: string;
  care: string;
};

const P_LIST: P[] = [
  {
    name: "Signature Eau de Parfum",
    category: "fragrance",
    tagline: "Your scent, bottled beautifully.",
    price: 48,
    image: "/images/cat-fragrance.jpg",
    sizes: [
      { label: "10 ml Rollerball", price: 24 },
      { label: "30 ml Spray", price: 48 },
      { label: "50 ml Spray", price: 68 },
    ],
    badge: "Bestseller",
    featured: true,
    description:
      "A high-concentration eau de parfum blended by hand in our studio. Choose any fragrance from the Scent Bar and we will hand-blend, macerate and bottle it for you.",
    howToUse: "Apply to pulse points — wrists, throat, behind the ears. Reapply as desired.",
    ingredients: "Perfumer's alcohol, fragrance oil, water. Phthalate-free. Never tested on animals.",
    care: "Store away from direct sunlight and heat to preserve the blend.",
  },
  {
    name: "Perfume Oil Rollerball",
    category: "fragrance",
    tagline: "Skin-close and quietly personal.",
    price: 22,
    image: "/images/cat-fragrance.jpg",
    sizes: [{ label: "10 ml", price: 22 }, { label: "10 ml — Set of 3", price: 58 }],
    featured: true,
    description:
      "A soft, alcohol-free perfume oil in a glass rollerball. Warms beautifully on the skin and layers effortlessly with your body products.",
    howToUse: "Roll onto warm pulse points and press — never rub — to preserve the notes.",
    ingredients: "Fractionated coconut oil, jojoba oil, vitamin E, fragrance.",
    care: "Keep capped and cool.",
  },
  {
    name: "Hair & Body Mist",
    category: "fragrance",
    tagline: "A light veil of your signature scent.",
    price: 26,
    image: "/images/cat-fragrance.jpg",
    sizes: [{ label: "4 oz", price: 26 }, { label: "8 oz", price: 38 }],
    description: "A weightless mist for hair, body and linens, conditioned with panthenol and aloe.",
    howToUse: "Shake, then mist from 8 inches away.",
    ingredients: "Aloe water, polysorbate, panthenol, glycerin, fragrance.",
    care: "Shake before every use.",
  },
  {
    name: "Whipped Body Butter",
    category: "body",
    tagline: "Cloud-soft, deeply nourishing.",
    price: 28,
    image: "/images/cat-body.jpg",
    sizes: [{ label: "4 oz", price: 28 }, { label: "8 oz", price: 42 }],
    badge: "Bestseller",
    featured: true,
    description:
      "Shea and mango butter whipped for days into a weightless, fast-absorbing cream. Scented with the fragrance of your choosing.",
    howToUse: "Massage into clean, slightly damp skin. A little goes a long way.",
    ingredients: "Shea butter, mango butter, sweet almond oil, arrowroot, vitamin E, fragrance.",
    care: "Store below 78°F. Warm weather may soften the whip — this does not affect performance.",
  },
  {
    name: "Sugar Body Scrub",
    category: "body",
    tagline: "Polish, then glow.",
    price: 24,
    image: "/images/cat-body.jpg",
    sizes: [{ label: "8 oz", price: 24 }, { label: "16 oz", price: 38 }],
    featured: true,
    description: "Fine cane sugar suspended in a nourishing oil blend that rinses clean without residue.",
    howToUse: "Massage over damp skin in the shower, rinse and pat dry.",
    ingredients: "Cane sugar, sunflower oil, coconut oil, emulsifier, vitamin E, fragrance.",
    care: "Keep water out of the jar to extend shelf life.",
  },
  {
    name: "Nourishing Body Oil",
    category: "body",
    tagline: "A silk finish for every season.",
    price: 30,
    image: "/images/cat-body.jpg",
    sizes: [{ label: "4 oz", price: 30 }],
    description: "A dry-touch oil blend that absorbs quickly and leaves skin softly luminous.",
    howToUse: "Warm three to five drops between palms and press into skin after bathing.",
    ingredients: "Grapeseed oil, jojoba, squalane, vitamin E, fragrance.",
    care: "Store upright, away from light.",
  },
  {
    name: "Shea Bar Soap",
    category: "bath",
    tagline: "Small-batch, cold-process, beautiful.",
    price: 12,
    image: "/images/cat-bath.jpg",
    sizes: [{ label: "5 oz Bar", price: 12 }, { label: "Set of 3", price: 32 }],
    featured: true,
    description: "Cured for six weeks for a hard, long-lasting bar with a creamy, conditioning lather.",
    howToUse: "Lather with hands or a cloth; rinse well.",
    ingredients: "Saponified olive, coconut & shea butter oils, castor oil, kaolin clay, fragrance.",
    care: "Keep on a draining dish between uses.",
  },
  {
    name: "Bath Soak",
    category: "bath",
    tagline: "Twenty minutes to yourself.",
    price: 22,
    image: "/images/cat-bath.jpg",
    sizes: [{ label: "12 oz", price: 22 }, { label: "24 oz", price: 34 }],
    badge: "Bestseller",
    description: "Epsom, Himalayan and Dead Sea salts with botanicals and a whisper of oil.",
    howToUse: "Add a generous scoop to warm running water.",
    ingredients: "Epsom salt, pink Himalayan salt, Dead Sea salt, botanicals, jojoba oil, fragrance.",
    care: "Reseal tightly to keep salts dry.",
  },
  {
    name: "Bubbling Bath Truffle",
    category: "bath",
    tagline: "Bubbles, softened water, quiet.",
    price: 10,
    image: "/images/cat-bath.jpg",
    sizes: [{ label: "Single", price: 10 }, { label: "Set of 4", price: 34 }],
    badge: "New",
    description: "A cocoa-butter truffle that melts into a silky, bubbling bath.",
    howToUse: "Drop under running water and swirl.",
    ingredients: "Baking soda, citric acid, cocoa butter, SLSA, cream of tartar, fragrance.",
    care: "Keep dry until use.",
  },
  {
    name: "Wood Wick Candle",
    category: "home",
    tagline: "Slow burn, soft crackle.",
    price: 32,
    image: "/images/cat-home.jpg",
    sizes: [{ label: "8 oz Tumbler", price: 32 }, { label: "14 oz Vessel", price: 48 }],
    badge: "Bestseller",
    featured: true,
    description: "A coconut-soy wax candle with a crackling wood wick, poured to order in your chosen fragrance.",
    howToUse: "Burn 2–4 hours at a time. Trim the wick to 1/8\" before each light.",
    ingredients: "Coconut-soy wax, wood wick, fine fragrance oil.",
    care: "Allow a full melt pool on the first burn. Never leave a burning candle unattended.",
  },
  {
    name: "Room & Linen Spray",
    category: "home",
    tagline: "An instant reset for any room.",
    price: 20,
    image: "/images/cat-home.jpg",
    sizes: [{ label: "4 oz", price: 20 }, { label: "8 oz", price: 30 }],
    description: "A fine, non-staining mist for linens, upholstery and entryways.",
    howToUse: "Mist into the air or 10 inches from fabric.",
    ingredients: "Purified water, solubilizer, fragrance.",
    care: "Test on delicate fabrics first.",
  },
  {
    name: "Reed Diffuser",
    category: "home",
    tagline: "Effortless fragrance, always on.",
    price: 38,
    image: "/images/cat-home.jpg",
    sizes: [{ label: "6 oz", price: 38 }],
    description: "A glass vessel and natural rattan reeds for weeks of continuous, flame-free fragrance.",
    howToUse: "Insert reeds and flip weekly to refresh.",
    ingredients: "Diffuser base, fine fragrance oil.",
    care: "Place away from vents and direct sun; protect finished surfaces.",
  },
  {
    name: "Beard & Body Wash",
    category: "body",
    collection: "men",
    tagline: "Built for him, scented by you.",
    price: 24,
    image: "/images/cat-body.jpg",
    sizes: [{ label: "8 oz", price: 24 }],
    badge: "New",
    description: "A gentle, sulfate-free wash for face, beard and body from our Men's collection.",
    howToUse: "Lather in hands, massage and rinse thoroughly.",
    ingredients: "Coconut-derived surfactants, glycerin, aloe, panthenol, fragrance.",
    care: "Close cap fully between uses.",
  },
  {
    name: "Men's Solid Cologne",
    category: "fragrance",
    collection: "men",
    tagline: "Pocket-sized, quietly confident.",
    price: 26,
    image: "/images/cat-fragrance.jpg",
    sizes: [{ label: "1 oz Tin", price: 26 }],
    featured: true,
    description: "A beeswax-and-jojoba balm cologne that applies clean and wears close to the skin.",
    howToUse: "Swipe a fingertip across the balm and apply to pulse points.",
    ingredients: "Beeswax, jojoba oil, shea butter, fragrance.",
    care: "Keep the tin closed and cool.",
  },
  {
    name: "Beard Oil",
    category: "body",
    collection: "men",
    tagline: "Softness without the shine.",
    price: 22,
    image: "/images/cat-body.jpg",
    sizes: [{ label: "1 oz", price: 22 }],
    description: "A lightweight conditioning oil that tames and softens without greasiness.",
    howToUse: "Warm 3–6 drops and work through beard and skin beneath.",
    ingredients: "Jojoba, argan, grapeseed oils, vitamin E, fragrance.",
    care: "Store away from heat.",
  },
  {
    name: "ScentWorthy Gift Card",
    category: "gift",
    tagline: "Let them choose their signature.",
    price: 50,
    image: "/images/cat-fragrance.jpg",
    sizes: [
      { label: "$25", price: 25 },
      { label: "$50", price: 50 },
      { label: "$100", price: 100 },
    ],
    scentable: false,
    description: "Delivered by email with a personal note. Redeemable online and in-studio.",
    howToUse: "Enter the code at checkout.",
    ingredients: "—",
    care: "Gift cards do not expire.",
  },
  {
    name: "Build-Your-Own Gift Set",
    category: "gift",
    tagline: "Three favorites, one signature scent.",
    price: 78,
    image: "/images/cat-home.jpg",
    sizes: [{ label: "Trio Box", price: 78 }, { label: "Deluxe Box", price: 120 }],
    badge: "Limited",
    description: "A curated box of body butter, bar soap and a candle — all in the single scent you choose.",
    howToUse: "See individual product cards inside the box.",
    ingredients: "See individual products.",
    care: "Boxed and ribboned by hand.",
  },
];

export const PRODUCT_SEED = P_LIST.map((p, i) => ({
  slug: slugify(p.name),
  name: p.name,
  category: p.category,
  collection: p.collection ?? null,
  tagline: p.tagline,
  price: String(p.price),
  image: p.image,
  sizes: p.sizes,
  scentable: p.scentable ?? true,
  badge: p.badge ?? null,
  featured: p.featured ?? false,
  description: p.description,
  howToUse: p.howToUse,
  ingredients: p.ingredients,
  shipping: SHIP,
  care: p.care,
  sortOrder: i,
}));

export const EXPERIENCE_SEED = [
  {
    slug: "signature-perfume-blending",
    title: "Signature Perfume Blending",
    summary: "Build a personal fragrance from top, middle and base notes — and take home a 30 ml bottle.",
    details:
      "Guided by our perfumer, you'll learn how a fragrance is structured, smell through the note library, and blend a scent that is entirely yours. Includes a 30 ml eau de parfum, a formula card so it can be re-made, and a glass of something lovely.",
    duration: "2 hours",
    price: "95",
    seats: 12,
    location: "ScentWorthy Studio",
    dateLabel: "Select Fridays, 6:30 PM",
    image: "/images/diy.jpg",
  },
  {
    slug: "candle-pouring-workshop",
    title: "Candle Pouring Workshop",
    summary: "Blend a custom home fragrance and pour two coconut-soy candles.",
    details:
      "A hands-on introduction to home fragrance. You'll blend from the Scent Bar, learn about wax, wicks and cure time, and pour two vessels to take home the same evening.",
    duration: "90 minutes",
    price: "75",
    seats: 16,
    location: "ScentWorthy Studio",
    dateLabel: "Second Saturday monthly, 11:00 AM",
    image: "/images/diy.jpg",
  },
  {
    slug: "bath-body-bar",
    title: "Bath & Body Bar",
    summary: "Whip your own body butter and mix a bath soak in your chosen scent.",
    details:
      "Perfect for a first class. Learn the science of emulsions and salts, then customize butter, scrub and soak with your favorite fragrance from our library.",
    duration: "2 hours",
    price: "85",
    seats: 14,
    location: "ScentWorthy Studio",
    dateLabel: "Select Sundays, 2:00 PM",
    image: "/images/diy.jpg",
  },
  {
    slug: "private-group-experience",
    title: "Private Group Experience",
    summary: "Bridal parties, birthdays, team events — the studio, just for you.",
    details:
      "Reserve the studio for your group of 8–24. Choose perfume, candle or bath & body, add refreshments, and we'll handle everything else including custom labels for each guest.",
    duration: "2–3 hours",
    price: "110",
    seats: 24,
    location: "ScentWorthy Studio or your venue",
    dateLabel: "By reservation",
    image: "/images/diy.jpg",
  },
];

export const REVIEW_SEED = [
  {
    name: "Marissa T.",
    location: "Charlotte, NC",
    rating: 5,
    body: "The Scent Bar completely changed how I shop. I found my scent, then bought the lotion, candle and perfume in it. Everything matches perfectly.",
    item: "Signature Eau de Parfum",
  },
  {
    name: "Dana R.",
    location: "Atlanta, GA",
    rating: 5,
    body: "Velvet Rose & Oud in the body butter is unreal. It lasts all day and my skin has never felt better.",
    item: "Whipped Body Butter",
  },
  {
    name: "Jonathan P.",
    location: "Raleigh, NC",
    rating: 5,
    body: "Bought Boardroom in the solid cologne on a whim. I get compliments constantly. Packaging feels genuinely luxury.",
    item: "Men's Solid Cologne",
  },
  {
    name: "Alicia B.",
    location: "Columbia, SC",
    rating: 5,
    body: "We booked the perfume blending class for my sister's bridal party. Easily the best part of the weekend.",
    item: "Signature Perfume Blending",
  },
  {
    name: "Kendra W.",
    location: "Charlotte, NC",
    rating: 5,
    body: "Ninety-something fragrances sounds overwhelming until you use their scent families. I narrowed it down in two minutes.",
    item: "Wood Wick Candle",
  },
  {
    name: "Simone L.",
    location: "Greenville, SC",
    rating: 5,
    body: "Handcrafted really means handcrafted here. Small batch, beautiful finish, and the customer care is lovely.",
    item: "Bath Soak",
  },
];
