export type Audience = "men" | "women";

export type ProductVariant = {
  id: string;
  label: string;
  swatch: string;
  stockBySize: Record<string, number>;
  images?: string[];
};

export type CatalogProduct = {
  slug: string;
  name: string;
  audience: Audience;
  category: string;
  price: number;
  description: string;
  fabric: string;
  fit: string;
  care: string;
  images: string[];
  variants: ProductVariant[];
};

const image = (photo: string, width = 1200) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=82`;

const sizes = (stock: number): Record<string, number> => ({
  XS: stock,
  S: stock + 2,
  M: stock + 4,
  L: stock + 3,
  XL: stock,
});

const colors = (stock: number, images?: string[]): ProductVariant[] => [
  { id: "ink", label: "Ink", swatch: "#252523", stockBySize: sizes(stock), images },
  { id: "stone", label: "Stone", swatch: "#d8d1c5", stockBySize: sizes(stock - 2) },
];

const accessoryColors = (stock: number, images?: string[]): ProductVariant[] => [
  { id: "ink", label: "Ink", swatch: "#252523", stockBySize: { "One size": stock }, images },
  { id: "stone", label: "Stone", swatch: "#d8d1c5", stockBySize: { "One size": stock - 2 } },
];

export const products: CatalogProduct[] = [
  {
    slug: "relaxed-cotton-tee",
    name: "Relaxed Cotton T-Shirt",
    audience: "men",
    category: "T-shirts",
    price: 2890,
    description: "An easy, considered essential in soft cotton jersey with a relaxed, clean-lined shape.",
    fabric: "100% cotton jersey",
    fit: "Relaxed fit. Take your usual size.",
    care: "Machine wash cold with similar colours. Do not tumble dry.",
    images: [image("photo-1529139574466-a303027c1d8b"), image("photo-1515886657613-9f3515b0c78f")],
    variants: colors(5),
  },
  {
    slug: "studio-overshirt",
    name: "Studio Cotton Overshirt",
    audience: "men",
    category: "Shirts",
    price: 6490,
    description: "A versatile layer with a softly structured collar and considered utility details.",
    fabric: "98% cotton, 2% elastane",
    fit: "Regular fit with room for light layering.",
    care: "Machine wash cold. Reshape while damp.",
    images: [image("photo-1598033129183-c4f50c736f10"), image("photo-1596755094514-f87e34085b2c")],
    variants: colors(3),
  },
  {
    slug: "tapered-cotton-trouser",
    name: "Tapered Cotton Trouser",
    audience: "men",
    category: "Pants",
    price: 7290,
    description: "A modern tapered trouser designed for everyday ease and a precise finish.",
    fabric: "Cotton twill",
    fit: "Mid rise with a tapered leg.",
    care: "Machine wash cold. Iron on a medium setting.",
    images: [image("photo-1473966968600-fa801b869a1a"), image("photo-1515886657613-9f3515b0c78f")],
    variants: colors(2),
  },
  {
    slug: "everyday-canvas-tote",
    name: "Everyday Canvas Tote",
    audience: "men",
    category: "Accessories",
    price: 1990,
    description: "A considered carry-all in sturdy cotton canvas with a clean, unlined interior.",
    fabric: "100% cotton canvas",
    fit: "One size. 38 × 42 cm.",
    care: "Spot clean with a damp cloth.",
    images: [image("photo-1544816155-12df9643f363"), image("photo-1553062407-98eeb64c6a62")],
    variants: accessoryColors(8, [image("photo-1544816155-12df9643f363")]),
  },
  {
    slug: "sculpted-rib-top",
    name: "Sculpted Rib Top",
    audience: "women",
    category: "Tops",
    price: 3490,
    description: "A fine rib-knit top with a softly shaped neckline and a close, comfortable fit.",
    fabric: "95% cotton, 5% elastane",
    fit: "Close fit. Take your usual size.",
    care: "Hand wash cold. Dry flat.",
    images: [image("photo-1551163943-3f6a855d1153"), image("photo-1539109136881-3be0616acf4b")],
    variants: colors(4),
  },
  {
    slug: "essential-crew-tee",
    name: "Essential Crew T-Shirt",
    audience: "women",
    category: "T-shirts",
    price: 2690,
    description: "A refined everyday T-shirt in breathable cotton with a softly structured crew neck.",
    fabric: "100% cotton jersey",
    fit: "Easy fit with a straight hem.",
    care: "Machine wash cold with similar colours.",
    images: [image("photo-1503342217505-b0a15ec3261c"), image("photo-1483985988355-763728e1935b")],
    variants: colors(6),
  },
  {
    slug: "column-midi-dress",
    name: "Column Midi Dress",
    audience: "women",
    category: "Dresses",
    price: 8290,
    description: "A fluid midi dress with a clean column shape, made to move easily from day to evening.",
    fabric: "Viscose blend",
    fit: "Relaxed through the body with a gently defined waist.",
    care: "Gentle hand wash. Hang to dry.",
    images: [image("photo-1539008835657-9e8e9680c956"), image("photo-1539109136881-3be0616acf4b")],
    variants: colors(2),
  },
  {
    slug: "wide-leg-pant",
    name: "Wide-Leg Tailored Pant",
    audience: "women",
    category: "Pants",
    price: 6990,
    description: "A fluid, tailored trouser with a clean front and a softly draped wide leg.",
    fabric: "Polyester-viscose blend",
    fit: "High rise. Full length, wide leg.",
    care: "Dry clean recommended.",
    images: [image("photo-1506629905607-d9c297d895e4"), image("photo-1490481651871-ab68de25d43d")],
    variants: colors(3),
  },
  {
    slug: "leather-card-holder",
    name: "Leather Card Holder",
    audience: "women",
    category: "Accessories",
    price: 2490,
    description: "A minimal card holder with a compact profile and four everyday card slots.",
    fabric: "Leather",
    fit: "One size. 10 × 7 cm.",
    care: "Keep dry. Clean with a soft cloth.",
    images: [image("photo-1627123424574-724758594e93"), image("photo-1553062407-98eeb64c6a62")],
    variants: accessoryColors(5, [image("photo-1627123424574-724758594e93")]),
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getStock(product: CatalogProduct, variantId: string, size: string) {
  const variant = product.variants.find((item) => item.id === variantId);
  return variant?.stockBySize[size] ?? 0;
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function searchProducts(query: string) {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return [];
  return products.filter((product) =>
    [product.name, product.category, product.audience, product.description]
      .join(" ")
      .toLocaleLowerCase()
      .includes(normalized),
  );
}
