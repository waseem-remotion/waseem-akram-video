import {brand} from './theme';
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {VideoProps} from './types';
import {BODY_FONT} from './fonts';
import {CenterExpand} from './components/CenterExpand';
import {timing} from './timing';
import {Scene1_Intro} from './scenes/Scene1_Intro';
import {Scene2_OrbitIcons} from './scenes/Scene2_OrbitIcons';
import {Scene3_PhoneGrid} from './scenes/Scene3_PhoneGrid';
import {Scene4_WebsiteSearch} from './scenes/Scene4_WebsiteSearch';
import {Scene5_Development} from './scenes/Scene5_Development';
import {Scene6_Outro} from './scenes/Scene6_Outro';

// Exact intro cues and click-driven transitions share a 30fps master timeline.
export const MainComposition: React.FC<VideoProps> = ({
  websiteUrl = 'waseemakram.dev', instagramHandle = 'WASEEMAKRAM.DEV',
}) => <AbsoluteFill style={{background: brand.pine, overflow: 'hidden', fontFamily: BODY_FONT}}>
  <Audio src={staticFile('audio.mp3')} volume={1}/>
  <Sequence from={0} durationInFrames={timing.introEnd} style={{zIndex:0}}><Scene1_Intro/></Sequence>
  <Sequence from={timing.introEnd} durationInFrames={186-timing.introEnd} style={{zIndex:1}}><Scene2_OrbitIcons/></Sequence>
  <Sequence from={173} durationInFrames={95} style={{zIndex:2}}><CenterExpand><Scene3_PhoneGrid/></CenterExpand></Sequence>
  <Sequence from={timing.searchStart} durationInFrames={timing.developmentStart+timing.clickTransition+1-timing.searchStart} style={{zIndex:3}}><CenterExpand><Scene4_WebsiteSearch url={websiteUrl}/></CenterExpand></Sequence>
  <Sequence from={timing.developmentStart} durationInFrames={timing.outroStart-timing.developmentStart} style={{zIndex:4}}><CenterExpand duration={timing.clickTransition}><Scene5_Development/></CenterExpand></Sequence>
  <Sequence from={510} durationInFrames={162} style={{zIndex:5}}><Scene6_Outro handle={instagramHandle}/></Sequence>
</AbsoluteFill>;
