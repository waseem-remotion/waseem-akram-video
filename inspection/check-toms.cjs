const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('C:/Users/Addiztech/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async () => {
 const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 try {
 const page = await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 await page.goto('http://localhost:3006',{waitUntil:'domcontentloaded',timeout:60000});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(5000);
 await page.screenshot({path:'inspection/toms-live.png'});
 console.log(JSON.stringify({title:await page.title(),hire:await page.locator('.navbar-hire').boundingBox(),href:await page.locator('.navbar-hire').getAttribute('href'),text:(await page.locator('body').innerText()).slice(0,700)},null,2));
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
