import { staticFile } from 'remotion';

export type ProductItem = {
  id: number | string;
  title: string;
  price: string | number;
  compareAtPrice?: string | number | null;
  /** Asset filename inside publicDir (e.g. "15697983275380.jpg") or full URL */
  image: string;
  /** Optional subtle accent color harmonized to the garment */
  accentColor?: string;
  /** Optional focal Y percent (0-100) for objectPosition, default 15 */
  focalY?: number;
};

export type FontPreset =
  | 'editorial-serif'
  | 'classic-luxury'
  | 'soft-serif'
  | 'modern-sans';

export type ThemeConfig = {
  bgColor: string;
  surfaceColor: string;
  inkColor: string;
  mutedColor: string;
  accentColor: string;
  badgeColor: string;
  badgeTextColor: string;
  fontPreset: FontPreset;
};

export type StudioProps = {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  subheadline: string;
  ctaText: string;
  closingHeadline?: string;
  currencySymbol?: string;
  storyBackgroundImage?: string;
  spotlightBackgroundImage?: string;
  theme: ThemeConfig;
  products: ProductItem[];
  introFrames?: number;
  productFrames?: number;
  outroFrames?: number;
};

export interface DiscountInfo {
  priceNum: number;
  compareNum: number | null;
  hasDiscount: boolean;
  discountPct: number;
}

export const DEFAULT_THEME: ThemeConfig = {
  bgColor: '#F5EFE6',
  surfaceColor: '#FCF9F5',
  inkColor: '#231F20',
  mutedColor: '#6D625A',
  accentColor: '#254A41',
  badgeColor: '#254A41',
  badgeTextColor: '#FCF9F5',
  fontPreset: 'editorial-serif',
};

export const FONT_PAIRINGS: Record<
  FontPreset,
  { display: string; body: string }
> = {
  'editorial-serif': {
    display: "'Cormorant Garamond', 'Playfair Display', serif",
    body: "'Plus Jakarta Sans', 'Noto Sans', sans-serif",
  },
  'classic-luxury': {
    display: "'Playfair Display', 'Cormorant Garamond', serif",
    body: "'DM Sans', 'Noto Sans', sans-serif",
  },
  'soft-serif': {
    display: "'Fraunces', 'Playfair Display', serif",
    body: "'Plus Jakarta Sans', 'Noto Sans', sans-serif",
  },
  'modern-sans': {
    display: "'Plus Jakarta Sans', 'Noto Sans', sans-serif",
    body: "'DM Sans', 'Noto Sans', sans-serif",
  },
};

export function resolveAssetUrl(src?: string): string | undefined {
  if (!src) return undefined;
  if (/^(https?:|data:|blob:|\/)/.test(src)) return src;
  return staticFile(src);
}

export function getDiscountInfo(
  price: string | number,
  compareAtPrice?: string | number | null
): DiscountInfo {
  const priceNum = Number(price);
  const compareNum =
    compareAtPrice !== null && compareAtPrice !== undefined && compareAtPrice !== ''
      ? Number(compareAtPrice)
      : NaN;
  const hasDiscount =
    Number.isFinite(priceNum) &&
    Number.isFinite(compareNum) &&
    compareNum > priceNum &&
    compareNum > 0;
  const discountPct = hasDiscount
    ? Math.round(((compareNum - priceNum) / compareNum) * 100)
    : 0;
  return {
    priceNum,
    compareNum: hasDiscount ? compareNum : null,
    hasDiscount,
    discountPct,
  };
}

export function formatPrice(
  value: string | number,
  currencySymbol = '₹'
): string {
  const num = Number(value);
  if (!Number.isFinite(num)) return `${currencySymbol}${value}`;
  const hasFraction = Math.abs(num % 1) > 0.001;
  const locale = currencySymbol === '₹' ? 'en-IN' : 'en-US';
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(num);
  return `${currencySymbol}${formatted}`;
}

export function getCatalogSummary(
  products: ProductItem[],
  currencySymbol = '₹'
): { maxDiscountPct: number; minPriceFormatted: string } {
  let maxDiscountPct = 0;
  let minPrice = Infinity;
  for (const p of products) {
    const info = getDiscountInfo(p.price, p.compareAtPrice);
    if (info.hasDiscount && info.discountPct > maxDiscountPct) {
      maxDiscountPct = info.discountPct;
    }
    if (Number.isFinite(info.priceNum) && info.priceNum < minPrice) {
      minPrice = info.priceNum;
    }
  }
  return {
    maxDiscountPct,
    minPriceFormatted: Number.isFinite(minPrice)
      ? formatPrice(minPrice, currencySymbol)
      : '',
  };
}
