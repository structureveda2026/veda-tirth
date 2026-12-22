import { test, expect } from "@playwright/test";

const MAIN_ROUTES = [
  "/",
  "/all-pujas",
  "/chadhava",
  "/prasad",
  "/tirthas",
  "/support",
  "/track-order",
];

test.describe("Veda Structure UI & Responsive Smoke Suite", () => {
  for (const route of MAIN_ROUTES) {
    test(`renders ${route} cleanly without overflow or runtime errors`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (err) => pageErrors.push(err.message));

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${route} status`).toBeLessThan(400);

      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.locator("main").first()).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1;
      });
      expect(hasHorizontalOverflow, `${route} should not horizontally overflow`).toBe(false);
      expect(pageErrors, `${route} uncaught page errors`).toEqual([]);
    });
  }

  test("hero banner images load on Home, Chadhava, and Prasad", async ({ page }) => {
    for (const route of ["/", "/chadhava", "/prasad"]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(async () => {
        const loadedHeroImages = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("section img"));
          return imgs.some((img) => {
            const el = img as HTMLImageElement;
            return el.complete && el.naturalWidth > 0;
          });
        });
        expect(loadedHeroImages, `Expected at least one loaded hero image on ${route}`).toBe(true);
      }).toPass({ timeout: 15_000 });
    }
  });

  test("search modal opens, filters results, closes on Escape, and restores focus", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const searchBtn = page.getByRole("button", { name: "Search pujas and chadhava" });
    const dialog = page.getByRole("dialog", { name: "Search" });
    await expect(async () => {
      await searchBtn.click();
      await expect(dialog).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 15_000 });

    const searchInput = dialog.getByRole("searchbox");
    await expect(searchInput).toBeFocused();
    await searchInput.fill("Rudrabhishek");

    await expect(dialog.getByText(/Rudrabhishek/i).first()).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(searchBtn).toBeFocused();
  });

  test("mobile navigation drawer opens, locks body scroll, and closes on Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile drawer test runs only on mobile viewport");

    await page.goto("/", { waitUntil: "domcontentloaded" });
    const menuBtn = page.getByRole("button", { name: "Open menu" });
    const drawer = page.getByRole("dialog", { name: "Menu" });
    await expect(async () => {
      await menuBtn.click();
      await expect(drawer).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 15_000 });

    const lockedOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(lockedOverflow).toBe("hidden");

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();

    const restoredOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(restoredOverflow).toBe("");
  });

  test("chadhava destination filter chips update active state", async ({ page }) => {
    await page.goto("/chadhava", { waitUntil: "domcontentloaded" });

    const kashiChip = page.getByRole("button", { name: /Kashi Vishwanath/i });
    await expect(async () => {
      await kashiChip.click();
      await expect(kashiChip).toHaveAttribute("aria-pressed", "true", { timeout: 2000 });
    }).toPass({ timeout: 15_000 });
  });

  test("unknown route returns 404", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist-check");
    expect(response?.status()).toBe(404);
  });
});
