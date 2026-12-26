import React from 'react';
import { formatPrice, getDiscountInfo } from '../types';

interface DiscountBadgeProps {
  price: string | number;
  compareAtPrice?: string | number | null;
  backgroundColor: string;
  textColor: string;
  size?: 'compact' | 'hero';
  scale?: number;
}

export const DiscountBadge: React.FC<DiscountBadgeProps> = ({
  price,
  compareAtPrice,
  backgroundColor,
  textColor,
  size = 'compact',
  scale = 1,
}) => {
  const { hasDiscount, discountPct } = getDiscountInfo(price, compareAtPrice);
  if (!hasDiscount || discountPct <= 0) return null;

  const isHero = size === 'hero';
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor,
        color: textColor,
        borderRadius: 999,
        padding: isHero ? '12px 24px' : '7px 14px',
        fontSize: isHero ? 26 : 17,
        fontWeight: 800,
        letterSpacing: '0.06em',
        lineHeight: 1,
        fontFamily: "'Plus Jakarta Sans', 'Noto Sans', sans-serif",
        boxShadow: '0 8px 20px rgba(20, 16, 12, 0.22)',
        transform: `scale(${scale})`,
        whiteSpace: 'nowrap',
      }}
    >
      {discountPct}% OFF
    </div>
  );
};

interface PriceRowProps {
  price: string | number;
  compareAtPrice?: string | number | null;
  currencySymbol?: string;
  priceColor: string;
  mutedColor: string;
  size?: 'compact' | 'hero';
}

export const PriceRow: React.FC<PriceRowProps> = ({
  price,
  compareAtPrice,
  currencySymbol = '₹',
  priceColor,
  mutedColor,
  size = 'compact',
}) => {
  const { hasDiscount } = getDiscountInfo(price, compareAtPrice);
  const isHero = size === 'hero';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: isHero ? 18 : 10,
        fontFamily: "'Plus Jakarta Sans', 'Noto Sans', sans-serif",
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontSize: isHero ? 54 : 28,
          fontWeight: 800,
          color: priceColor,
          letterSpacing: '-0.02em',
        }}
      >
        {formatPrice(price, currencySymbol)}
      </span>
      {hasDiscount && compareAtPrice != null ? (
        <span
          style={{
            fontSize: isHero ? 32 : 19,
            fontWeight: 500,
            color: mutedColor,
            textDecoration: 'line-through',
            textDecorationThickness: isHero ? '2.5px' : '1.5px',
          }}
        >
          {formatPrice(compareAtPrice, currencySymbol)}
        </span>
      ) : null}
    </div>
  );
};

interface CtaPillProps {
  text: string;
  backgroundColor: string;
  textColor: string;
  size?: 'compact' | 'hero';
  scale?: number;
}

export const CtaPill: React.FC<CtaPillProps> = ({
  text,
  backgroundColor,
  textColor,
  size = 'compact',
  scale = 1,
}) => {
  const isHero = size === 'hero';
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isHero ? 16 : 12,
        backgroundColor,
        color: textColor,
        borderRadius: 999,
        padding: isHero ? '24px 54px' : '18px 42px',
        fontSize: isHero ? 34 : 26,
        fontWeight: 700,
        letterSpacing: '0.01em',
        lineHeight: 1,
        fontFamily: "'Plus Jakarta Sans', 'Noto Sans', sans-serif",
        boxShadow: '0 16px 36px rgba(25, 35, 30, 0.24)',
        transform: `scale(${scale})`,
      }}
    >
      <span>{text}</span>
      <svg
        width={isHero ? 28 : 22}
        height={isHero ? 28 : 22}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </div>
  );
};
