import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {KineticText} from '../components/KineticText';
import {DeveloperWorkbench} from '../components/DeveloperWorkbench';
import {introWords} from '../timing';

export const Scene1_Intro: React.FC = () => <AbsoluteFill style={{background: brand.pine}}>
  <DeveloperWorkbench closeUp/>
  {introWords.map((word) => <Sequence key={word.from} from={word.from} durationInFrames={word.to-word.from+1}>
    <KineticText text={word.text} fontSize={word.size} color={word.highlight ? brand.mint : brand.softMint} glow={word.highlight} top={500} style={{lineHeight: 0.96}}/>
  </Sequence>)}
</AbsoluteFill>;
