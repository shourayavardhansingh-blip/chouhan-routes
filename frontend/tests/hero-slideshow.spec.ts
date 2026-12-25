import { test, expect } from "@playwright/test";

test.describe("Homepage Hero Slideshow Suite", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate with mouse placed outside the viewport to prevent hover-pause
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.mouse.move(0, 0);
  });

  test("Autoplay loop: starts at slide 1, transitions to slide 2 after 3.2s, and arrows navigate back/forward", async ({
    page,
  }) => {
    // 1. Initial state: slide 0 is active
    const slide0 = page.locator('[data-testid="hero-slide-0"]');
    const slide1 = page.locator('[data-testid="hero-slide-1"]');
    const slide2 = page.locator('[data-testid="hero-slide-2"]');
    const nextArrow = page.locator('[data-testid="hero-next-arrow"]');
    const prevArrow = page.locator('[data-testid="hero-prev-arrow"]');

    await expect(slide0).toHaveAttribute("data-active", "true");
    await expect(slide1).toHaveAttribute("data-active", "false");

    // 2. Wait ~3.2s for autoplay to advance to slide 1
    await page.waitForTimeout(3300);
    await expect(slide1).toHaveAttribute("data-active", "true");
    await expect(slide0).toHaveAttribute("data-active", "false");

    // 3. Click next arrow -> advances to slide 2
    await nextArrow.click();
    await expect(slide2).toHaveAttribute("data-active", "true");

    // 4. Click prev arrow -> returns to slide 1
    await prevArrow.click();
    await expect(slide1).toHaveAttribute("data-active", "true");
  });

  test("Hover pauses autoplay, and unhover resumes autoplay", async ({ page }) => {
    const heroSection = page.locator("section").first();
    const slide0 = page.locator('[data-testid="hero-slide-0"]');
    const slide1 = page.locator('[data-testid="hero-slide-1"]');

    await expect(slide0).toHaveAttribute("data-active", "true");

    // Hover over the hero section
    const heroBox = await heroSection.boundingBox();
    expect(heroBox).toBeTruthy();
    await page.mouse.move(heroBox!.x + 60, heroBox!.y + 60);
    await page.waitForTimeout(200);

    // Wait 3.4 seconds while mouse is inside hero
    await page.waitForTimeout(3400);

    // Verify slide 0 remained active (autoplay was paused by hover)
    await expect(slide0).toHaveAttribute("data-active", "true");
    await expect(slide1).toHaveAttribute("data-active", "false");

    // Move mouse away outside the hero section (e.g. over top header or negative space)
    await page.mouse.move(10, 10);

    // Wait 3.3 seconds after mouse leaves -> should advance to slide 1
    await page.waitForTimeout(3300);
    await expect(slide1).toHaveAttribute("data-active", "true");
  });

  test("Keyboard accessibility: arrows can be focused and activated via keyboard", async ({
    page,
  }) => {
    const slide0 = page.locator('[data-testid="hero-slide-0"]');
    const slide1 = page.locator('[data-testid="hero-slide-1"]');
    const nextArrow = page.locator('[data-testid="hero-next-arrow"]');

    await expect(slide0).toHaveAttribute("data-active", "true");

    // Focus the next arrow and press Space or Enter
    await nextArrow.focus();
    await page.keyboard.press("Enter");

    // Verify transition to slide 1
    await expect(slide1).toHaveAttribute("data-active", "true");
  });

  const VIEWPORTS = [375, 768, 1280, 1920];
  for (const width of VIEWPORTS) {
    test(`Zero horizontal overflow and arrows fit within viewport at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(400);

      // Check document horizontal overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBe(false);

      // Check arrows are inside screen
      const prevArrow = page.locator('[data-testid="hero-prev-arrow"]');
      const nextArrow = page.locator('[data-testid="hero-next-arrow"]');

      const prevBox = await prevArrow.boundingBox();
      const nextBox = await nextArrow.boundingBox();

      if (prevBox && nextBox) {
        expect(prevBox.x, `Left arrow extends offscreen at ${width}px`).toBeGreaterThanOrEqual(0);
        expect(
          nextBox.x + nextBox.width,
          `Right arrow extends offscreen at ${width}px`
        ).toBeLessThanOrEqual(width + 1);
      }
    });
  }
});
