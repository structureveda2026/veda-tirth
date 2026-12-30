import { expect, test, type Page } from "@playwright/test";

const user = {
  id: "user-123",
  fullName: "Test Devotee",
  email: "devotee@example.test",
  phone: "+919000000000",
  role: "user",
};

async function mockAuth(page: Page) {
  const requests: unknown[] = [];
  const headers = {
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "authorization, content-type",
    "access-control-allow-methods": "GET, POST, OPTIONS",
  };
  await page.route("**/api/auth/**", async (route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
    const path = new URL(request.url()).pathname;
    if (path.endsWith("/auth/me")) {
      expect(request.headers().authorization).toBe("Bearer fixture-session");
      return route.fulfill({ headers, json: { success: true, data: user } });
    }
    if (path.endsWith("/auth/login")) {
      expect(request.method()).toBe("POST");
      requests.push(request.postDataJSON());
      return route.fulfill({ headers, json: { success: true, user, accessToken: "fixture-session" } });
    }
    return route.fulfill({ status: 404, headers });
  });
  await page.route("**/veda-tirth/pujas?limit=100", (route) => route.fulfill({
    headers,
    json: { success: true, data: { items: [{ slug: "ram-lalla-archana", title: "Ram Lalla Archana", temple: "Shri Ram Janmabhoomi Mandir" }] } },
  }));
  return requests;
}

test("email sign-in returns to the selected Puja while Google stays a placeholder", async ({ page }) => {
  const requests = await mockAuth(page);
  const googleRequests: string[] = [];
  page.on("request", (request) => {
    if (/\/auth\/google(?:\/|$)|accounts\.google\.com\/gsi\//.test(request.url())) {
      googleRequests.push(request.url());
    }
  });

  await page.goto("/account/login?redirect=%2Fpuja-booking%3Fpuja%3Dram-lalla-archana", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: "Continue with Google" })).toBeDisabled({ timeout: 15000 });
  await page.getByLabel("Email Address").fill(user.email);
  await page.locator("#auth-password").fill("fixture-password");
  await page.getByRole("button", { name: "Login", exact: true }).last().click();

  await expect(page).toHaveURL(/\/puja-booking\?puja=ram-lalla-archana$/);
  expect(requests).toEqual([{ email: user.email, password: "fixture-password" }]);
  await expect(page.getByRole("combobox", { name: "Puja" })).toHaveValue("ram-lalla-archana");
  await expect(page.getByLabel("Your name")).toHaveValue(user.fullName, { timeout: 15000 });
  await expect(page.getByLabel("WhatsApp number")).toHaveValue("9000000000");
  await page.evaluate(() => localStorage.removeItem("user"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByLabel("Your name")).toHaveValue(user.fullName, { timeout: 15000 });
  await expect(page.getByLabel("WhatsApp number")).toHaveValue("9000000000");
  expect(googleRequests).toEqual([]);
});
