const fs=require('node:fs');const path=require('node:path');const http=require('node:http');const {execFileSync}=require('node:child_process');
const {chromium}=require('C:/Users/Addiztech/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const root=path.resolve('../html section/vertora-hero');const output=path.resolve('public/projects');
const ff=execFileSync('powershell.exe',['-NoProfile','-Command',"(Get-ChildItem -Path \"$env:LOCALAPPDATA\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg*\" -Filter ffmpeg.exe -Recurse | Select-Object -First 1).FullName"],{encoding:'utf8',windowsHide:true}).trim();
const server=http.createServer((req,res)=>{let file=path.join(root,decodeURIComponent(req.url.split('?')[0]));if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');try{res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'})[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{res.statusCode=404;res.end();}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});try{
 for(const [device,width,height] of [['desktop',1440,1000],['tablet',820,1180],['mobile',390,844]]){
  if(process.argv.length>2&&!process.argv.slice(2).includes(device))continue;
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(500);
  const animationCount=await page.evaluate(async()=>{await Promise.allSettled([...document.images].map(img=>img.decode()));window.__openingAnimations=document.getAnimations();window.__openingAnimations.forEach(a=>{a.pause();a.currentTime=0;});return window.__openingAnimations.length;});
  if(animationCount<10)throw new Error('Opening animations are not ready');
  const prefix='vertora-opening-'+device;const frames=path.resolve('inspection/site-frames',prefix);fs.mkdirSync(frames,{recursive:true});
  await page.screenshot({path:path.join(output,prefix+'-poster.jpg'),type:'jpeg',quality:94});
  const bounds=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,title:document.querySelector('h1')?.innerText}));
  for(let i=0;i<90;i++){await page.evaluate(time=>window.__openingAnimations.forEach(a=>{a.pause();a.currentTime=time;}),i/30*1000);await page.screenshot({path:path.join(frames,String(i).padStart(4,'0')+'.jpg'),type:'jpeg',quality:88});}
  execFileSync(ff,['-hide_banner','-loglevel','error','-framerate','30','-i',path.join(frames,'%04d.jpg'),'-vf','fps=30','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-an','-y',path.join(output,prefix+'.mp4')],{windowsHide:true});
  const metadata={source:'html section/vertora-hero',viewport:{width,height},duration:3,animationStartMs:0,animationCount,bounds,errors};fs.writeFileSync(path.join(output,prefix+'.json'),JSON.stringify(metadata,null,2));console.log('CAPTURED '+prefix+' '+JSON.stringify(metadata));await page.close();
 }
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
