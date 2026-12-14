export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_DURATION_IN_FRAMES = 808;

/** Reference coordinates were measured at 1024x576; multiply by 1.875 for 1920x1080 */
export const SCALE = 1.875;
export const s = (val: number) => val * SCALE;

export const COLORS = {
  goldDark: '#051F20',
  goldMid: '#165039',
  goldBright: '#20836F',
  goldGlow: '#DAF1DE',
  studioBg: '#051F20',
  white: '#FFFFFF',
  black: '#000000',
  cardDark: '#0B2D26',
  cardDarkEdge: '#051F20',
  cream: '#C8E2D6',
  blueFollow: '#20836F',
  blueMessage: '#165039',
  grayFollowing: '#C8E2D6',
  uberRed: '#20836F',
};

export interface PortfolioConfig {
  enableAudio: boolean;
  audioSrc: string;
  hookTopText: string;
  hookMainWord1: string;
  hookMainWord2: string;
  heroBadgeText: string;
  heroGreeting: string;
  heroRoles: [string, string, string];
  heroCtaText: string;
  portraitSrc: string;
  longFormTitle: string;
  longFormClips: [string, string];
  shortFormTitle: string;
  shortFormClips: [string, string];
  ugcTitle: string;
  ugcClip: string;
  motionGraphicsTitle: string;
  payflixGreeting: string;
  uberWords: [string, string, string];
  uberBrand: string;
  personalWorksTitle: string;
  personalClips: [string, string];
  closingLine1: string;
  closingLine2: string;
  socialHandle: string;
  socialName: string;
  socialStats: {
    posts: number;
    followers: number;
    following: number;
  };
  followLabel: string;
  followingLabel: string;
  messageLabel: string;
  outroHandle: string;
}

export const defaultPortfolioConfig: PortfolioConfig = {
  enableAudio: true,
  audioSrc: 'audio/soundtrack.m4a',
  hookTopText: 'Looking for a',
  hookMainWord1: 'Full-Stack',
  hookMainWord2: 'developer?',
  heroBadgeText: 'Building fast, modern digital products',
  heroGreeting: 'Hello, I\u2019m Waseem Akram',
  heroRoles: ['Full-Stack Developer', 'React Specialist', 'Problem Solver'],
  heroCtaText: 'Explore my work',
  portraitSrc: 'Confident Man in Black Blazer.png',
  longFormTitle: 'Fintech & SaaS',
  longFormClips: ['sites/monivo.mp4', 'sites/nortera.mp4'],
  shortFormTitle: 'Modern Web Apps',
  shortFormClips: [
    'sites/orvane.mp4',
    'sites/relayvo.mp4',
  ],
  ugcTitle: 'UGC Ads',
  ugcClip: 'clips/ugc-1.mp4',
  motionGraphicsTitle: 'Creative Studios',
  payflixGreeting: 'Modern web experiences',
  uberWords: ['Fast', 'Modern', 'Scalable'],
  uberBrand: 'Developer',
  personalWorksTitle: 'Selected Websites',
  personalClips: ['sites/veyra.mp4', 'sites/avenor.mp4'],
  closingLine1: 'Have a project in mind?',
  closingLine2: 'Let\u2019s bring your vision to life.',
  socialHandle: '@waseemakramdev',
  socialName: 'Waseem Akram',
  socialStats: {
    posts: 41,
    followers: 150,
    following: 67,
  },
  followLabel: 'Visit Site',
  followingLabel: 'Visit Site',
  messageLabel: 'Contact Me',
  outroHandle: 'waseemakram.dev',
};

