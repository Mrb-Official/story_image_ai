import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import { Backdrop } from '../components/Backdrop';
import { CtaPill, DiscountBadge, PriceRow } from '../components/PriceDisplay';
import {
  FONT_PAIRINGS,
  ProductItem,
  resolveAssetUrl,
  StudioProps,
} from '../types';

interface StoryCardProps {
  product: ProductItem;
  props: StudioProps;
  compact: boolean;
}

const StoryCard: React.FC<StoryCardProps> = ({ product, props, compact }) => {
  const { theme, currencySymbol = '₹' } = props;
  const fonts = FONT_PAIRINGS[theme.fontPreset];
  const cardAccent = product.accentColor || theme.accentColor;
  const imageUrl = resolveAssetUrl(product.image);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.surfaceColor,
        borderRadius: compact ? 24 : 28,
        overflow: 'hidden',
        border: '1px solid rgba(35, 31, 32, 0.08)',
        boxShadow: '0 18px 42px rgba(38, 28, 20, 0.11)',
        height: '100%',
      }}
    >
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          overflow: 'hidden',
          backgroundColor: '#EAE2D7',
        }}
      >
        {imageUrl ? (
          <Img
            src={imageUrl}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `50% ${product.focalY ?? 12}%`,
            }}
          />
        ) : null}
        <div
          style={{
            position: 'absolute',
            top: compact ? 12 : 16,
            left: compact ? 12 : 16,
          }}
        >
          <DiscountBadge
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            backgroundColor={cardAccent}
            textColor={theme.badgeTextColor}
            size="compact"
          />
        </div>
      </div>

      <div
        style={{
          padding: compact ? '12px 16px 14px' : '16px 20px 18px',
          backgroundColor: theme.surfaceColor,
          borderTop: '1px solid rgba(35, 31, 32, 0.06)',
          display: 'flex',
          flexDirection: 'column',
          gap: compact ? 6 : 8,
        }}
      >
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: compact ? 18 : 20,
            fontWeight: 600,
            lineHeight: 1.24,
            color: theme.inkColor,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: compact ? 45 : 50,
          }}
        >
          {product.title}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <PriceRow
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            currencySymbol={currencySymbol}
            priceColor={cardAccent}
            mutedColor={theme.mutedColor}
            size="compact"
          />
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: cardAccent,
              boxShadow: '0 0 0 3px rgba(35, 31, 32, 0.06)',
              flexShrink: 0,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const Story: React.FC<StudioProps> = (props) => {
  const {
    eyebrow,
    headline,
    headlineAccent,
    subheadline,
    ctaText,
    storyBackgroundImage,
    theme,
    products,
  } = props;

  const visibleProducts = products.slice(0, 6);
  const count = visibleProducts.length;
  const fonts = FONT_PAIRINGS[theme.fontPreset];

  const isSingle = count <= 1;
  const isTwo = count === 2;
  const isThree = count === 3;
  const isCompactGrid = count >= 5;

  return (
    <AbsoluteFill>
      <Backdrop
        backgroundImage={storyBackgroundImage}
        theme={theme}
        topVignetteOpacity={0.28}
      />

      <AbsoluteFill
        style={{
          padding: '84px 56px 76px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Editorial Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 14,
            }}
          >
            <span
              style={{
                width: 44,
                height: 1.5,
                backgroundColor: theme.accentColor,
                opacity: 0.45,
              }}
            />
            <span
              style={{
                fontFamily: fonts.body,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: theme.accentColor,
              }}
            >
              {eyebrow}
            </span>
            <span
              style={{
                width: 44,
                height: 1.5,
                backgroundColor: theme.accentColor,
                opacity: 0.45,
              }}
            />
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: fonts.display,
              fontSize: headlineAccent ? 82 : 88,
              fontWeight: 600,
              lineHeight: 0.96,
              letterSpacing: '-0.015em',
              color: theme.inkColor,
            }}
          >
            {headline}
            {headlineAccent ? (
              <>
                <br />
                <span style={{ fontStyle: 'italic', fontWeight: 600 }}>
                  {headlineAccent}
                </span>
              </>
            ) : null}
          </h1>

          <p
            style={{
              margin: '16px 0 0',
              fontFamily: fonts.body,
              fontSize: 24,
              fontWeight: 500,
              color: theme.mutedColor,
              letterSpacing: '0.01em',
            }}
          >
            {subheadline}
          </p>
        </div>

        {/* Dynamic Product Grid */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            margin: '32px 0 34px',
            display: 'grid',
            gridTemplateColumns: isSingle || isTwo ? '1fr' : 'repeat(2, 1fr)',
            gridTemplateRows: isSingle
              ? '1fr'
              : isTwo || count === 4
              ? 'repeat(2, 1fr)'
              : isThree
              ? '1.1fr 1fr'
              : 'repeat(3, 1fr)',
            gap: isCompactGrid ? 22 : 28,
          }}
        >
          {visibleProducts.map((product, index) => (
            <div
              key={product.id}
              style={{
                gridColumn: isThree && index === 0 ? 'span 2' : undefined,
                minHeight: 0,
              }}
            >
              <StoryCard
                product={product}
                props={props}
                compact={isCompactGrid}
              />
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <CtaPill
            text={ctaText}
            backgroundColor={theme.accentColor}
            textColor={theme.badgeTextColor}
            size="compact"
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
