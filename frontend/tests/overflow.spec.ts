import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { name: "Mobile 375px (iPhone SE)", width: 375, height: 812 },
  { name: "Mobile 390px (iPhone 12/13/14)", width: 390, height: 844 },
  { name: "Tablet 768px (iPad)", width: 768, height: 1024 },
  { name: "Desktop 1280px", width: 1280, height: 800 },
  { name: "Large Desktop 1920px", width: 1920, height: 1080 },
];

test.describe("Horizontal Overflow & Viewport Fidelity", () => {
  for (const vp of VIEWPORTS) {
    test(`No horizontal overflow on ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(500);

      const metrics = await page.evaluate(() => {
        const doc = document.documentElement;
        const winWidth = window.innerWidth;
        const scrollWidth = doc.scrollWidth;

        return {
          winWidth,
          scrollWidth,
        };
      });

      expect(
        metrics.scrollWidth,
        `Page has horizontal overflow at ${vp.width}px. Detected scrollWidth: ${metrics.scrollWidth}px vs innerWidth: ${metrics.winWidth}px`
      ).toBeLessThanOrEqual(metrics.winWidth);
    });
  }
});

test.describe("Honest Element Bounding Rect Overflow Tests (Mobile 375px)", () => {
  test("Key elements strictly fit within 375px viewport with no clipping", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    const keySelectors = [
      { name: "Hero Badge", selector: '[data-testid="hero-badge"]' },
      { name: "Hero Headline", selector: '[data-testid="hero-headline"]' },
      { name: "Hero Paragraph", selector: '[data-testid="hero-paragraph"]' },
      { name: "Hero Plan CTA", selector: '[data-testid="hero-cta-plan"]' },
      { name: "Hero Explore CTA", selector: '[data-testid="hero-cta-explore"]' },
      { name: "Sticky Bottom Bar", selector: '[data-testid="sticky-bottom-bar"]' },
    ];

    for (const item of keySelectors) {
      const locator = page.locator(item.selector);
      await expect(locator, `Element ${item.name} should be visible`).toBeVisible();

      const box = await locator.boundingBox();
      expect(box, `Bounding box for ${item.name} should not be null`).not.toBeNull();

      if (box) {
        // Assert left margin is non-negative (allowing fractional tolerance)
        expect(
          box.x,
          `${item.name} left boundary (${box.x}px) must be >= 0`
        ).toBeGreaterThanOrEqual(-1);

        // Assert right margin does not exceed 375px viewport (allowing 1px subpixel tolerance)
        const rightEdge = box.x + box.width;
        expect(
          rightEdge,
          `${item.name} right boundary (${rightEdge}px) must be <= 376px on 375px viewport`
        ).toBeLessThanOrEqual(376);
      }
    }
  });

  test("All visible non-decorative body elements fit within viewport at 375px", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    const violatingElements = await page.evaluate(() => {
      const winWidth = window.innerWidth;
      const elements = Array.from(document.querySelectorAll("body *"));
      const violations: Array<{ tag: string; class: string; right: number; left: number }> = [];

      for (const el of elements) {
        // Ignore hidden, script, style, SVG path/g children, or decorative aria-hidden elements
        if (
          el.getAttribute("aria-hidden") === "true" ||
          el.tagName.toLowerCase() === "path" ||
          el.tagName.toLowerCase() === "g" ||
          el.tagName.toLowerCase() === "svg" ||
          el.tagName.toLowerCase() === "script" ||
          el.tagName.toLowerCase() === "style"
        ) {
          continue;
        }

        const style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
          continue;
        }

        // Check if element is inside an intentional horizontal scroll container (e.g. CarouselContainer)
        let isInsideScrollContainer = false;
        let parent: HTMLElement | null = el.parentElement;
        while (parent && parent !== document.body) {
          const parentStyle = window.getComputedStyle(parent);
          if (parentStyle.overflowX === "auto" || parentStyle.overflowX === "scroll") {
            isInsideScrollContainer = true;
            break;
          }
          parent = parent.parentElement;
        }

        if (isInsideScrollContainer) {
          continue;
        }

        const rect = el.getBoundingClientRect();
        // Ignore unrendered 0-dimension elements
        if (rect.width === 0 && rect.height === 0) continue;

        if (rect.right > winWidth + 1.5 || rect.left < -1.5) {
          violations.push({
            tag: el.tagName.toLowerCase(),
            class: (el.className || "").toString().slice(0, 60),
            right: Math.round(rect.right),
            left: Math.round(rect.left),
          });
        }
      }

      return violations.slice(0, 10);
    });

    expect(
      violatingElements,
      `Found ${violatingElements.length} elements overflowing outside the 375px viewport: ${JSON.stringify(violatingElements, null, 2)}`
    ).toHaveLength(0);
  });
});

test.describe("Hero Ergonomics & Single-Line CTAs", () => {
  test("Headline and both CTAs are strictly visible above the fold on 375x812, 1280x720, and 1920x1080", async ({
    page,
  }) => {
    const testViewports = [
      { name: "Mobile", width: 375, height: 812 },
      { name: "Laptop", width: 1280, height: 720 },
      { name: "Desktop", width: 1920, height: 1080 },
    ];

    for (const vp of testViewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(500);

      const headlineBox = await page.locator('[data-testid="hero-headline"]').boundingBox();
      const planCtaBox = await page.locator('[data-testid="hero-cta-plan"]').boundingBox();
      const exploreCtaBox = await page.locator('[data-testid="hero-cta-explore"]').boundingBox();

      expect(headlineBox).not.toBeNull();
      expect(planCtaBox).not.toBeNull();
      expect(exploreCtaBox).not.toBeNull();

      if (headlineBox && planCtaBox && exploreCtaBox) {
        expect(
          headlineBox.y + headlineBox.height,
          `Headline bottom must be above viewport fold (${vp.height}px) on ${vp.name}`
        ).toBeLessThanOrEqual(vp.height);

        expect(
          planCtaBox.y + planCtaBox.height,
          `Plan CTA bottom must be above viewport fold (${vp.height}px) on ${vp.name}`
        ).toBeLessThanOrEqual(vp.height);

        expect(
          exploreCtaBox.y + exploreCtaBox.height,
          `Explore CTA bottom must be above viewport fold (${vp.height}px) on ${vp.name}`
        ).toBeLessThanOrEqual(vp.height);
      }
    }
  });

  test("CTA labels do not wrap into multi-line buttons at 1280px", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    const planBtn = page.locator('[data-testid="hero-cta-plan"]');
    const exploreBtn = page.locator('[data-testid="hero-cta-explore"]');

    const planBox = await planBtn.boundingBox();
    const exploreBox = await exploreBtn.boundingBox();

    expect(planBox).not.toBeNull();
    expect(exploreBox).not.toBeNull();

    // Standard single-line button height is around 40-52px. Wrapped button would exceed 60px.
    if (planBox && exploreBox) {
      expect(planBox.height, "Plan CTA button should be single-line (< 55px)").toBeLessThanOrEqual(55);
      expect(exploreBox.height, "Explore CTA button should be single-line (< 55px)").toBeLessThanOrEqual(55);
    }
  });
});

test.describe("Mobile Header & Touch Ergonomics", () => {
  test("Mobile hamburger menu has minimum 44x44px touch target and opens MobileNav drawer", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);

    const menuBtn = page.locator('button[aria-label="Open mobile navigation"]');
    await expect(menuBtn).toBeVisible();

    const box = await menuBtn.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.width, "Hamburger button width must be >= 44px").toBeGreaterThanOrEqual(44);
      expect(box.height, "Hamburger button height must be >= 44px").toBeGreaterThanOrEqual(44);
    }

    // Click hamburger button to open drawer
    await menuBtn.click();
    const navDialog = page.locator('div[role="dialog"]');
    await expect(navDialog).toBeVisible();

    // Close drawer
    const closeBtn = navDialog.locator('button[aria-label="Close navigation"]');
    await closeBtn.click();
    await expect(navDialog).not.toBeVisible();
  });
});

test.describe("WCAG AA Accessibility & Color Contrast (Axe-Core)", () => {
  test("Zero color-contrast violations on Mobile (375px)", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(600);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withRules(["color-contrast"])
      .analyze();

    if (accessibilityScanResults.violations.length > 0) {
      console.error(
        "Axe color-contrast violations (375px):",
        JSON.stringify(accessibilityScanResults.violations, null, 2)
      );
    }

    expect(
      accessibilityScanResults.violations,
      `Found ${accessibilityScanResults.violations.length} color-contrast violations at 375px`
    ).toHaveLength(0);
  });

  test("Zero color-contrast violations on Desktop (1280px)", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("http://localhost:3001", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(600);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withRules(["color-contrast"])
      .analyze();

    if (accessibilityScanResults.violations.length > 0) {
      console.error(
        "Axe color-contrast violations (1280px):",
        JSON.stringify(accessibilityScanResults.violations, null, 2)
      );
    }

    expect(
      accessibilityScanResults.violations,
      `Found ${accessibilityScanResults.violations.length} color-contrast violations at 1280px`
    ).toHaveLength(0);
  });
});
