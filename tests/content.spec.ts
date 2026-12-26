import { test, expect } from "@playwright/test";
import { DESTINATIONS, TOURS, HOTELS, REVIEWS, BLOG_POSTS } from "../src/data/seedData";
import { calculateCustomRoute, estimateTransfer } from "../src/lib/routeCalculations";

test.describe("Content Integrity & Strict Footprint Enforcement", () => {
  test("Destinations count >= 20 and strictly bounded to Delhi, Agra & Rajasthan", () => {
    expect(DESTINATIONS.length).toBeGreaterThanOrEqual(20);

    const allowedStates = ["Delhi", "Uttar Pradesh", "Rajasthan"];
    for (const d of DESTINATIONS) {
      expect(allowedStates).toContain(d.state);
      if (d.state === "Uttar Pradesh") {
        expect(["agra", "fatehpur-sikri"]).toContain(d.slug);
      }
      if (d.state === "Delhi") {
        expect(d.slug).toBe("delhi");
      }

      // Geo coordinates bounding box: Lat 24-29 N, Lng 70-79 E
      expect(d.coordinates.lat).toBeGreaterThanOrEqual(23.5);
      expect(d.coordinates.lat).toBeLessThanOrEqual(29.5);
      expect(d.coordinates.lng).toBeGreaterThanOrEqual(69.5);
      expect(d.coordinates.lng).toBeLessThanOrEqual(79.0);
    }
  });

  test("Tours count >= 20 with valid multi-currency pricing", () => {
    expect(TOURS.length).toBeGreaterThanOrEqual(20);

    for (const t of TOURS) {
      expect(t.durationDays).toBeGreaterThan(0);
      expect(t.durationNights).toBeGreaterThan(0);
      expect(t.fromPrice.USD).toBeGreaterThan(0);
      expect(t.fromPrice.EUR).toBeGreaterThan(0);
      expect(t.fromPrice.GBP).toBeGreaterThan(0);
      expect(t.fromPrice.INR).toBeGreaterThan(0);
      expect(t.days.length).toBeGreaterThanOrEqual(t.durationDays - 1);
    }
  });

  test("Hotels count >= 10 and linked to valid destinations", () => {
    expect(HOTELS.length).toBeGreaterThanOrEqual(10);

    const validDestIds = DESTINATIONS.map((d) => d.id);
    for (const h of HOTELS) {
      expect(validDestIds).toContain(h.destinationId);
    }
  });

  test("Reviews count >= 15 with 5-star or high ratings", () => {
    expect(REVIEWS.length).toBeGreaterThanOrEqual(15);
    for (const r of REVIEWS) {
      expect(r.rating).toBeGreaterThanOrEqual(4);
      expect(r.authorName).toBeTruthy();
      expect(r.comment).toBeTruthy();
    }
  });

  test("Blog posts count >= 8 with reading time and author credentials", () => {
    expect(BLOG_POSTS.length).toBeGreaterThanOrEqual(8);
    for (const b of BLOG_POSTS) {
      expect(b.readTimeMinutes).toBeGreaterThan(0);
      expect(b.authorName).toBeTruthy();
      expect(b.content).toBeTruthy();
    }
  });
});

test.describe("Route Calculation Engine Contracts", () => {
  test("Computes correct metrics for Golden Triangle preset", () => {
    const result = calculateCustomRoute(["delhi", "agra", "jaipur"]);
    expect(result.orderedStops.length).toBe(3);
    expect(result.totalNights).toBe(6);
    expect(result.totalDistanceKm).toBeGreaterThan(400);
    expect(result.totalDrivingHours).toBeGreaterThan(7);
    expect(result.segments.length).toBe(2);
  });

  test("Handles single destination gracefully", () => {
    const result = calculateCustomRoute(["udaipur"]);
    expect(result.orderedStops.length).toBe(1);
    expect(result.totalNights).toBe(3);
    expect(result.totalDistanceKm).toBe(0);
  });

  test("Handles empty array gracefully", () => {
    const result = calculateCustomRoute([]);
    expect(result.orderedStops.length).toBe(0);
    expect(result.totalNights).toBe(0);
  });
});
