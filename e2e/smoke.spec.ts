import { expect, test } from "@playwright/test";
import { services } from "../src/content/services";
import { industriesWithPages } from "../src/content/industries";
import { insights } from "../src/content/insights";

const staticRoutes = [
  "/",
  "/services",
  "/industries",
  "/training",
  "/work",
  "/gallery",
  "/about",
  "/insights",
  "/contact",
  "/privacy",
  "/terms",
];

test("every static route renders with an h1 and no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${page.url()}: ${msg.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`${page.url()}: ${error.message}`));

  for (const route of staticRoutes) {
    const response = await page.goto(route);
    expect(response?.status(), `${route} status`).toBe(200);
    await expect(page.locator("h1").first(), `${route} h1`).toBeVisible();
  }

  expect(errors, `console errors:\n${errors.join("\n")}`).toHaveLength(0);
});

test("every service page renders its title", async ({ page }) => {
  for (const service of services) {
    const response = await page.goto(`/services/${service.slug}`);
    expect(response?.status(), service.slug).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(service.title);
  }
});

test("every industry page renders its name", async ({ page }) => {
  for (const industry of industriesWithPages) {
    const response = await page.goto(`/industries/${industry.slug}`);
    expect(response?.status(), industry.slug).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(industry.name);
  }
});

test("every insight article renders", async ({ page }) => {
  for (const insight of insights) {
    const response = await page.goto(`/insights/${insight.slug}`);
    expect(response?.status(), insight.slug).toBe(200);
  }
});

test("content is present in the HTML before JavaScript runs", async ({ browser }) => {
  // Crawlers and users on failed JS must still see the content. This is the
  // reason the reveal animation applies its hidden state in an effect
  // rather than during render.
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Transforming Businesses");
  await expect(page.getByText("Cybersecurity").first()).toBeVisible();
  await context.close();
});

test("partner-delivered engagements are attributed on the training page", async ({ page }) => {
  // Spec section 1: OXFAM Ghana was engaged through Mobile Web Ghana and
  // must never appear as a direct AITS client.
  await page.goto("/training");
  const item = page.locator("li", { hasText: "OXFAM Ghana" }).first();
  await expect(item).toContainText("in partnership with Mobile Web Ghana");
});

test("skip link is the first thing keyboard users reach", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toContainText(/skip to main content/i);
});

test("mobile navigation opens, closes on Escape, and returns focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  await page.getByRole("button", { name: /open menu/i }).click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  await expect(page.locator(":focus")).toHaveAttribute("aria-label", /open menu/i);
});

test("no horizontal overflow at 375px on any static route", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  for (const route of staticRoutes) {
    await page.goto(route);
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflows, `${route} overflows horizontally at 375px`).toBe(false);
  }
});

test("contact form reports failure rather than claiming success", async ({ page }) => {
  // With no RESEND_API_KEY configured the endpoint returns 503. The form
  // must surface that, not show a success state — a form that silently
  // swallows enquiries loses real business.
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Ama Mensah");
  await page.locator("#email").fill("ama@example.com");
  await page.getByLabel("What can we help with?").selectOption({ index: 1 });
  await page
    .getByLabel("How can we help?")
    .fill("We need an ISO 27001 gap analysis before our audit in November.");
  await page.getByRole("button", { name: /send enquiry/i }).click();

  await expect(page.getByText(/could not|not available/i)).toBeVisible({ timeout: 15000 });
  await expect(page.getByText("Message sent")).toBeHidden();
});

test("client-side validation blocks an invalid email", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Ama Mensah");
  await page.locator("#email").fill("not-an-email");
  await page.getByLabel("What can we help with?").selectOption({ index: 1 });
  await page.getByLabel("How can we help?").fill("This message is definitely long enough to pass.");
  await page.getByRole("button", { name: /send enquiry/i }).click();

  await expect(page.getByText(/valid email address/i)).toBeVisible();
});

test("sitemap lists every generated route", async ({ page }) => {
  const response = await page.goto("/sitemap.xml");
  expect(response?.status()).toBe(200);
  const xml = (await response?.text()) ?? "";

  for (const service of services) expect(xml).toContain(`/services/${service.slug}`);
  for (const industry of industriesWithPages) expect(xml).toContain(`/industries/${industry.slug}`);
  for (const insight of insights) expect(xml).toContain(`/insights/${insight.slug}`);
});
