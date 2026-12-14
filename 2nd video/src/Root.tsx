import React from 'react';
import { Composition, Folder } from 'remotion';
import { BODY_FONT, frunchyFontFace } from './config/fonts';
import {
  defaultPortfolioConfig,
  VIDEO_DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './config/portfolioConfig';
import { VideoPortfolio } from './VideoPortfolio';
import { Scene1HookIntro } from './scenes/Scene1HookIntro';
import { Scene2HeroProfile } from './scenes/Scene2HeroProfile';
import { Scene3ShortForm } from './scenes/Scene3ShortForm';
import { Scene4MotionGraphics } from './scenes/Scene4MotionGraphics';
import { Scene5PersonalWorks } from './scenes/Scene5PersonalWorks';
import { Scene6ClosingCTA } from './scenes/Scene6ClosingCTA';
import { Scene7SocialCard } from './scenes/Scene7SocialCard';
import { StudioBackdrop } from './components/StudioBackdrop';
import { GoldBackdrop } from './components/GoldBackdrop';

const fontFamily = BODY_FONT;

const CompScene1: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <Scene1HookIntro config={defaultPortfolioConfig} fontFamily={fontFamily} />
  </>
);
const CompScene2: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <Scene2HeroProfile config={defaultPortfolioConfig} fontFamily={fontFamily} />
  </>
);
const CompScene3: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <StudioBackdrop />
    <Scene4MotionGraphics
      config={defaultPortfolioConfig}
      fontFamily={fontFamily}
    />
  </>
);
const CompScene4: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <StudioBackdrop />
    <Scene5PersonalWorks
      config={defaultPortfolioConfig}
      fontFamily={fontFamily}
    />
  </>
);
const CompScene5: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <StudioBackdrop />
    <Scene3ShortForm config={defaultPortfolioConfig} fontFamily={fontFamily} />
  </>
);
const CompScene6: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <GoldBackdrop />
    <Scene6ClosingCTA config={defaultPortfolioConfig} fontFamily={fontFamily} />
  </>
);
const CompScene7: React.FC = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: frunchyFontFace }} />
    <GoldBackdrop />
    <Scene7SocialCard config={defaultPortfolioConfig} fontFamily={fontFamily} />
  </>
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VideoPortfolio"
        component={VideoPortfolio}
        durationInFrames={VIDEO_DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultPortfolioConfig}
      />

      <Folder name="Scenes">
        <Composition
          id="01-HookIntro"
          component={CompScene1}
          durationInFrames={63}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="02-HeroProfile"
          component={CompScene2}
          durationInFrames={127}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="03-MotionDesign"
          component={CompScene3}
          durationInFrames={120}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="04-LongForm"
          component={CompScene4}
          durationInFrames={101}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="05-CartoonShorts"
          component={CompScene5}
          durationInFrames={76}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="06-ClosingCTA"
          component={CompScene6}
          durationInFrames={104}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="07-SocialCard"
          component={CompScene7}
          durationInFrames={230}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
      </Folder>
    </>
  );
};
