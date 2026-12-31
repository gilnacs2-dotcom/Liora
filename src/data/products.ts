import heroEditorialImg from '../assets/images/hero_beauty_editorial_1798707217583.jpg';
import aboutStudioImg from '../assets/images/about_botanical_studio_1798707219857.jpg';
import skincareSerumImg from '../assets/images/product_skincare_serum_1798707219970.jpg';
import makeupBlushImg from '../assets/images/product_makeup_blush_1798707218986.jpg';
import haircareOilImg from '../assets/images/product_haircare_oil_1798707219978.jpg';
import bodycareBalmImg from '../assets/images/product_bodycare_balm_1798707220494.jpg';

import placeholderCleanser from '../assets/images/placeholder_cleanser.svg';
import placeholderMoisturizer from '../assets/images/placeholder_moisturizer.svg';
import placeholderLipOil from '../assets/images/placeholder_lip_oil.svg';
import placeholderLipBalm from '../assets/images/placeholder_lip_balm.svg';
import placeholderShampoo from '../assets/images/placeholder_shampoo.svg';
import placeholderHairMask from '../assets/images/placeholder_hair_mask.svg';
import placeholderBodyWash from '../assets/images/placeholder_body_wash.svg';
import placeholderHandCream from '../assets/images/placeholder_hand_cream.svg';

export type ProductCategory = 'Skincare' | 'Makeup' | 'Haircare' | 'Body Care';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  size: string;
  shortDescription: string;
  ingredients: string;
  usage: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface CategoryInfo {
  name: ProductCategory;
  description: string;
  image: string;
  imageAlt: string;
}

export const SITE_MEDIA = {
  hero: heroEditorialImg,
  heroAlt: 'Minimalist frosted glass beauty bottles and ceramic cream jar resting on travertine stone beside soft blush linen',
  about: aboutStudioImg,
  aboutAlt: 'Overhead studio flatlay of dried blush rose petals, frosted glass bottles, white clay in a ceramic mortar, and a glass dropper on warm linen',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Skincare',
    description: 'Gentle cleansers, daily oils, and soft moisturizers.',
    image: skincareSerumImg,
    imageAlt: 'Frosted amber-rose glass facial serum dropper bottle on warm alabaster stone',
  },
  {
    name: 'Makeup',
    description: 'Easy, sheer colour made to blend with fingertips.',
    image: makeupBlushImg,
    imageAlt: 'Open muted deep rose cream blush compact beside a matte taupe lipstick tube',
  },
  {
    name: 'Haircare',
    description: 'Simple washes, masks, and lightweight oils.',
    image: haircareOilImg,
    imageAlt: 'Clear glass bottle filled with golden hair oil and matte charcoal pump cap',
  },
  {
    name: 'Body Care',
    description: 'Comforting butters, gentle washes, and hand creams.',
    image: bodycareBalmImg,
    imageAlt: 'Frosted glass jar of whipped body butter with a wooden spatula on blush stone',
  },
];

/**
 * Product catalog.
 * To replace any placeholder image, save your new photo in `src/assets/images/`
 * and update the corresponding import at the top of this file.
 */
export const PRODUCTS: Product[] = [
  // Skincare
  {
    id: 'rosehip-glow-serum',
    name: 'Rosehip Glow Serum',
    category: 'Skincare',
    price: 890,
    size: '30 ml',
    shortDescription: 'A lightweight botanical facial oil that absorbs quickly and leaves skin feeling soft and comfortable.',
    ingredients: 'Cold-pressed Rosa Canina (Rosehip) Seed Oil, Squalane, Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol (Vitamin E).',
    usage: 'Warm 2 to 3 drops between your palms and press gently onto slightly damp skin morning or evening after cleansing.',
    image: skincareSerumImg,
    imageAlt: 'Rosehip Glow Serum in a frosted amber-rose glass dropper bottle',
    featured: true,
  },
  {
    id: 'gentle-oat-cleanser',
    name: 'Gentle Oat Gel Cleanser',
    category: 'Skincare',
    price: 620,
    size: '150 ml',
    shortDescription: 'A mild, low-foam daily wash that lifts everyday dust and sunscreen without leaving skin feeling tight.',
    ingredients: 'Aqua, Glycerin, Coco-Glucoside, Avena Sativa (Oat) Kernel Extract, Aloe Barbadensis Leaf Juice, Xanthan Gum, Citric Acid.',
    usage: 'Massage one to two pumps onto damp face and neck using slow circular motions, then rinse thoroughly with lukewarm water.',
    image: placeholderCleanser,
    imageAlt: 'Gentle Oat Gel Cleanser pump bottle illustration on neutral background',
  },
  {
    id: 'everyday-moisture-cream',
    name: 'Everyday Moisture Cream',
    category: 'Skincare',
    price: 780,
    size: '50 ml',
    shortDescription: 'A soft, unscented cream that sits smoothly under sunscreen and keeps skin feeling balanced through the day.',
    ingredients: 'Aqua, Caprylic/Capric Triglyceride, Glycerin, Butyrospermum Parkii (Shea) Butter, Squalane, Cetearyl Alcohol, Panthenol, Tocopherol.',
    usage: 'Smooth a pea-sized amount over face and neck morning and night as the final step before sunscreen or sleep.',
    image: placeholderMoisturizer,
    imageAlt: 'Everyday Moisture Cream glass jar illustration on neutral background',
  },

  // Makeup
  {
    id: 'soft-velvet-cream-blush',
    name: 'Soft Velvet Cream Blush',
    category: 'Makeup',
    price: 720,
    size: '6 g',
    shortDescription: 'A buildable dusty-rose cream tint that blends cleanly with fingers for a soft, natural flush.',
    ingredients: 'Caprylic/Capric Triglyceride, Simmondsia Chinensis (Jojoba) Seed Oil, Candelilla Wax, Kaolin, Iron Oxides, Mica, Tocopherol.',
    usage: 'Tap a small amount onto the apples of cheeks using clean fingertips and blend outward. Can also be patted onto lips.',
    image: makeupBlushImg,
    imageAlt: 'Soft Velvet Cream Blush compact in muted deep rose beside a taupe lipstick case',
    featured: true,
  },
  {
    id: 'botanical-tinted-lip-oil',
    name: 'Botanical Tinted Lip Oil',
    category: 'Makeup',
    price: 580,
    size: '6 ml',
    shortDescription: 'A glossy, non-sticky lip oil with a sheer wash of berry-rose tint for comfortable everyday wear.',
    ingredients: 'Ricinus Communis (Castor) Seed Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Shea Butter, Tocopherol, Iron Oxides.',
    usage: 'Glide directly over bare lips for a sheer glossy sheen, or layer lightly over a lip pencil for softer edges.',
    image: placeholderLipOil,
    imageAlt: 'Botanical Tinted Lip Oil vial illustration on neutral background',
  },
  {
    id: 'rose-petal-lip-balm',
    name: 'Rose Petal Lip Balm',
    category: 'Makeup',
    price: 390,
    size: '15 g',
    shortDescription: 'A cushiony balm tin lightly tinted with a petal hue to keep lips feeling supple throughout the day.',
    ingredients: 'Butyrospermum Parkii (Shea) Butter, Cocos Nucifera (Coconut) Oil, Beeswax, Rosa Damascena Flower Wax, Sweet Almond Oil, Tocopherol.',
    usage: 'Smooth a thin layer onto lips with a clean fingertip whenever they feel dry, or apply a slightly thicker coat before bed.',
    image: placeholderLipBalm,
    imageAlt: 'Rose Petal Lip Balm circular tin illustration on neutral background',
  },

  // Haircare
  {
    id: 'botanical-hair-oil',
    name: 'Botanical Hair & Scalp Oil',
    category: 'Haircare',
    price: 690,
    size: '100 ml',
    shortDescription: 'A silky blend of cold-pressed plant oils suited for weekly pre-wash oiling or smoothing dry ends.',
    ingredients: 'Sesamum Indicum (Sesame) Seed Oil, Camellia Japonica Seed Oil, Argania Spinosa (Argan) Kernel Oil, Rosmarinus Officinalis Leaf Extract, Tocopherol.',
    usage: 'Apply a small amount along lengths and scalp an hour before washing, or smooth one tiny drop onto damp ends after showering.',
    image: haircareOilImg,
    imageAlt: 'Botanical Hair & Scalp Oil in a clear glass pump bottle with golden oil',
    featured: true,
  },
  {
    id: 'mild-daily-shampoo',
    name: 'Mild Daily Shampoo',
    category: 'Haircare',
    price: 640,
    size: '250 ml',
    shortDescription: 'A gentle everyday shampoo that cleanses scalp and strands thoroughly while leaving hair feeling soft and light.',
    ingredients: 'Aqua, Coco-Glucoside, Sodium Cocoyl Glutamate, Glycerin, Hydrolyzed Rice Protein, Aloe Barbadensis Leaf Juice, Guar Hydroxypropyltrimonium Chloride, Citric Acid.',
    usage: 'Work a coin-sized amount into wet hair from roots to ends, massage gently with fingertips, and rinse completely.',
    image: placeholderShampoo,
    imageAlt: 'Mild Daily Shampoo bottle illustration on neutral background',
  },
  {
    id: 'deep-conditioning-hair-mask',
    name: 'Deep Conditioning Hair Mask',
    category: 'Haircare',
    price: 850,
    size: '200 ml',
    shortDescription: 'A rich weekly rinse-out cream that helps detangle dry or frizz-prone hair and leaves lengths easier to comb.',
    ingredients: 'Aqua, Cetearyl Alcohol, Butyrospermum Parkii (Shea) Butter, Cocos Nucifera (Coconut) Oil, Glycerin, Panthenol, Behentrimonium Methosulfate, Tocopherol.',
    usage: 'After shampooing, spread evenly through damp mid-lengths and ends. Leave for 5 to 10 minutes, then rinse thoroughly.',
    image: placeholderHairMask,
    imageAlt: 'Deep Conditioning Hair Mask tub illustration on neutral background',
  },

  // Body Care
  {
    id: 'whipped-shea-body-butter',
    name: 'Whipped Shea Body Butter',
    category: 'Body Care',
    price: 760,
    size: '180 ml',
    shortDescription: 'A softly whipped ivory butter that melts quickly on skin to comfort dry elbows, knees, and legs.',
    ingredients: 'Butyrospermum Parkii (Shea) Butter, Mangifera Indica (Mango) Seed Butter, Sweet Almond Oil, Jojoba Seed Oil, Tapioca Starch, Tocopherol.',
    usage: 'Scoop a small amount with clean hands or a spatula and massage onto warm, towel-dried skin after bathing.',
    image: bodycareBalmImg,
    imageAlt: 'Whipped Shea Body Butter open frosted glass jar with wooden spatula',
    featured: true,
  },
  {
    id: 'botanical-body-wash',
    name: 'Botanical Body Wash',
    category: 'Body Care',
    price: 540,
    size: '300 ml',
    shortDescription: 'A calm, plant-derived shower gel that lathers softly and rinses clean with a subtle fresh botanical scent.',
    ingredients: 'Aqua, Coco-Glucoside, Glycerin, Aloe Barbadensis Leaf Juice, Chamomilla Recutita (Chamomile) Flower Extract, Xanthan Gum, Citric Acid.',
    usage: 'Pump onto wet palms or a soft cloth, lather gently across the body, and rinse well with warm water.',
    image: placeholderBodyWash,
    imageAlt: 'Botanical Body Wash pump bottle illustration on neutral background',
  },
  {
    id: 'sweet-almond-hand-cream',
    name: 'Sweet Almond Hand Cream',
    category: 'Body Care',
    price: 420,
    size: '75 ml',
    shortDescription: 'A pocket-friendly cream that absorbs fast without greasiness, ideal for keeping at your desk or bedside.',
    ingredients: 'Aqua, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Glycerin, Butyrospermum Parkii (Shea) Butter, Cetearyl Alcohol, Glyceryl Stearate, Tocopherol.',
    usage: 'Apply a small ribbon to clean hands and cuticles whenever needed, rubbing lightly until fully absorbed.',
    image: placeholderHandCream,
    imageAlt: 'Sweet Almond Hand Cream tube illustration on neutral background',
  },
];

export const BRAND_PROMISES = [
  {
    number: '01',
    title: 'Small, thoughtful range',
    description: 'Twelve everyday essentials across skincare, makeup, haircare, and body care—easy to choose, easy to use.',
  },
  {
    number: '02',
    title: 'Plain ingredient lists',
    description: 'Every product page shows its full ingredient list, pack size, and straightforward step-by-step directions.',
  },
  {
    number: '03',
    title: 'Personal WhatsApp ordering',
    description: 'No account or online payment needed. Build your cart, send your order list on WhatsApp, and confirm directly with us.',
  },
] as const;

export const FAQS = [
  {
    question: 'How do I place an order?',
    answer: 'Add the products you would like to your cart, open the Cart page, and tap "Order on WhatsApp". A pre-filled message with your items, quantities, and subtotal opens in WhatsApp so you can send it straight to us.',
  },
  {
    question: 'Do I have to pay online?',
    answer: 'No. This website does not collect online payments or store card details. Once we receive your WhatsApp message, we confirm stock availability, delivery address, and payment method directly in chat.',
  },
  {
    question: 'How long does dispatch take?',
    answer: 'Confirmed orders are carefully packed and dispatched within 2 working days. Delivery times depend on your city and pin code, which we will share when confirming your order.',
  },
  {
    question: 'Can I change or cancel my order after sending it?',
    answer: 'Yes. Just reply in the same WhatsApp chat before your order is dispatched and we will happily adjust quantities, swap items, or cancel your request.',
  },
  {
    question: 'Can I ask about shade, texture, or pack size before ordering?',
    answer: 'Yes. Message us on WhatsApp during business hours and we will gladly share extra details about any product before you confirm your order.',
  },
] as const;

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = PRODUCTS.filter(
    (item) => item.category !== product.category && item.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
