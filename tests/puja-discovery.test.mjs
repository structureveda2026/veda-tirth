import assert from "node:assert/strict";
import { test } from "node:test";

const baseUrl = process.env.TEST_BASE_URL || "http://localhost:3000";
const pujaPath = "/pujas/rudrabhishek-kashi";

async function getPage(path) {
  const response = await fetch(new URL(path, baseUrl), {
    signal: AbortSignal.timeout(30_000),
  });
  assert.equal(response.status, 200, path);
  return response.text();
}

test("the catalog links to the puja detail page and uses the existing logo", async () => {
  const catalog = await getPage("/all-pujas");
  assert.match(catalog, /Find a puja/);
  assert.match(catalog, /aria-label="Search pujas by name, deity, or temple"/);
  assert.ok(catalog.includes(`href="${pujaPath}"`));
  assert.match(catalog, /veda-structure-logo\.avif/);
});

test("the puja detail page links to booking with its selected mode and package", async () => {
  const detail = await getPage(pujaPath);
  assert.match(detail, /Continue to booking/);
  assert.match(detail, /<nav aria-label="Breadcrumb"[^>]*>.*?aria-current="page"/s);
  const bookingHref = detail.match(/href="(\/puja-booking\?puja=[^"]+)"/)?.[1];
  assert.ok(bookingHref, "expected the detail configurator to provide a booking link");
  const booking = new URL(bookingHref.replaceAll("&amp;", "&"), baseUrl);
  assert.equal(booking.searchParams.get("mode"), "online");
  assert.ok(booking.searchParams.get("package"));
  assert.match(await getPage(booking), /Book a Puja/);
});

test("Tirth cards link to the matching puja catalog destination", async () => {
  const tirthas = await getPage("/tirthas");
  assert.match(tirthas, /href="\/all-pujas\?destination=kashi"/);
  const pujas = await getPage("/all-pujas?destination=kashi");
  assert.match(pujas, /aria-label="Remove Kashi filter"/);
});

test("the support form identifies the WhatsApp handoff and the tracking link", async () => {
  const support = await getPage("/support");
  assert.match(support, /<label for="sup-msg"[^>]*>How can we help\?/);
  assert.match(support, /Prepare WhatsApp message/);
  assert.match(support, /href="\/track-order"/);
});

test("a puja category keeps its primary action on the category's own results", async () => {
  const category = await getPage("/pujas/category/daily-puja-temple-seva");
  assert.match(category, /href="#category-offerings"/);
  assert.match(category, /<section id="category-offerings"/);
});

test("FAQ search sits before the retained hero image", async () => {
  const faq = await getPage("/faq");
  const search = faq.indexOf('aria-label="Search FAQs"');
  const image = faq.indexOf('alt="Devotee consulting with Vedic Acharya"');
  assert.ok(search >= 0 && image > search);
});

test("cart checkout has a dedicated page and waits for the saved cart", async () => {
  const order = await getPage("/checkout/order");
  assert.match(order, /<main id="main-content"[^>]*>.*?<h1[^>]*>Review your cart<\/h1>/s);
  assert.match(order, /<a(?=[^>]* href="\/checkout\/order")(?=[^>]* aria-label="View cart")[^>]*>/);
  assert.match(order, /Loading your cart/);
  assert.doesNotMatch(order, /role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title"/);
});
