import { expect, test, type Page } from "@playwright/test";

const route = "/demo/the-minimalist";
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

const runtimeErrors = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (response) => {
    if (response.status() >= 400 && new URL(response.url()).origin === new URL(page.url()).origin)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.route("https://www.google.com/maps**", (r) =>
    r.fulfill({ contentType: "text/html", body: "Peta contoh" }),
  );
  page.on("console", (message) => {
    if (message.type() === "error" && /hydration|IndexSizeError/i.test(message.text()))
      errors.push(message.text());
  });
  runtimeErrors.set(page, errors);
});

test.afterEach(async ({ page }) => {
  expect(runtimeErrors.get(page)).toEqual([]);
});

async function open(page: Page) {
  await page.getByRole("button", { name: "Buka Undangan" }).click();
  await expect(page.locator("[data-showcase=content] h1")).toBeFocused();
}

test("catalog to live invitation with motion enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/templates");
  await page.getByRole("link", { name: "Lihat detail The Minimalist" }).click();
  await page.getByRole("link", { name: /Lihat Live Preview/ }).click();
  await expect(page).toHaveURL(/\/demo\/the-minimalist$/);
  await expect(page.locator("[data-showcase=cover] img")).toHaveAttribute("src", /cover\.jpg/);
  await open(page);
  await expect(page.locator("[data-showcase=cover]")).toHaveCount(0);
  await expect(page.getByLabel("Jeda musik")).toBeVisible();
});

test("Jakarta countdown never goes below zero", async ({ page }) => {
  for (const [instant, status] of [
    ["2028-02-19T01:59:59Z", "Hari pernikahan telah tiba."],
    ["2028-02-19T02:00:00Z", "Acara sedang berlangsung."],
    ["2028-02-19T07:00:00Z", "Acara telah selesai."],
  ]) {
    await page.clock.setFixedTime(new Date(instant));
    await page.goto(route);
    await open(page);
    await expect(page.getByText(status, { exact: false })).toBeVisible();
    await expect(page.getByRole("timer").locator("b")).toHaveText([
      "00",
      "00",
      "00",
      instant.includes("01:59") ? "01" : "00",
    ]);
  }
});

test("real soundtrack, anchor history, settings and teardown", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("ulemaja:music-volume", "3.2"));
  await page.goto(`${route}?to=Ibu+Sari`);
  await expect(page.locator("[data-showcase=cover]")).toContainText("Ibu Sari");
  const audio = page.locator("audio");
  await expect(audio).toHaveCount(1);
  await expect(audio).toHaveJSProperty("paused", true);
  await expect(audio).toHaveJSProperty("currentTime", 0);
  await open(page);
  await expect(audio).toHaveJSProperty("paused", false);
  await expect(audio).toHaveJSProperty("loop", true);
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0);
  await expect(audio).toHaveJSProperty("volume", 1);
  await page.getByLabel("Pengaturan musik").click();
  await page.getByRole("slider").press("Home");
  await expect(audio).toHaveJSProperty("volume", 0);
  await page.getByRole("slider").press("ArrowRight");
  await expect(audio).toHaveJSProperty("volume", 0.05);
  expect(await page.evaluate(() => localStorage.getItem("ulemaja:music-volume"))).toBe("0.05");
  await page.keyboard.press("Escape");
  await page.getByLabel("Jeda musik").click();
  await expect(audio).toHaveJSProperty("paused", true);
  await page.getByLabel("Putar musik").click();
  await expect(audio).toHaveJSProperty("paused", false);
  for (const id of ["mempelai", "acara", "galeri", "rsvp", "hadiah"]) {
    const link = page.locator(`nav a[href="#${id}"]`);
    await link.click();
    await expect(page.locator(`#${id}`)).toBeFocused();
    await expect(link).toHaveAttribute("aria-current", "location");
  }
  await page.goBack();
  await expect(page).toHaveURL(/#rsvp$/);
  await expect(audio).toHaveJSProperty("paused", false);
  const element = await audio.elementHandle();
  await page.getByRole("link", { name: /Kembali ke koleksi/ }).click();
  await expect(page).toHaveURL(/\/templates$/);
  await expect.poll(() => element!.evaluate((el) => (el as HTMLAudioElement).paused)).toBe(true);
});

test("blocked playback is recoverable and menu closes outside, on Escape or selection", async ({ page }) => {
  await page.addInitScript(() => {
    const play = HTMLAudioElement.prototype.play;
    HTMLAudioElement.prototype.play = function () {
      HTMLAudioElement.prototype.play = play;
      return Promise.reject(new DOMException("Blocked", "NotAllowedError"));
    };
  });
  await page.goto(route);
  await open(page);
  const notice = page.getByText("Ketuk tombol musik untuk mencoba lagi.");
  await expect(notice).toBeVisible();
  await page.getByLabel("Putar musik").click();
  await expect(notice).toBeHidden();
  await expect(page.locator("audio")).toHaveJSProperty("paused", false);
  const menu = page.locator("nav button");
  await menu.click();
  await page.keyboard.press("Tab");
  await expect(page.locator('nav a[href="#kisah"]')).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator("h1").click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.locator('nav a[href="#panduan"]').click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toHaveAttribute("aria-current", "location");
  await expect(page.locator("#panduan")).toBeFocused();
});

test("eleven screens: photos decode, no overflow, aligned two-column gifts", async ({ page }, info) => {
  await page.goto(`${route}?to=${"M".repeat(80)}`);
  for (const [width, height] of screens) {
    await page.setViewportSize({ width, height });
    const button = page.locator("[data-open-invitation]");
    await page.locator("[data-showcase=cover] img").evaluate(async (img: HTMLImageElement) => {
      await img.decode();
      const frame = img.getBoundingClientRect();
      const scale = Math.max(frame.width / img.naturalWidth, frame.height / img.naturalHeight);
      const imageHeight = scale * img.naturalHeight;
      const offset = parseFloat(getComputedStyle(img).objectPosition.split(" ")[1]) / 100;
      const cropped = (imageHeight - frame.height) * offset;
      // Both heads in cover.jpg occupy the 13–28% vertical band.
      if (cropped > imageHeight * 0.13 || cropped + frame.height < imageHeight * 0.28)
        throw Error(`Head crop at ${innerWidth} × ${innerHeight}`);
    });
    await button.scrollIntoViewIfNeeded();
    await expect(button).toBeInViewport({ ratio: 1 });
    expect(
      await page.locator("[data-showcase=cover]").evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  }
  await open(page);
  await page.evaluate(async () => {
    for (const image of document.images) {
      image.scrollIntoView({ behavior: "instant" });
      await image.decode();
    }
  });
  await expect(page.locator("#galeri img")).toHaveCount(6);
  await expect(page.locator("footer img")).toHaveAttribute("src", /closing\.jpg/);
  await expect(page.locator("[data-showcase=content] img")).toHaveAttribute("src", /hero\.jpg/);
  for (const [width, height] of screens) {
    await page.setViewportSize({ width, height });
    await page.locator("#hadiah").scrollIntoViewIfNeeded();
    const boxes = await page
      .locator("#hadiah article")
      .evaluateAll((cards) => cards.map((el) => el.getBoundingClientRect().toJSON()));
    expect(boxes).toHaveLength(4);
    expect(boxes[0].top).toBe(boxes[1].top);
    expect(boxes[2].top).toBe(boxes[3].top);
    expect(boxes[0].right).toBeLessThan(boxes[1].left);
    expect(boxes[0].left).toBe(boxes[2].left);
    expect(boxes[1].left).toBe(boxes[3].left);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}`).toBe(
      true,
    );
    expect(
      await page.evaluate(() => {
        const dock = document.querySelector("nav")!.getBoundingClientRect();
        const music = document.querySelector("[data-music]")!.getBoundingClientRect();
        return dock.top >= music.bottom || dock.right <= music.left;
      }),
    ).toBe(true);
    if ([320, 1440].includes(width)) {
      for (const id of ["mempelai", "rsvp", "hadiah", "footer"]) {
        const section = page.locator(id === "footer" ? "main > footer" : `#${id}`);
        await section.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
        if (id === "footer") {
          await expect(page.locator("nav")).not.toBeInViewport();
          await expect(page.locator("[data-music]")).not.toBeInViewport();
        }
        await page.screenshot({ path: info.outputPath(`${id}-${width}.png`) });
      }
    }
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
    await expect(page.locator("nav")).toBeInViewport({ratio:1});
    await expect(page.locator("[data-music]")).toBeInViewport({ratio:1});
    expect(
      await page.evaluate(() => {
        const back = document.querySelector("main > footer a")!.getBoundingClientRect();
        return [document.querySelector("nav")!, document.querySelector("[data-music]")!].every(
          (control) => control.getBoundingClientRect().top > back.bottom,
        );
      }),
    ).toBe(true);
  }
  await page.setViewportSize({ width: 320, height: 568 });
  await page.locator("#hadiah article p, #hadiah address, h1").evaluateAll((elements) => {
    for (const el of elements) el.textContent = "1234567890123456789012345678901234567890";
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("guest notes follow RSVP, validation, attendance and both copy actions", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(route);
  await open(page);
  const form = page.locator("#rsvp form");
  const notes = page.getByRole("region", { name: "Ucapan tamu" });
  expect(
    await form.evaluate(
      (el) =>
        el.getBoundingClientRect().bottom <=
        document.querySelector('[aria-label="Ucapan tamu"]')!.getBoundingClientRect().top,
    ),
  ).toBe(true);
  const submit = form.getByRole("button");
  for (const [name, message] of [
    ["   ", "Salam"],
    ["QA", "   "],
  ]) {
    await form.locator("[name=name]").fill(name);
    await form.locator("textarea").fill(message);
    await submit.click();
    await expect(notes.locator("article")).toHaveCount(0);
    await expect(form.locator(":invalid")).toHaveCount(1);
  }
  await form.locator("[name=guestCount]").fill("3");
  await form.locator("textarea").fill("X".repeat(500));
  await submit.click();
  await expect(submit).toBeDisabled();
  await expect(notes.locator("article")).toHaveCount(1);
  await expect(notes).toContainText("3 tamu");
  await form.locator("[name=name]").fill("Tamu kedua");
  await form.locator("select").selectOption("Tidak hadir");
  await form.locator("textarea").fill("Selamat!");
  await submit.click();
  await expect(notes.locator("article").first()).toContainText("Tidak hadir");
  await expect(notes.locator("article").first()).not.toContainText(/\d+ tamu/);
  for (const [label, text] of [
    ["Salin Rekening", "0000000001"],
    ["Salin Alamat", "Raka\nJl. Contoh Pria No. 00\nBogor, Jawa Barat"],
  ]) {
    const buttons = page.getByRole("button", { name: label });
    await expect(buttons).toHaveCount(2);
    await buttons.first().click();
    // Windows writes CRLF to the native clipboard.
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied.replaceAll("\r\n", "\n")).toBe(text);
  }
});

test("lightbox wraps, locks scrolling and restores focus", async ({ page }) => {
  await page.goto(route);
  await open(page);
  const photo = page.locator("#galeri button").first();
  await photo.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Tutup galeri" })).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toContainText("6 / 6");
  await dialog.getByLabel("Foto berikutnya").click();
  await expect(dialog).toContainText("1 / 6");
  await expect(dialog.locator("img")).toHaveAttribute("aria-busy", "false");
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
});
