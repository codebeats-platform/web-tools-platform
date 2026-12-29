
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

// ===== GPA FUNCTIONAL REGRESSION =====

async function prepareGpa(page) {
  await page.goto(BASE + "/gpacalculator");
  await page.getByLabel("Course 1 credits").fill("1");
  await page.getByLabel("Course 1 grade").selectOption("A");
  await page.getByLabel("Course 2 credits").fill("3");
  await page.getByLabel("Course 2 grade").selectOption("B");
  await page.getByLabel("Course 3 credits").fill("");
}

test("GPA-01: Weighted semester GPA", async ({ page }) => {
  await prepareGpa(page);
  await expect(page.locator(".gp-big")).toHaveText("3.25");
});

test("GPA-02: Cumulative GPA", async ({ page }) => {
  await prepareGpa(page);

  await page.locator("#pg").fill("3.50");
  await page.locator("#pc").fill("20");

  await expect(page.locator(".gp-big")).toHaveText("3.46");
});

test("GPA-03: Percentage calculation", async ({ page }) => {
  await page.goto(BASE + "/gpacalculator");

  await page.getByRole("radio", {
    name: "Percentage"
  }).click();

  await page.getByLabel("Course 1 credits").fill("3");
  await page.getByLabel("Course 1 percentage").fill("95");

  await page.getByLabel("Course 2 credits").fill("3");
  await page.getByLabel("Course 2 percentage").fill("85");

  await page.getByLabel("Course 3 credits").fill("");

  await expect(page.locator(".gp-big")).toHaveText("3.50");

  await expect(
    page.locator(".gp-stat").filter({
      hasText: "Weighted average percentage"
    })
  ).toContainText("90.0%");
});

test("GPA-04: Add and remove courses", async ({ page }) => {
  await page.goto(BASE + "/gpacalculator");

  await expect(page.locator(".gp-row")).toHaveCount(3);

  await page.getByRole("button", {
    name: "Add course"
  }).click();

  await expect(page.locator(".gp-row")).toHaveCount(4);

  await page.getByLabel("Remove course 4").click();

  await expect(page.locator(".gp-row")).toHaveCount(3);
});

test("GPA-05: Ignore invalid credits", async ({ page }) => {
  await page.goto(BASE + "/gpacalculator");

  await page.getByLabel("Course 1 credits").fill("3");
  await page.getByLabel("Course 1 grade").selectOption("A");

  await page.getByLabel("Course 2 credits").fill("-3");
  await page.getByLabel("Course 3 credits").fill("0");

  await expect(page.locator(".gp-big")).toHaveText("4.00");
});

test("GPA-06: Reset calculator", async ({ page }) => {
  await prepareGpa(page);

  await page.locator("#pg").fill("3.50");
  await page.locator("#pc").fill("20");

  await page.getByRole("button", {
    name: "Reset",
    exact: true
  }).click();

  await expect(page.locator(".gp-row")).toHaveCount(1);
  await expect(page.locator("#pg")).toHaveValue("");
  await expect(page.locator("#pc")).toHaveValue("");
  await expect(page.locator(".gp-big")).toHaveText("4.00");
});

// ===== POMODORO FUNCTIONAL REGRESSION =====

async function preparePomodoro(page) {
  await page.clock.install();
  await page.goto(BASE + "/pomodorotimer");
}

function timerValue(page) {
  return page.locator(".pm-time b");
}

test("PM-01: Default timer settings", async ({ page }) => {
  await preparePomodoro(page);

  await expect(timerValue(page)).toHaveText("25:00");
  await expect(page.locator("#s-focus")).toHaveValue("25");
  await expect(page.locator("#s-short")).toHaveValue("5");
  await expect(page.locator("#s-long")).toHaveValue("15");
});

test("PM-02: Start pause and resume", async ({ page }) => {
  await preparePomodoro(page);

  await page.getByRole("button", {
    name: "Start",
    exact: true
  }).click();

  await page.clock.fastForward(3000);

  await expect(timerValue(page)).not.toHaveText("25:00");

  await page.getByRole("button", {
    name: "Pause",
    exact: true
  }).click();

  const paused = await timerValue(page).innerText();

  await page.clock.fastForward(5000);
  await expect(timerValue(page)).toHaveText(paused);

  await page.getByRole("button", {
    name: "Resume",
    exact: true
  }).click();

  await page.clock.fastForward(3000);
  await expect(timerValue(page)).not.toHaveText(paused);
});

test("PM-03: Reset timer", async ({ page }) => {
  await preparePomodoro(page);

  await page.getByRole("button", {
    name: "Start",
    exact: true
  }).click();

  await page.clock.fastForward(5000);

  await page.getByRole("button", {
    name: "Reset",
    exact: true
  }).click();

  await expect(timerValue(page)).toHaveText("25:00");

  await expect(page.getByRole("button", {
    name: "Start",
    exact: true
  })).toBeVisible();
});

test("PM-04: Switch session modes", async ({ page }) => {
  await preparePomodoro(page);

  await page.getByRole("radio", {
    name: "Short break"
  }).click();

  await expect(timerValue(page)).toHaveText("05:00");

  await page.getByRole("radio", {
    name: "Long break"
  }).click();

  await expect(timerValue(page)).toHaveText("15:00");

  await page.getByRole("radio", {
    name: "Focus"
  }).click();

  await expect(timerValue(page)).toHaveText("25:00");
});

test("PM-05: Settings persistence", async ({ page }) => {
  await preparePomodoro(page);

  await page.locator("#s-focus").fill("35");
  await page.locator("#s-short").fill("7");
  await page.locator("#s-long").fill("20");
  await page.locator("#s-every").fill("3");

  await page.reload();

  await expect(page.locator("#s-focus")).toHaveValue("35");
  await expect(page.locator("#s-short")).toHaveValue("7");
  await expect(page.locator("#s-long")).toHaveValue("20");
  await expect(page.locator("#s-every")).toHaveValue("3");
  await expect(timerValue(page)).toHaveText("35:00");
});

test("PM-06: Focus completion", async ({ page }) => {
  await preparePomodoro(page);

  await page.locator("#s-focus").fill("1");

  await page.getByText(
    "Play sound when a session ends",
    { exact: true }
  ).click();

  await page.getByRole("button", {
    name: "Start",
    exact: true
  }).click();

  await page.clock.fastForward(61000);

  await expect(timerValue(page)).toHaveText("05:00");

  await expect(page.getByRole("radio", {
    name: "Short break"
  })).toHaveAttribute("aria-checked", "true");

  await expect(
    page.locator(".pm-stat").filter({
      hasText: "Sessions done"
    }).locator("b")
  ).toHaveText("1");
});

test("PM-07: Long break after two sessions", async ({ page }) => {
  await preparePomodoro(page);

  await page.locator("#s-focus").fill("1");
  await page.locator("#s-every").fill("2");

  await page.getByText(
    "Play sound when a session ends",
    { exact: true }
  ).click();

  for (let i = 0; i < 2; i++) {
    await page.getByRole("button", {
      name: "Start",
      exact: true
    }).click();

    await page.clock.fastForward(61000);

    if (i === 0) {
      await expect(timerValue(page)).toHaveText("05:00");

      await page.getByRole("button", {
        name: "Skip"
      }).click();

      await expect(timerValue(page)).toHaveText("01:00");
    }
  }

  await expect(timerValue(page)).toHaveText("15:00");

  await expect(page.getByRole("radio", {
    name: "Long break"
  })).toHaveAttribute("aria-checked", "true");

  await expect(
    page.locator(".pm-stat").filter({
      hasText: "Sessions done"
    }).locator("b")
  ).toHaveText("2");
});
