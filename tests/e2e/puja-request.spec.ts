import { expect, test } from "@playwright/test";

test("sends a Puja enquiry without checkout and preserves a failed submission for retry", async ({ page }) => {
  const requests: { key: string; body: unknown }[] = [];
  const enquiryId = "48d86623-1e6a-494b-9cc5-812fc7dc6669";
  const headers = {
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type, idempotency-key",
    "access-control-allow-methods": "GET, POST, OPTIONS",
  };
  await page.route("**/veda-tirth/pujas?limit=100", (route) => route.fulfill({
    headers,
    json: { success: true, data: { items: [{ slug: "ram-lalla-archana", title: "Ram Lalla Archana", temple: "Shri Ram Janmabhoomi Mandir" }] } },
  }));
  await page.route("**/veda-tirth/pujas/enquiries", async (route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
    expect(request.method()).toBe("POST");
    requests.push({ key: request.headers()["idempotency-key"], body: request.postDataJSON() });
    if (requests.length === 1) return route.fulfill({ status: 503, headers, json: { success: false } });
    return route.fulfill({ status: 201, headers, json: { success: true, data: { enquiryId, status: "requested" } } });
  });

  await page.goto("/puja-booking?puja=ram-lalla-archana", { waitUntil: "domcontentloaded" });
  const dialog = page.getByRole("dialog", { name: "Puja enquiry" });
  const form = dialog.getByRole("form", { name: "Puja enquiry" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /sign in/i })).toHaveCount(0);
  await expect(form.getByRole("combobox", { name: "Puja", exact: true })).toHaveValue("ram-lalla-archana");
  await form.getByLabel("Your name").fill("Test Devotee");
  await form.getByLabel("WhatsApp number").fill("90000 00000");
  await form.getByLabel("Preferred date").fill("2099-01-15");
  await form.getByLabel("Message").fill("Please share availability.");
  await expect(form.getByText(/follow up on WhatsApp/)).toBeVisible();

  const submit = form.getByRole("button", { name: "Send enquiry" });
  await submit.click();
  await expect(form.getByRole("alert")).toContainText("We couldn’t send your enquiry");
  await expect(form.getByLabel("Your name")).toHaveValue("Test Devotee");
  await expect(page.getByRole("heading", { name: "Enquiry received" })).toHaveCount(0);
  await expect(form.getByText(/Cashfree|Simulate payment|Payment options/)).toHaveCount(0);
  expect(requests[0].body).toEqual({
    pujaSlug: "ram-lalla-archana", devoteeName: "Test Devotee", devoteePhone: "9000000000",
    pujaDate: "2099-01-15", message: "Please share availability.",
  });

  await submit.click();
  await expect(page.getByRole("heading", { name: "Enquiry received" })).toBeVisible();
  await expect(page.getByText("VT-48D86623", { exact: true })).toBeVisible();
  expect(requests).toHaveLength(2);
  expect(requests[0].key).toMatch(/^[0-9a-f-]{36}$/i);
  expect(requests[1]).toEqual(requests[0]);
});

test("opens the enquiry over the puja detail and returns on close", async ({ page }) => {
  await page.route("**/veda-tirth/pujas?limit=100", (route) => route.fulfill({
    headers: { "access-control-allow-origin": "*" },
    json: { success: true, data: { items: [{ slug: "ram-lalla-archana", title: "Ram Lalla Archana", temple: "Shri Ram Janmabhoomi Mandir" }] } },
  }));
  await page.goto("/pujas/ram-lalla-archana", { waitUntil: "domcontentloaded" });
  const detailTitle = await page.locator("h1").first().textContent();
  const booking = (page.viewportSize()?.width ?? 1440) < 1024
    ? page.getByRole("button", { name: "Continue to booking", exact: true })
    : page.getByRole("link", { name: "Continue to booking", exact: true });
  await booking.click();
  const dialog = page.getByRole("dialog", { name: "Puja enquiry" });
  await expect(dialog).toBeVisible({ timeout: 15000 });
  await expect(dialog.getByRole("combobox", { name: "Puja", exact: true })).toHaveValue("ram-lalla-archana");
  await expect(page.locator("h1").first()).toHaveText(detailTitle ?? "");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/\/pujas\/ram-lalla-archana$/);
});
