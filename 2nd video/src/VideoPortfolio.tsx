import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/BeVietnamPro';
import { GoldBackdrop } from './components/GoldBackdrop';
import { StudioBackdrop } from './components/StudioBackdrop';
import {
  defaultPortfolioConfig,
  PortfolioConfig,
} from './config/portfolioConfig';
import { Scene1HookIntro } from './scenes/Scene1HookIntro';
import { Scene2HeroProfile } from './scenes/Scene2HeroProfile';
import { Scene3ShortForm } from './scenes/Scene3ShortForm';
import { Scene4MotionGraphics } from './scenes/Scene4MotionGraphics';
import { Scene5PersonalWorks } from './scenes/Scene5PersonalWorks';
import { Scene6ClosingCTA } from './scenes/Scene6ClosingCTA';
import { Scene7SocialCard } from './scenes/Scene7SocialCard';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

import { frunchyFontFace, HEADING_FONT } from './config/fonts';

export type VideoPortfolioProps = Partial<PortfolioConfig>;

const StudioBackdropFadeIn: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ backgroundColor: '#051F20' }}>
      <AbsoluteFill style={{ opacity }}>
        <StudioBackdrop />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const VideoPortfolio: React.FC<VideoPortfolioProps> = (props) => {
  const config: PortfolioConfig = {
    ...defaultPortfolioConfig,
    ...props,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {/* Load Frunchy Sage @font-face */}
      <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />

      {/* Synced soundtrack + SFX */}
      {config.enableAudio && <Audio src={staticFile(config.audioSrc)} />}

      {/* Scene 1: Hook Intro (F0..F62) */}
      <Sequence from={0} durationInFrames={63} name="01 - Hook Intro">
        <Scene1HookIntro config={config} fontFamily={fontFamily} />
      </Sequence>

      {/* Scene 2: Hero Profile Card (F59..F185) */}
      <Sequence from={59} durationInFrames={127} name="02 - Hero Profile">
        <Scene2HeroProfile config={config} fontFamily={fontFamily} />
      </Sequence>

      {/* Continuous Studio Backdrop for Showcase Scenes (F185..F473) */}
      <Sequence from={185} durationInFrames={289} name="Studio Backdrop">
        <StudioBackdropFadeIn />
      </Sequence>

      {/* Continuous Gold Gradient Backdrop for Closing & Outro (F474..F807) */}
      <Sequence from={474} durationInFrames={334} name="Gold Backdrop (Outro)">
        <GoldBackdrop />
      </Sequence>

      {/* Portfolio order: motion design, long-form, then two cartoon shorts. */}
      <Sequence from={185} durationInFrames={120} name="03 - Motion Design">
        <Scene4MotionGraphics config={config} fontFamily={fontFamily} />
      </Sequence>

      <Sequence from={303} durationInFrames={101} name="04 - Long Form Videos">
        <Scene5PersonalWorks config={config} fontFamily={fontFamily} />
      </Sequence>

      <Sequence from={402} durationInFrames={76} name="05 - Cartoon Shorts">
        <Scene3ShortForm config={config} fontFamily={fontFamily} />
      </Sequence>

      {/* Scene 6: Closing CTA Copy (F474..F577) */}
      <Sequence from={474} durationInFrames={104} name="06 - Closing CTA">
        <Scene6ClosingCTA config={config} fontFamily={fontFamily} />
      </Sequence>

      {/* Scene 7: Interactive Social Card & 3D Flip Outro (F578..F807) */}
      <Sequence from={578} durationInFrames={230} name="07 - Social Card Outro">
        <Scene7SocialCard config={config} fontFamily={fontFamily} />
      </Sequence>
    </AbsoluteFill>
  );
};
