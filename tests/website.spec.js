
import { test, expect } from "@playwright/test";
import { spawn } from "node:child_process";

const BASE = "http://127.0.0.1:18798";
const SITE = "https://www.codebeats.app";

let server;

test.beforeAll(async () => {
  server = spawn(
    "python3",
    [
      "-m", "http.server", "18798",
      "--bind", "127.0.0.1",
      "--directory", "dist"
    ],
    { stdio: "ignore" }
  );

  await expect.poll(async () => {
    try {
      return (await fetch(BASE)).status;
    } catch {
      return 0;
    }
  }, { timeout: 15000 }).toBe(200);
});

test.afterAll(() => {
  server?.kill();
});

const pages = [
  {
    path: "/",
    title: "CodeBeats Tools",
  },
  {
    path: "/gpacalculator",
    title: "GPA Calculator",
  },
  {
    path: "/pomodorotimer",
    title: "Pomodoro Timer",
  },
];

for (const route of pages) {
  test(`HTTP routing: ${route.path}`, async ({ request }) => {
    const response = await request.get(BASE + route.path);
    expect(response.status()).toBe(200);
  });

  test(`Static SEO: ${route.path}`, async ({ request }) => {
    const response = await request.get(BASE + route.path);
    const html = await response.text();

    expect(html).toContain(`<title>${route.title}`);
    expect(html).toContain('name="description"');
    expect(html).toContain(
      `href="${SITE + route.path}"`
    );
    expect(html).toContain('rel="canonical"');
  });

  test(`Browser rendering: ${route.path}`, async ({ page }) => {
    const errors = [];

    page.on("pageerror", error => {
      errors.push(error.message);
    });

    await page.goto(BASE + route.path);

    await expect(page.locator("#root")).not.toBeEmpty();
    await expect(page).toHaveTitle(
      new RegExp(route.title)
    );

    await page.reload();

    await expect(page.locator("#root")).not.toBeEmpty();
    expect(errors).toEqual([]);
  });
}

test("Homepage navigation to GPA", async ({ page }) => {
  await page.goto(BASE);

  await page.locator('a[href="/gpacalculator"]').first().click();

  await expect(page).toHaveURL(/gpacalculator\/?$/);
  await expect(page).toHaveTitle(/GPA Calculator/);
});

test("Homepage navigation to Pomodoro", async ({ page }) => {
  await page.goto(BASE);

  await page.locator('a[href="/pomodorotimer"]').first().click();

  await expect(page).toHaveURL(/pomodorotimer\/?$/);
  await expect(page).toHaveTitle(/Pomodoro Timer/);
});

test("Unknown URL returns 404", async ({ request }) => {
  const response = await request.get(
    BASE + "/nonexistent-seo-test"
  );

  expect(response.status()).toBe(404);
});

test("Mobile rendering", async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.goto(BASE + "/gpacalculator");

  await expect(page.locator("#root")).not.toBeEmpty();
  await expect(page).toHaveTitle(/GPA Calculator/);
});
