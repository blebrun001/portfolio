const { chromium } = require('@playwright/test');
const { spawn } = require('child_process');
const assert = require('assert');
(async () => {
 const server=spawn('python3',['-m','http.server','8765','--directory','_site'],{stdio:'ignore'});
 let browser;
 try {
  await new Promise(resolve=>setTimeout(resolve,700));
  browser=await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH,headless:true} : {headless:true});
  const page=await browser.newPage();
  const errors=[]; page.on('pageerror', e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8765/');
  await page.locator('#open-language').click(); await page.locator('[data-language="fr"]').click();
  assert.equal(await page.locator('#open-about').textContent(),'À propos');
  await page.locator('#open-contact').click(); assert(await page.locator('#contact-dialog').evaluate(e=>e.open)); await page.locator('#contact-dialog .contact-close').click();
  await page.locator('.artwork').click(); await page.mouse.click(100, 300);
  await page.locator('.portfolio-categories button').first().click();
  assert(await page.locator('#category-gallery').evaluate(e=>e.open));
  await page.keyboard.press('Escape');
  assert.deepEqual(errors,[]);
  const nojs=await browser.newContext({javaScriptEnabled:false}); const plain=await nojs.newPage();
  await plain.goto('http://127.0.0.1:8765/portfolio/categories/infographics.html');
  assert(await plain.locator('.category-intro').isVisible()); assert(await plain.locator('.category-gallery figure').first().isVisible());
  await nojs.close(); console.log('Browser navigation, language, contact and JavaScript-disabled category passed.');
 } finally { if(browser) await browser.close(); server.kill(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
