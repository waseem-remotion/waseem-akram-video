const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {spawn, execFileSync} = require('node:child_process');
const {chromium} = require('C:/Users/Addiztech/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const root = path.resolve('..');
const out = path.resolve('public/projects');
const framesRoot = path.resolve('inspection/site-frames');
fs.mkdirSync(out,{recursive:true});
fs.mkdirSync(framesRoot,{recursive:true});
const ffmpeg = execFileSync('powershell.exe',['-NoProfile','-Command',"(Get-ChildItem -Path \"$env:LOCALAPPDATA\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg*\" -Filter ffmpeg.exe -Recurse | Select-Object -First 1).FullName"],{encoding:'utf8',windowsHide:true}).trim();
const projects = [
 {id:'veyra',name:'VEYRA',folder:'veyra-app',port:3410},
 {id:'avenor',name:'AVENOR',folder:'avenor-app',port:3411},
 {id:'monivo',name:'MONIVO',folder:'monivo-app',port:3412},
 {id:'nortera',name:'NORTERA',folder:'nortera-app',port:3413},
 {id:'orvane',name:'ORVANE',folder:'orvane-app',port:3414},
 {id:'relayvo',name:'RELAYVO',folder:'relayvo-app',port:3415},
];
const sleep = ms => new Promise(r=>setTimeout(r,ms));
async function waitFor(url,child) {
 for(let i=0;i<100;i++) {
  if(child && child.exitCode !== null) throw new Error(`Preview server exited (${child.exitCode})`);
  try {const r=await fetch(url,{signal:AbortSignal.timeout(1500)}); if(r.ok) return;} catch {}
  await sleep(400);
 }
 throw new Error(`Preview not ready: ${url}`);
}
async function capture(browser,project) {
 const isToms = project.id==='waseem';
 const viewport = isToms ? {width:1440,height:1000} : {width:project.id==='vertora'?800:720,height:1040};
 const context = await browser.newContext({viewport,deviceScaleFactor:1});
 const page = await context.newPage();
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 try {
  await page.goto(`http://localhost:${project.port}`,{waitUntil:'domcontentloaded',timeout:90000});
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(5000);
  await page.addStyleTag({content:'nextjs-portal{display:none!important} html{scroll-behavior:auto!important}'});
  const title=await page.title();
  if((await page.locator('body').innerText()).length<50) throw new Error(`${project.id}: empty landing page`);
  await page.screenshot({path:path.join(out,`${project.id}-poster.jpg`),type:'jpeg',quality:92});
  let hire = null;
  if(isToms) {
    hire=await page.locator('.navbar-hire').boundingBox();
    if(!hire) throw new Error('HIRE ME is not visible');
    await page.evaluate(()=>{
      document.addEventListener('click',e=>{if(e.target.closest('a[href^="mailto:"]')) e.preventDefault()},true);
      const cursor=document.createElement('div'); cursor.id='capture-cursor';
      cursor.innerHTML='<svg viewBox="0 0 32 40" width="35" height="44"><path d="M3 2 L29 24 L18 25 L23 36 L16 39 L11 27 L3 34Z" fill="white" stroke="#10251e" stroke-width="2"/></svg>';
      Object.assign(cursor.style,{position:'fixed',left:'720px',top:'740px',zIndex:'2147483647',pointerEvents:'none',transformOrigin:'0 0'});document.body.append(cursor);
    });
  }
  const frameDir=path.join(framesRoot,project.id);fs.mkdirSync(frameDir,{recursive:true});
  const count=isToms?80:70;
  const maxScroll=await page.evaluate(()=>Math.min(1800,Math.max(0,document.documentElement.scrollHeight-innerHeight)));
  const scrollPositions=[];
  for(let frame=0;frame<count;frame++) {
    const start=Date.now();
    if(isToms) {
      const p=Math.max(0,Math.min(1,(frame-12)/28)); const eased=1-Math.pow(1-p,3);
      const x=720+(hire.x+hire.width*.55-720)*eased;
      const y=740+(hire.y+hire.height*.55-740)*eased;
      await page.mouse.move(x,y);
      await page.evaluate(({x,y,pressed})=>{const c=document.getElementById('capture-cursor');c.style.left=x+'px';c.style.top=y+'px';c.style.transform=pressed?'scale(.82)':'scale(1)'},{x,y,pressed:frame>=45&&frame<49});
      if(frame===45) await page.locator('.navbar-hire').click({noWaitAfter:true});
    } else {
      const p=Math.max(0,Math.min(1,(frame-9)/54));
      const eased=p*p*(3-2*p);
      await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),maxScroll*eased);
    }
    if(frame%10===0) scrollPositions.push(await page.evaluate(()=>scrollY));
    await page.screenshot({path:path.join(frameDir,String(frame).padStart(4,'0')+'.jpg'),type:'jpeg',quality:86,timeout:30000});
    await sleep(Math.max(0,50-(Date.now()-start)));
  }
  execFileSync(ffmpeg,['-hide_banner','-loglevel','error','-framerate','20','-i',path.join(frameDir,'%04d.jpg'),'-vf','fps=30','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','-an','-y',path.join(out,project.id+'.mp4')],{windowsHide:true});
  const metadata={id:project.id,name:project.name,source:project.folder,title,viewport,duration:count/20,scrollPositions,hire,href:isToms?await page.locator('.navbar-hire').getAttribute('href'):null,errors};
  fs.writeFileSync(path.join(out,project.id+'.json'),JSON.stringify(metadata,null,2));
  console.log('CAPTURED '+JSON.stringify(metadata));
 } finally {await context.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try {
  const selected=process.argv.slice(2);
  if(!selected.length||selected.includes('waseem')) await capture(browser,{id:'waseem',name:'Waseem Akram',folder:'toms-app',port:3006});
  for(const project of projects) {
    if(selected.length&&!selected.includes(project.id))continue;
    let child,server;
    try {
      if(project.static) {
        server=http.createServer((req,res)=>{
          let file=path.join(root,project.folder,decodeURIComponent(req.url.split('?')[0]));
          if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
          try{const ext=path.extname(file);res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'})[ext]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{res.statusCode=404;res.end('Not found')}
        }); await new Promise(r=>server.listen(project.port,'127.0.0.1',r));
      } else {
        const log=fs.openSync(path.resolve(`inspection/${project.id}-preview.log`),'w');
        child=spawn(process.execPath,[path.join(root,project.folder,'node_modules/next/dist/bin/next'),'dev','--port',String(project.port)],{cwd:path.join(root,project.folder),windowsHide:true,stdio:['ignore',log,log]});
        fs.closeSync(log);
      }
      await waitFor(`http://localhost:${project.port}`,child);
      await capture(browser,project);
    } finally {
      if(child&&child.exitCode===null)execFileSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,stdio:'ignore'});
      if(server)await new Promise(r=>server.close(r));
    }
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
