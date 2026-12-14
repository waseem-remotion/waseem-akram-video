import { loadFont } from '@remotion/google-fonts/BeVietnamPro';
import { staticFile } from 'remotion';

// ── Be Vietnam Pro (body / UI text) ──────────────────────────
const { fontFamily: beVietnam } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

// ── Frunchy Sage (display headings) ──────────────────────────
// Loaded via @font-face in the FrunchyFontFace component below.
export const FRUNCHY_FAMILY = 'Frunchy Sage';

export const frunchyFontFace = `
@font-face {
  font-family: '${FRUNCHY_FAMILY}';
  src: url('${staticFile('fonts/frunchy-sage.otf')}') format('opentype');
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
`;

export const BODY_FONT = beVietnam;
export const HEADING_FONT = `'${FRUNCHY_FAMILY}', ${beVietnam}`;

