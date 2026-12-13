import { test, expect, type Page } from "@playwright/test";

const path = "/demo/the-javanese";
const screens = [
  [320, 568],
  [360, 800],
  [375, 812],
  [390, 844],
  [412, 915],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
];
const errors = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const issues: string[] = [];
  errors.set(page, issues);
  page.on("pageerror", (error) => issues.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && /hydration|IndexSizeError|react error #418/i.test(msg.text()))
      issues.push(msg.text());
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && res.url().startsWith("http://127.0.0.1:"))
      issues.push(`${res.status()} ${res.url()}`);
  });
  await page.route("https://www.google.com/maps**", (r) =>
    r.fulfill({ contentType: "text/html", body: "Peta contoh" }),
  );
});
test.afterEach(({ page }) => {
  expect(errors.get(page)).toEqual([]);
});

async function enter(page: Page) {
  await page.goto(path);
  await page.getByRole("button", { name: "Buka Undangan" }).click();
  await expect(page.locator("#pendopo h1")).toBeFocused();
}

test("catalog → signature demo, personalized opening, performance and real Serambi playback", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/templates");
  await page.getByLabel("Lihat detail The Javanese").click();
  await expect(page.getByText(/Puspa Kadaton — Signature Edition/i)).toBeVisible();
  await page.getByRole("link", { name: /Lihat Live Preview/ }).click();
  await expect(page).toHaveURL(/\/demo\/the-javanese$/);
  await page.addInitScript(() => {
    const metrics = { lcp: 0, shift: 0 };
    Object.assign(window, { javaMetrics: metrics });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) metrics.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[])
        if (!e.hadRecentInput) metrics.shift += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(path + "?to=Bapak+Wildan");
  const cover = page.locator("[data-showcase=cover]");
  await expect(cover).toContainText("Bapak Wildan");
  await expect(cover).not.toContainText(/Koleksi|The Javanese|Signature/);
  await expect(page.locator("nav")).toHaveCount(0);
  const audio = page.locator("audio");
  await expect(audio).toHaveCount(1);
  await expect(audio).toHaveAttribute("src", "/music/javanese.mp3");
  await expect(audio).toHaveJSProperty("paused", true);
  await expect(audio).toHaveJSProperty("currentTime", 0);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await document.querySelector("img")!.decode();
    await Promise.all(
      document
        .getAnimations()
        .filter((a) => Number.isFinite(a.effect?.getComputedTiming().endTime))
        .map((a) => a.finished),
    );
    document
      .querySelector("[data-open-invitation]")!
      .addEventListener("click", () => performance.mark("java-click"), { once: true });
    new MutationObserver((_, observer) => {
      if (!document.querySelector("[data-showcase=cover]")) {
        performance.measure("java-open", "java-click");
        observer.disconnect();
      }
    }).observe(document.body, { subtree: true, childList: true });
  });
  const bytes = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .reduce((sum, r) => sum + (r as PerformanceResourceTiming).transferSize, 0),
  );
  await page.locator("[data-open-invitation]").dblclick();
  await expect(cover).toHaveAttribute("data-opening", "true");
  await expect(audio).toHaveJSProperty("paused", false);
  await expect(page.locator("#pendopo h1")).toBeFocused();
  await expect(cover).toHaveCount(0);
  const results = await page.evaluate(() => ({
    ...(window as Window & { javaMetrics?: { lcp: number; shift: number } }).javaMetrics,
    opening: performance.getEntriesByName("java-open")[0].duration,
  }));
  console.log("Javanese local Chromium", results, "resource transfer bytes before click", bytes);
  expect(results.opening).toBeGreaterThanOrEqual(2000);
  expect(results.opening).toBeLessThanOrEqual(2800);
  await expect(audio).toHaveJSProperty("loop", true);
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0);
  await page.getByLabel("Jeda musik").click();
  await expect(audio).toHaveJSProperty("paused", true);
  await page.getByLabel("Putar musik").click();
  await page.getByLabel("Pengaturan musik").click();
  await expect(page.locator("[data-music]")).toContainText("Serambi — Javanese Instrumental");
  await page.getByRole("slider").press("End");
  await expect(audio).toHaveJSProperty("volume", 1);
  await page.keyboard.press("Escape");
  await page.locator("nav a[href='#acara']").click();
  await expect(page.locator("#acara")).toBeFocused();
  const ceremonies = page.locator("#acara").getByRole("link", { name: /Google Calendar/ });
  await expect(ceremonies).toHaveCount(2);
  expect(
    await ceremonies.evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get("dates")),
    ),
  ).toEqual(["20280819T020000Z/20280819T030000Z", "20280819T040000Z/20280819T070000Z"]);
  await expect(audio).toHaveJSProperty("paused", false);
  const handle = await audio.elementHandle();
  await page.getByRole("link", { name: "Kembali ke koleksi", exact: true }).click();
  await expect(page).toHaveURL(/\/templates$/);
  await expect.poll(() => handle!.evaluate((el) => (el as HTMLAudioElement).paused)).toBe(true);
});

test("eleven viewports, two-column gifts, real image decoding and long copy", async ({ page }, info) => {
  await page.goto(path + "?to=" + "M".repeat(80));
  for (const [width, height] of screens) {
    await page.setViewportSize({ width, height });
    const button = page.locator("[data-open-invitation]");
    await button.scrollIntoViewIfNeeded();
    await expect(button).toBeInViewport({ ratio: 1 });
    expect(
      await page.locator("[data-showcase=cover]").evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  }
  await page.locator("[data-open-invitation]").click();
  await expect(page.locator("#pendopo h1")).toBeFocused();
  await expect(page.getByRole("timer").locator("b")).toHaveCount(4);
  await page.evaluate(async () => {
    for (const image of document.images) {
      image.scrollIntoView({ behavior: "instant" });
      await image.decode();
    }
  });
  await expect(page.locator("#galeri img")).toHaveCount(8);
  for (const [width, height] of screens) {
    await page.setViewportSize({ width, height });
    await page.locator("#hadiah").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    const cards = await page
      .locator("#hadiah article")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
    expect(cards).toHaveLength(4);
    expect(cards[0].top).toBe(cards[1].top);
    expect(cards[2].top).toBe(cards[3].top);
    expect(cards[0].left).toBe(cards[2].left);
    expect(cards[1].left).toBe(cards[3].left);
    expect(cards[0].right).toBeLessThan(cards[1].left);
    expect(
      await page.evaluate(() => {
        const dock = document.querySelector("nav")!,
          rect = dock.getBoundingClientRect();
        const player = document.querySelector("[data-music]")!.getBoundingClientRect();
        return (
          dock.scrollWidth <= dock.clientWidth &&
          (rect.right <= player.left || rect.top >= player.bottom) &&
          document.documentElement.scrollWidth <= innerWidth
        );
      }),
      `${width} × ${height}`,
    ).toBe(true);
    if ([320, 390, 1440].includes(width)) {
      for (const selector of [
        "#pendopo",
        "#mempelai",
        "#kisah",
        "#acara",
        "#panduan",
        "#galeri",
        "#rsvp",
        "#hadiah",
        "footer",
      ]) {
        const section = page.locator(selector);
        await section.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
        await page.screenshot({ path: info.outputPath(`${width}-${selector.replace("#", "")}.png`) });
      }
    }
  }
  await page.setViewportSize({ width: 320, height: 568 });
  await page
    .locator("h1,#mempelai h3,#acara p,#hadiah p,address")
    .evaluateAll((els) => els.forEach((el) => (el.textContent = "NamaPanjang0123456789".repeat(10))));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("guest letter, attendance, visibility, privacy, both clipboard actions", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(path + "?to=Bapak+Wildan");
  await page.locator("[data-open-invitation]").click();
  const menu = page.locator("nav button");
  await menu.click();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator("h1").click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.locator("nav a[href='#panduan']").click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "Salin tautan" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(new URL(path, page.url()).href);
  const form = page.locator("#rsvp form"),
    submit = form.getByRole("button");
  await form.locator("[name=name]").fill("  ");
  await form.locator("textarea").fill("Selamat!");
  await submit.click();
  await expect(form.getByRole("status")).toContainText("Periksa");
  await form.locator("[name=name]").fill("Tamu QA");
  await form.locator("[name=guestCount]").fill("3");
  await submit.click();
  await expect(submit).toBeDisabled();
  const note = page.locator("#ucapan article");
  await expect(note).toHaveCount(1);
  await expect(note).toContainText("3 tamu");
  await expect(note).toContainText("Selamat!");
  expect(
    await page.evaluate(() => {
      const box = (sel: string) => document.querySelector(sel)!.getBoundingClientRect();
      return box("#rsvp form").bottom <= box("#ucapan").top && box("#ucapan").bottom <= box("#hadiah").top;
    }),
  ).toBe(true);
  for (const [label, value] of [
    ["Salin Rekening", "0000000001"],
    ["Salin Alamat", "Bagas\nJl. Contoh Pria No. 00\nSurakarta, Jawa Tengah"],
  ]) {
    const buttons = page.getByRole("button", { name: label });
    await expect(buttons).toHaveCount(2);
    await buttons.first().click();
    expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r\n", "\n")).toBe(value);
  }
});

test("audio error, missing artwork, swipe and keyboard focus restore", async ({ page }) => {
  await page.route(/javanese\.mp3|gallery(?:%2F|\/)gallery-01\.webp/i, (r) => r.abort());
  await enter(page);
  await expect(page.getByLabel("Putar musik")).toBeVisible();
  await expect(page.locator("[data-music] [role=status]")).toHaveText(/musik/i);
  const photo = page.locator("#galeri button").first();
  await photo.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("img")).toContainText("saling menatap");
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await dialog
    .locator("div")
    .first()
    .evaluate((target) => {
      const point = (clientX: number) => new Touch({ identifier: 1, clientX, clientY: 100, target });
      target.dispatchEvent(new TouchEvent("touchstart", { touches: [point(205)], bubbles: true }));
      target.dispatchEvent(new TouchEvent("touchend", { changedTouches: [point(40)], bubbles: true }));
    });
  await expect(dialog).toContainText("2 / 8");
  await expect(dialog.locator("img")).toHaveAttribute("aria-busy", "false");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("3 / 8");
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
});
