import { test, expect } from "@playwright/test";

test.describe("Fix Pass Regression Suite", () => {
  const VIEWPORTS = [1024, 1280, 1440, 1920];

  for (const width of VIEWPORTS) {
    test(`Desktop layout test at ${width}px: no header overlapping, no label wrapping, no card button overflow`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(500);

      // Check header items if desktop nav is visible
      const desktopNav = page.locator("header nav");
      const isNavVisible = await desktopNav.isVisible();

      if (isNavVisible) {
        // Collect visible nav links and CTA
        const navLinks = await page.locator("header nav a, header nav button").all();
        const cta = page.locator('header a[href="/bespoke-planner"] button');
        const ctaVisible = await cta.isVisible();

        // Check for wrapping in nav items (subtracting vertical padding to test actual text content lines)
        for (const link of navLinks) {
          const isSingleLine = await link.evaluate((el) => {
            const style = window.getComputedStyle(el);
            const padTop = parseFloat(style.paddingTop) || 0;
            const padBottom = parseFloat(style.paddingBottom) || 0;
            const innerHeight = el.clientHeight - padTop - padBottom;
            const lh = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
            return innerHeight <= lh * 1.5;
          });
          expect(isSingleLine, `Nav item wrapped to multiple lines at ${width}px`).toBe(true);
        }

        // Check bounding box overlaps between consecutive nav items and CTA
        const allElements = [...navLinks];
        if (ctaVisible) {
          allElements.push(cta);
        }

        const boxes = [];
        for (const el of allElements) {
          const box = await el.boundingBox();
          if (box) boxes.push(box);
        }

        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const b1 = boxes[i];
            const b2 = boxes[j];
            const overlaps = !(
              b1.x + b1.width <= b2.x ||
              b2.x + b2.width <= b1.x ||
              b1.y + b1.height <= b2.y ||
              b2.y + b2.height <= b1.y
            );
            expect(overlaps, `Header items overlap at ${width}px`).toBe(false);
          }
        }

        // Check distance between "About" (last nav item) and "Plan Your Journey" CTA
        if (ctaVisible && navLinks.length > 0) {
          const lastNav = navLinks[navLinks.length - 1];
          const lastBox = await lastNav.boundingBox();
          const ctaBox = await cta.boundingBox();
          if (lastBox && ctaBox) {
            const gap = ctaBox.x - (lastBox.x + lastBox.width);
            expect(gap, `Gap between last nav and CTA is < 24px (${gap}px) at ${width}px`).toBeGreaterThanOrEqual(24);
          }
        }
      }

      // Check Tour Card buttons inside cards: must not extend past card's right edge
      const cards = await page.locator("article").all();
      for (const card of cards) {
        const cardBox = await card.boundingBox();
        if (!cardBox) continue;

        const buttons = await card.locator("button, a").all();
        for (const btn of buttons) {
          const btnBox = await btn.boundingBox();
          if (btnBox) {
            expect(
              btnBox.x + btnBox.width,
              `Button extends past card right edge at ${width}px`
            ).toBeLessThanOrEqual(cardBox.x + cardBox.width + 1);
          }
        }
      }
    });
  }

  test("Currency test: switching updates symbols and persists across navigation and reload", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    // Initial check: default USD ($)
    const firstPrice = page.locator("article").first();
    await expect(firstPrice).toContainText("$");

    // Click EUR
    const eurBtn = page.locator('header button:has-text("EUR")').first();
    await eurBtn.click();
    await page.waitForTimeout(300);

    // Assert price text uses €
    await expect(firstPrice).toContainText("€");
    await expect(firstPrice).not.toContainText("$");

    // Open first tour detail page
    const detailLink = page.locator('article a[href^="/tours/"]').first();
    await detailLink.click();
    await page.waitForLoadState("domcontentloaded");
    await page.waitForTimeout(500);

    // Assert it is still EUR on detail page
    const detailPrice = page.locator("body");
    await expect(detailPrice).toContainText("€");

    // Reload and assert persistence
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);
    await expect(page.locator("body")).toContainText("€");

    // Repeat for GBP (£)
    const gbpBtn = page.locator('header button:has-text("GBP")').first();
    await gbpBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator("body")).toContainText("£");

    // Repeat for INR (₹)
    const inrBtn = page.locator('header button:has-text("INR")').first();
    await inrBtn.click();
    await page.waitForTimeout(300);
    await expect(page.locator("body")).toContainText("₹");
  });
});
