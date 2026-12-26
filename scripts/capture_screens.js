const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = 'c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/docs/research/screens';
const ARTIFACT_DIR = 'C:/Users/SHOURAYAVARDHAN/.gemini/antigravity/brain/f224bfef-7db5-49a0-afa5-43f946b23caf';

const SHOTS = [
  { name: 'cp1_mobile_375', width: 375, height: 812, fullPage: false },
  { name: 'cp1_mobile_375_full', width: 375, height: 812, fullPage: true },
  { name: 'cp1_mobile_390', width: 390, height: 844, fullPage: false },
  { name: 'cp1_tablet_768', width: 768, height: 1024, fullPage: false },
  { name: 'cp1_desktop_1280', width: 1280, height: 800, fullPage: false },
  { name: 'cp1_desktop_1920', width: 1920, height: 1080, fullPage: false },
];

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  console.log('Playwright Edge browser launched.');

  for (const shot of SHOTS) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: shot.width, height: shot.height });
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);

    const outPath = path.join(OUTPUT_DIR, `${shot.name}.png`);
    const artifactPath = path.join(ARTIFACT_DIR, `${shot.name}.png`);

    await page.screenshot({ path: outPath, fullPage: shot.fullPage });
    fs.copyFileSync(outPath, artifactPath);

    const stats = fs.statSync(outPath);
    console.log(`Saved ${shot.name}.png (${shot.width}x${shot.height}, full=${shot.fullPage}): ${(stats.size / 1024).toFixed(1)} KB`);
    await page.close();
  }

  await browser.close();
  console.log('All Playwright captures complete.');
})();
