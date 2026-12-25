const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

async function main() {
  const screensDir = path.resolve(__dirname, "../../docs/research/screens");
  if (!fs.existsSync(screensDir)) {
    fs.mkdirSync(screensDir, { recursive: true });
  }

  const browser = await chromium.launch({
    channel: "msedge",
    headless: true,
  });

  try {
    const context = await browser.newContext();

    // 1. Header at 1024px
    console.log("Capturing header at 1024px...");
    let page = await context.newPage();
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const header1024 = page.locator("header");
    await header1024.screenshot({
      path: path.join(screensDir, "header_1024.png"),
    });
    await page.close();

    // 2. Header at 1280px
    console.log("Capturing header at 1280px...");
    page = await context.newPage();
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const header1280 = page.locator("header");
    await header1280.screenshot({
      path: path.join(screensDir, "header_1280.png"),
    });
    await page.close();

    // 3. Header at 1920px
    console.log("Capturing header at 1920px...");
    page = await context.newPage();
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const header1920 = page.locator("header");
    await header1920.screenshot({
      path: path.join(screensDir, "header_1920.png"),
    });
    await page.close();

    // 4. Homepage tour cards at 1280px in USD
    console.log("Capturing tour cards in USD at 1280px...");
    page = await context.newPage();
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const usdBtn = page.locator('header button:has-text("USD")').first();
    await usdBtn.click();
    await page.waitForTimeout(300);
    const tourSectionUsd = page.locator("section:has(article)").first();
    await tourSectionUsd.screenshot({
      path: path.join(screensDir, "homepage_tour_cards_1280_usd.png"),
    });

    // 5. Homepage tour cards at 1280px in EUR
    console.log("Capturing tour cards in EUR at 1280px...");
    const eurBtn = page.locator('header button:has-text("EUR")').first();
    await eurBtn.click();
    await page.waitForTimeout(300);
    await tourSectionUsd.screenshot({
      path: path.join(screensDir, "homepage_tour_cards_1280_eur.png"),
    });

    // 6. Homepage tour cards at 1280px in INR
    console.log("Capturing tour cards in INR at 1280px...");
    const inrBtn = page.locator('header button:has-text("INR")').first();
    await inrBtn.click();
    await page.waitForTimeout(300);
    await tourSectionUsd.screenshot({
      path: path.join(screensDir, "homepage_tour_cards_1280_inr.png"),
    });
    await page.close();

    // 7. Tour detail page in GBP
    console.log("Capturing tour detail page in GBP...");
    page = await context.newPage();
    await page.setViewportSize({ width: 1280, height: 1200 });
    await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const gbpBtn = page.locator('header button:has-text("GBP")').first();
    await gbpBtn.click();
    await page.waitForTimeout(300);

    const firstDetailLink = page.locator('article a[href^="/tours/"]').first();
    await firstDetailLink.click();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(screensDir, "tour_detail_gbp.png"),
      fullPage: false,
    });
    await page.close();

    console.log("All screenshots captured successfully!");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Screenshot capture failed:", err);
  process.exit(1);
});
