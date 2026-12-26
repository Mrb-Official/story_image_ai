import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Backdrop } from '../components/Backdrop';
import { CtaPill, DiscountBadge, PriceRow } from '../components/PriceDisplay';
import {
  FONT_PAIRINGS,
  getCatalogSummary,
  ProductItem,
  resolveAssetUrl,
  StudioProps,
} from '../types';

const StoryProgressBar: React.FC<{
  totalSegments: number;
  activeSegment: number;
  segmentProgress: number;
  inkColor: string;
}> = ({ totalSegments, activeSegment, segmentProgress, inkColor }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 52,
        left: 56,
        right: 56,
        display: 'flex',
        gap: 10,
        zIndex: 20,
      }}
    >
      {Array.from({ length: totalSegments }).map((_, idx) => {
        const fill =
          idx < activeSegment ? 1 : idx === activeSegment ? segmentProgress : 0;
        return (
          <div
            key={idx}
            style={{
              flex: 1,
              height: 5,
              borderRadius: 99,
              backgroundColor: 'rgba(35, 31, 32, 0.16)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.max(0, Math.min(1, fill)) * 100}%`,
                height: '100%',
                backgroundColor: inkColor,
                opacity: 0.78,
                borderRadius: 99,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

const IntroScene: React.FC<{ props: StudioProps; duration: number }> = ({
  props,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const {
    eyebrow,
    headline,
    headlineAccent,
    subheadline,
    theme,
    products,
    currencySymbol = '₹',
  } = props;
  const fonts = FONT_PAIRINGS[theme.fontPreset];
  const { maxDiscountPct } = getCatalogSummary(products, currencySymbol);

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });
  const exitOpacity = interpolate(
    frame,
    [duration - 8, duration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const previewItems = products.slice(0, 4);
  const fanAngles = [-7, -2.5, 2.5, 7];
  const fanOffsets = [-240, -80, 80, 240];

  const dynamicSub =
    subheadline ||
    (maxDiscountPct > 0
      ? `${products.length} Curated Styles · Up to ${maxDiscountPct}% Off`
      : `${products.length} Curated Styles`);

  return (
    <AbsoluteFill
      style={{
        padding: '130px 64px 96px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: exitOpacity,
      }}
    >
      <div
        style={{
          marginTop: 150,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `translateY(${interpolate(enter, [0, 1], [44, 0])}px)`,
          opacity: interpolate(enter, [0, 0.5, 1], [0, 0.85, 1]),
        }}
      >
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: theme.accentColor,
            marginBottom: 24,
          }}
        >
          {eyebrow}
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: fonts.display,
            fontSize: 108,
            fontWeight: 600,
            lineHeight: 0.96,
            letterSpacing: '-0.02em',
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

        <div
          style={{
            width: interpolate(enter, [0, 1], [0, 128]),
            height: 2,
            backgroundColor: theme.accentColor,
            opacity: 0.5,
            margin: '34px 0 28px',
          }}
        />

        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 28,
            fontWeight: 600,
            color: theme.inkColor,
            backgroundColor: 'rgba(252, 249, 245, 0.88)',
            border: '1px solid rgba(35, 31, 32, 0.08)',
            borderRadius: 999,
            padding: '14px 34px',
            boxShadow: '0 12px 30px rgba(35, 28, 22, 0.08)',
          }}
        >
          {dynamicSub}
        </div>
      </div>

      {/* Fanned mini lookbook cards */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 520,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
        }}
      >
        {previewItems.map((item, idx) => {
          const cardSpring = spring({
            frame: Math.max(0, frame - idx * 3),
            fps,
            config: { damping: 15, stiffness: 115 },
          });
          const angle =
            previewItems.length === 1
              ? 0
              : fanAngles[idx] ?? (idx - (previewItems.length - 1) / 2) * 5;
          const offsetX =
            previewItems.length === 1
              ? 0
              : fanOffsets[idx] ??
                (idx - (previewItems.length - 1) / 2) * 145;
          const url = resolveAssetUrl(item.image);
          return (
            <div
              key={item.id}
              style={{
                position: 'absolute',
                width: 280,
                height: 390,
                borderRadius: 24,
                padding: 8,
                backgroundColor: theme.surfaceColor,
                boxShadow: '0 22px 48px rgba(32, 24, 18, 0.16)',
                border: '1px solid rgba(35, 31, 32, 0.08)',
                transform: `translateX(${offsetX}px) translateY(${interpolate(
                  cardSpring,
                  [0, 1],
                  [90, Math.abs(angle) * 2.5]
                )}px) rotate(${angle}deg) scale(${interpolate(
                  cardSpring,
                  [0, 1],
                  [0.88, 1]
                )})`,
                opacity: interpolate(cardSpring, [0, 0.6, 1], [0, 0.9, 1]),
                zIndex: idx + 1,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 18,
                  overflow: 'hidden',
                }}
              >
                {url ? (
                  <Img
                    src={url}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: `50% ${item.focalY ?? 12}%`,
                    }}
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ProductScene: React.FC<{
  product: ProductItem;
  index: number;
  total: number;
  props: StudioProps;
  duration: number;
}> = ({ product, index, total, props, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { eyebrow, theme, currencySymbol = '₹' } = props;
  const fonts = FONT_PAIRINGS[theme.fontPreset];
  const cardAccent = product.accentColor || theme.accentColor;
  const imageUrl = resolveAssetUrl(product.image);

  const cardEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.85 },
  });
  const badgePop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const infoEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 125 },
  });

  const exitOpacity = interpolate(
    frame,
    [duration - 7, duration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const kenBurnsScale = interpolate(frame, [0, duration], [1.0, 1.055], {
    extrapolateRight: 'clamp',
  });

  const indexLabel = `${String(index + 1).padStart(2, '0')} / ${String(
    total
  ).padStart(2, '0')}`;

  return (
    <AbsoluteFill
      style={{
        padding: '92px 64px 72px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: exitOpacity,
      }}
    >
      {/* Top counter + eyebrow */}
      <div
        style={{
          width: '100%',
          maxWidth: 836,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: interpolate(cardEnter, [0, 1], [0, 1]),
        }}
      >
        <span
          style={{
            fontFamily: fonts.body,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: theme.mutedColor,
          }}
        >
          {eyebrow}
        </span>
        <span
          style={{
            fontFamily: fonts.body,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: theme.inkColor,
            backgroundColor: 'rgba(252, 249, 245, 0.85)',
            border: '1px solid rgba(35, 31, 32, 0.08)',
            padding: '8px 20px',
            borderRadius: 999,
          }}
        >
          {indexLabel}
        </span>
      </div>

      {/* Main Untouched Product Photo Card */}
      <div
        style={{
          position: 'relative',
          width: 820,
          height: 1120,
          borderRadius: 34,
          padding: 12,
          backgroundColor: theme.surfaceColor,
          border: '1px solid rgba(35, 31, 32, 0.08)',
          boxShadow: '0 28px 66px rgba(32, 24, 18, 0.16)',
          transform: `translateY(${interpolate(
            cardEnter,
            [0, 1],
            [38, 0]
          )}px) scale(${interpolate(cardEnter, [0, 1], [0.95, 1])})`,
          opacity: interpolate(cardEnter, [0, 0.45, 1], [0, 0.85, 1]),
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 24,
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
                objectPosition: `50% ${product.focalY ?? 10}%`,
                transform: `scale(${kenBurnsScale})`,
                transformOrigin: '50% 30%',
              }}
            />
          ) : null}
        </div>

        <div
          style={{
            position: 'absolute',
            top: 34,
            right: 34,
          }}
        >
          <DiscountBadge
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            backgroundColor={cardAccent}
            textColor={theme.badgeTextColor}
            size="hero"
            scale={interpolate(badgePop, [0, 1], [0.7, 1])}
          />
        </div>
      </div>

      {/* Product Info Plaque */}
      <div
        style={{
          width: 860,
          backgroundColor: 'rgba(252, 249, 245, 0.96)',
          borderRadius: 28,
          padding: '28px 38px 30px',
          border: '1px solid rgba(35, 31, 32, 0.08)',
          boxShadow: '0 20px 50px rgba(32, 24, 18, 0.12)',
          transform: `translateY(${interpolate(
            infoEnter,
            [0, 1],
            [32, 0]
          )}px)`,
          opacity: interpolate(infoEnter, [0, 0.5, 1], [0, 0.85, 1]),
        }}
      >
        <div
          style={{
            width: 52,
            height: 5,
            borderRadius: 99,
            backgroundColor: cardAccent,
            marginBottom: 16,
          }}
        />
        <div
          style={{
            fontFamily: fonts.body,
            fontSize: 35,
            fontWeight: 700,
            lineHeight: 1.24,
            color: theme.inkColor,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.title}
        </div>
        <div
          style={{
            marginTop: 18,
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
            size="hero"
          />
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: cardAccent,
              boxShadow: '0 0 0 5px rgba(35, 31, 32, 0.07)',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ClosingScene: React.FC<{ props: StudioProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const {
    closingHeadline = 'Elevate Your Evenings',
    ctaText,
    theme,
    products,
    currencySymbol = '₹',
  } = props;
  const fonts = FONT_PAIRINGS[theme.fontPreset];
  const { minPriceFormatted, maxDiscountPct } = getCatalogSummary(
    products,
    currencySymbol
  );

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const ctaSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const ctaPulse =
    1 + 0.028 * Math.sin(interpolate(frame, [20, 56], [0, Math.PI * 2], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }));

  const gallery = products.slice(0, 4);
  const cols = gallery.length <= 2 ? gallery.length : 2;
  const summaryParts = [
    `${products.length} Style${products.length === 1 ? '' : 's'}`,
    minPriceFormatted ? `From ${minPriceFormatted}` : '',
    maxDiscountPct > 0 ? `Up to ${maxDiscountPct}% Off` : '',
  ].filter(Boolean);

  return (
    <AbsoluteFill
      style={{
        padding: '116px 64px 104px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Mini Collection Mosaic */}
      <div
        style={{
          width: 780,
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 22,
          marginTop: 18,
        }}
      >
        {gallery.map((item, idx) => {
          const itemSpring = spring({
            frame: Math.max(0, frame - idx * 3),
            fps,
            config: { damping: 15, stiffness: 125 },
          });
          const url = resolveAssetUrl(item.image);
          return (
            <div
              key={item.id}
              style={{
                height: gallery.length <= 2 ? 520 : 410,
                borderRadius: 24,
                padding: 8,
                backgroundColor: theme.surfaceColor,
                border: '1px solid rgba(35, 31, 32, 0.08)',
                boxShadow: '0 20px 44px rgba(32, 24, 18, 0.14)',
                transform: `translateY(${interpolate(
                  itemSpring,
                  [0, 1],
                  [32, 0]
                )}px) scale(${interpolate(itemSpring, [0, 1], [0.92, 1])})`,
                opacity: interpolate(itemSpring, [0, 0.5, 1], [0, 0.85, 1]),
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 18,
                  overflow: 'hidden',
                }}
              >
                {url ? (
                  <Img
                    src={url}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: `50% ${item.focalY ?? 12}%`,
                    }}
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {/* Closing Headline + CTA */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 24,
          transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
          opacity: interpolate(enter, [0, 0.5, 1], [0, 0.85, 1]),
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: fonts.display,
            fontSize: 80,
            fontWeight: 600,
            fontStyle: 'italic',
            lineHeight: 1.0,
            color: theme.inkColor,
          }}
        >
          {closingHeadline}
        </h2>

        <p
          style={{
            margin: 0,
            fontFamily: fonts.body,
            fontSize: 25,
            fontWeight: 600,
            color: theme.mutedColor,
            letterSpacing: '0.02em',
          }}
        >
          {summaryParts.join(' · ')}
        </p>

        <div style={{ marginTop: 10 }}>
          <CtaPill
            text={ctaText}
            backgroundColor={theme.accentColor}
            textColor={theme.badgeTextColor}
            size="hero"
            scale={interpolate(ctaSpring, [0, 1], [0.85, 1]) * ctaPulse}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Showcase: React.FC<StudioProps> = (props) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const {
    spotlightBackgroundImage,
    storyBackgroundImage,
    theme,
    products,
    introFrames = 45,
    productFrames = 75,
    outroFrames = 60,
  } = props;

  const visibleProducts = products.slice(0, 6);
  const totalSegments = 1 + visibleProducts.length + 1;

  // Determine active segment + progress for top IG story bar
  let activeSegment = 0;
  let segmentProgress = 0;
  if (frame < introFrames) {
    activeSegment = 0;
    segmentProgress = frame / Math.max(1, introFrames);
  } else if (frame < introFrames + visibleProducts.length * productFrames) {
    const productOffset = frame - introFrames;
    const productIndex = Math.floor(productOffset / productFrames);
    activeSegment = 1 + productIndex;
    segmentProgress = (productOffset % productFrames) / Math.max(1, productFrames);
  } else {
    activeSegment = totalSegments - 1;
    const outroOffset =
      frame - (introFrames + visibleProducts.length * productFrames);
    segmentProgress = outroOffset / Math.max(1, outroFrames);
  }

  const ambientBgScale = interpolate(frame, [0, durationInFrames], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Backdrop
        backgroundImage={spotlightBackgroundImage || storyBackgroundImage}
        theme={theme}
        scale={ambientBgScale}
        topVignetteOpacity={0.2}
      />

      <StoryProgressBar
        totalSegments={totalSegments}
        activeSegment={activeSegment}
        segmentProgress={segmentProgress}
        inkColor={theme.inkColor}
      />

      <Sequence from={0} durationInFrames={introFrames}>
        <IntroScene props={props} duration={introFrames} />
      </Sequence>

      {visibleProducts.map((product, idx) => (
        <Sequence
          key={product.id}
          from={introFrames + idx * productFrames}
          durationInFrames={productFrames}
        >
          <ProductScene
            product={product}
            index={idx}
            total={visibleProducts.length}
            props={props}
            duration={productFrames}
          />
        </Sequence>
      ))}

      <Sequence
        from={introFrames + visibleProducts.length * productFrames}
        durationInFrames={outroFrames}
      >
        <ClosingScene props={props} />
      </Sequence>
    </AbsoluteFill>
  );
};
