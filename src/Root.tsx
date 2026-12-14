import {brand} from './theme';
import React from "react";
import { Composition } from "remotion";
import { MainComposition } from "./MainComposition";
import { VideoProps } from "./types";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="MainComposition"
        component={MainComposition}
        durationInFrames={672} // 22.4 seconds at 30 fps
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          primaryColor: brand.emerald, // Waseem Akram brand emerald
          glowColor: `${brand.emerald}66`,
          creatorName: "WASEEM AKRAM",
          websiteUrl: "waseemakram.dev",
          instagramHandle: "WASEEMAKRAM.DEV",
        } satisfies VideoProps}
      />
    </>
  );
};

