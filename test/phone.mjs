import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({channel:'chrome'});
const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
const errors = [];
page.on('pageerror', error => {console.error(error.message); errors.push(error.message)});
page.on('response', response => {if(response.status() >= 400) console.error(response.status(),response.url())});
page.setDefaultTimeout(5000);
const output = '.qa/screens';
mkdirSync(output,{recursive:true});
try {
  await page.goto('http://localhost:8767/app/');
  const ready = async route => {
    await page.waitForSelector(`#phone[data-ready="${route}"]`);
    await page.waitForTimeout(180);
    await page.screenshot({path:`${output}/${route.slice(2).replaceAll('/','-')}.jpg`,quality:82});
    console.log(route);
  };
  for(const tab of ['Explore','Saved','Progress','Search','Library']) {
    if(tab !== 'Explore') await page.locator(`#tabs [href="#/${tab}"]`).tap();
    await ready('#/'+tab);
  }
  const routes = [...new Set([...readFileSync('app/SCREENS.md','utf8').matchAll(/#\/[\w/-]+/g)].map(match=>match[0]))];
  for (const route of routes) {
    await page.locator(`#phone [href="${route}"]`).first().tap();
    await ready(route);
    await page.locator('#tabs [href="#/Library"]').tap();
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close()}
