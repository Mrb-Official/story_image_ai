import React from 'react';
import { AbsoluteFill, Img } from 'remotion';
import { resolveAssetUrl, ThemeConfig } from '../types';

interface BackdropProps {
  backgroundImage?: string;
  theme: ThemeConfig;
  scale?: number;
  topVignetteOpacity?: number;
}

export const Backdrop: React.FC<BackdropProps> = ({
  backgroundImage,
  theme,
  scale = 1,
  topVignetteOpacity = 0.24,
}) => {
  const imageUrl = resolveAssetUrl(backgroundImage);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bgColor,
        overflow: 'hidden',
      }}
    >
      {imageUrl ? (
        <Img
          src={imageUrl}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            transformOrigin: '50% 40%',
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 25% 15%, ${theme.surfaceColor} 0%, ${theme.bgColor} 70%)`,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(252, 249, 245, ${topVignetteOpacity}) 0%, rgba(252, 249, 245, 0.04) 38%, rgba(35, 28, 22, 0.06) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
