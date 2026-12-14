const path = require('node:path');
const fs = require('node:fs');
const {bundle} = require('@remotion/bundler');
const {openBrowser, selectComposition, renderStill, renderMedia} = require('@remotion/renderer');
(async () => {
  const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), onProgress: () => {}});
  const browser = await openBrowser('chrome', {browserExecutable: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  try {
    const composition = await selectComposition({serveUrl, id: 'MainComposition', puppeteerInstance: browser});
    if (process.argv.includes('--video')) {
      let last = -1;
      const rangeArg = process.argv.find((arg) => arg.startsWith('--range='));
      const outputArg = process.argv.find((arg) => arg.startsWith('--output='));
      const scaleArg = process.argv.find((arg) => arg.startsWith('--scale='));
      const output = outputArg ? outputArg.slice(9) : 'out/waseem-developer.mp4';
      const frameRange = rangeArg ? rangeArg.slice(8).split(',').map(Number) : undefined;
      await renderMedia({serveUrl, composition, puppeteerInstance: browser, codec: 'h264', outputLocation: path.resolve(output), frameRange, scale: scaleArg ? Number(scaleArg.slice(8)) : 1, imageFormat: 'jpeg', jpegQuality: 90, crf: 18, concurrency: 2, onProgress: ({progress}) => {
        const stage = Math.floor(progress * 10);
        if (stage !== last) {last = stage; console.log(`Video ${stage * 10}%`);}
      }});
      console.log('Saved '+output);
    } else {
      const requestedFrames = process.argv.find((arg) => arg.startsWith('--frames='));
      const frames = requestedFrames ? requestedFrames.slice(9).split(',').map(Number) : [8,28,135,190,210,240,280,312,363,410,452,498,522,542,630];
      for (const frame of frames) {
        await renderStill({serveUrl, composition, puppeteerInstance: browser, frame, scale: 0.5, output: path.resolve(`out/review-${frame}.png`)});
        console.log(`Reviewed frame ${frame}`);
      }
    }
  } finally {await browser.close({silent: true});}
})().catch((error) => {console.error(error); process.exitCode = 1;});
