import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

export const DISPLAY_FONT = 'Reference Anton';
export const BODY_FONT = 'Reference Inter';

// Keep preview and export typography identical, without network requests.
if (typeof document !== 'undefined') {
  const handle = delayRender('Loading local typography');
  Promise.all([
    new FontFace(DISPLAY_FONT, `url("${staticFile('fonts/Anton-Regular.ttf')}")`, {weight: '400'}),
    new FontFace(BODY_FONT, `url("${staticFile('fonts/Inter-Variable.ttf')}")`, {weight: '100 900'}),
  ].map(async (font) => {
    const loaded = await font.load();
    (document.fonts as FontFaceSet & {add: (face: FontFace) => void}).add(loaded);
  }))
    .then(() => continueRender(handle)).catch(cancelRender);
}
