import React from 'react';
import { CalculateMetadataFunction, Composition, Still } from 'remotion';
import './fonts';
import { Showcase } from './compositions/Showcase';
import { Story } from './compositions/Story';
import {
  JOB_1798254766134_PROPS,
  Job1798254766134Story,
} from './jobs/1798254766134/Story';
import { DEFAULT_THEME, StudioProps } from './types';

export const DEFAULT_PROPS: StudioProps = {
  eyebrow: 'LOUNGEWEAR EDIT',
  headline: 'Soft Nights,',
  headlineAccent: 'Slow Mornings',
  subheadline: 'Tencel & Cotton Nightsuit Sets',
  ctaText: 'Shop link in bio',
  closingHeadline: 'Made for Slow Mornings',
  currencySymbol: '₹',
  theme: DEFAULT_THEME,
  introFrames: 45,
  productFrames: 75,
  outroFrames: 60,
  products: [
    {
      id: 1,
      title: 'Sample Loungewear Set',
      price: '2299.00',
      compareAtPrice: '2499.00',
      image: '',
      accentColor: '#254A41',
    },
  ],
};

const calcShowcaseMetadata: CalculateMetadataFunction<StudioProps> = ({
  props,
}) => {
  const introFrames = props.introFrames ?? 45;
  const productFrames = props.productFrames ?? 75;
  const outroFrames = props.outroFrames ?? 60;
  const count = Math.min(props.products.length, 6);
  return {
    durationInFrames: introFrames + count * productFrames + outroFrames,
    fps: 30,
    width: 1080,
    height: 1920,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still
        id="Story"
        component={Story}
        width={1080}
        height={1920}
        defaultProps={DEFAULT_PROPS}
      />
      <Still
        id="Job1798254766134"
        component={Job1798254766134Story}
        width={1080}
        height={1920}
        defaultProps={JOB_1798254766134_PROPS}
      />
      <Composition
        id="Showcase"
        component={Showcase}
        width={1080}
        height={1920}
        fps={30}
        durationInFrames={180}
        defaultProps={DEFAULT_PROPS}
        calculateMetadata={calcShowcaseMetadata}
      />
    </>
  );
};
