import { test, expect, type Page } from "@playwright/test";

const path = "/demo/the-enchanted";
const sizes = [
  [320, 568],
  [360, 800],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];
const issues = new WeakMap<Page, string[]>();
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  issues.set(page, errors);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && /hydration|react error #418|IndexSizeError/i.test(m.text()))
      errors.push(m.text());
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && res.url().startsWith("http://127.0.0.1:"))
      errors.push(`${res.status()} ${res.url()}`);
  });
  await page.route("https://www.google.com/maps**", (r) =>
    r.fulfill({ contentType: "text/html", body: "Peta simulasi" }),
  );
});
test.afterEach(({ page }) => {
  expect(issues.get(page)).toEqual([]);
});

test("Enchanted catalog, opening, music and exit", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/templates");
  await page.getByLabel("Cari desain undangan").fill("The Enchanted");
  await expect(page.getByText("Menampilkan 1 desain", { exact: true })).toBeVisible();
  await page.getByLabel("Lihat detail The Enchanted").click();
  await expect(page).toHaveURL(/\/templates\/the-enchanted$/);
  await expect(page.getByText(/A Fairytale Beneath the Moonlight/i)).toBeVisible({ timeout: 15000 });
  await page.getByRole("link", { name: /Lihat Live Preview/ }).click();
  await expect(page).toHaveURL(/\/demo\/the-enchanted$/);
  const audio = page.locator("audio");
  await expect(audio).toHaveCount(1);
  await expect(audio).toHaveAttribute("src", "/music/the-enchanted.mp3");
  await expect(audio).toHaveJSProperty("paused", true);
  await expect(page.locator("body")).toHaveCSS("overflow-y", "hidden");
  await page.locator("[data-open-invitation]").dblclick();
  await expect(page.locator("[data-showcase=cover]")).toHaveAttribute("data-opening", "true");
  await expect(audio).toHaveJSProperty("paused", false);
  await expect(page.locator("#home h1")).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow-y", "hidden");
  await expect(audio).toHaveJSProperty("loop", true);
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0);
  await page.getByLabel("Jeda musik").click();
  await expect(audio).toHaveJSProperty("paused", true);
  await page.getByLabel("Putar musik").click();
  await page.getByLabel("Pengaturan musik").click();
  await page.getByRole("slider").press("End");
  await expect(audio).toHaveJSProperty("volume", 1);
  await page.keyboard.press("Escape");
  await page.locator("nav a[href='#acara']").click();
  await expect(page.locator("#acara")).toBeFocused();
  await expect(audio).toHaveJSProperty("paused", false);
  const handle = await audio.elementHandle();
  await page.getByRole("link", { name: "Kembali ke koleksi" }).click();
  await expect(page).toHaveURL(/\/templates$/);
  await expect.poll(() => handle!.evaluate((el) => (el as HTMLAudioElement).paused)).toBe(true);
});
test("Enchanted responsive cover, decoded photos and gift alignment", async ({ page }, info) => {
  await page.goto(path + "?to=Bapak+Wildan");
  await expect(page.locator("[data-showcase=cover]")).toContainText("Bapak Wildan");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await expect(page.locator("[data-open-invitation]")).toBeInViewport({ ratio: 1 });
    await page.screenshot({ path: info.outputPath(`${width}-cover.png`) });
  }
  await page.locator("[data-open-invitation]").click();
  await expect(page.locator("#home h1")).toBeFocused();
  await page.evaluate(async () => {
    for (const img of document.images) {
      img.scrollIntoView({ behavior: "instant" });
      await img.decode();
    }
  });
  await expect(page.locator("#galeri img")).toHaveCount(6);
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())));
      const dock = document.querySelector("nav")!,
        d = dock.getBoundingClientRect(),
        music = document.querySelector("[data-music]")!.getBoundingClientRect();
      return [
        document.documentElement.scrollWidth <= innerWidth,
        dock.scrollWidth <= dock.clientWidth,
        music.bottom <= d.top || music.right <= d.left,
      ];
    });
    expect(layout, `${width} x ${height}`).toEqual([true, true, true]);
    const cards = await page
      .locator("#hadiah article")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
    expect(cards).toHaveLength(4);
    expect(cards[0].top).toBe(cards[1].top);
    expect(cards[2].top).toBe(cards[3].top);
    expect(cards[0].left).toBe(cards[2].left);
    expect(cards[0].right).toBeLessThan(cards[1].left);
    for (const selector of [320, 390, 1440].includes(width)
      ? ["#home", "#mempelai", "#acara", "#kisah", "#galeri", "#hadiah", "#rsvp", "footer"]
      : ["#home"]) {
      await page.locator(selector).evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await page.screenshot({ path: info.outputPath(`${width}-${selector.replace("#", "")}.png`) });
    }
  }
  await page.setViewportSize({ width: 320, height: 568 });
  await page
    .locator("h1,#mempelai h3,address")
    .evaluateAll((els) => els.forEach((el) => (el.textContent = "NamaYangPanjang".repeat(13))));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
test("layered scenes respond to input and sleep offscreen", async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.setViewportSize({width:1440,height:900});
  await page.goto(path);
  const canvas = page.locator("[data-showcase=cover] [data-moonlit-scene]");
  await expect(page.locator("body")).toHaveCSS("overflow-y","hidden");
  await expect(canvas).not.toHaveAttribute("data-paused","");
  await page.mouse.move(1320,350);
  await expect.poll(()=>canvas.evaluate(el=>Number(el.style.getPropertyValue("--drift")))).toBeGreaterThan(.4);
  await expect(page.locator("#rsvp")).toHaveCount(0);
  await page.locator("[data-open-invitation]").click();
  await expect(page.locator("#home h1")).toBeFocused();
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>window.scrollBy({top:160,behavior:"instant"}));
  const heroScene = page.locator("#home > [aria-hidden=true]").first();
  await expect.poll(()=>heroScene.evaluate(el=>Math.abs(Number(el.style.getPropertyValue("--rise"))))).toBeGreaterThan(.05);
  await page.locator("#kisah").scrollIntoViewIfNeeded();
  await expect(heroScene).toHaveAttribute("data-paused","");
  await expect(page.locator("#kisah svg path[pathLength='1']")).toHaveCount(1);
  expect(await page.locator("#rsvp,#ucapan,#hadiah").evaluateAll(nodes=>nodes.map(node=>node.id))).toEqual(["rsvp","ucapan","hadiah"]);
});
test("opening does not wait for the soundtrack; a guest can cancel buffering and resume", async ({ page }) => {
  let release!: () => void;
  const held = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/music/the-enchanted.mp3", async route => {
    await held;
    await route.continue();
  });
  try {
    await page.goto(path);
    await page.locator("[data-open-invitation]").click();
    await expect(page.locator("#home h1")).toBeFocused();
    await expect(page.locator("[data-music] [role=status]")).toHaveText("Memuat musik…");
    await page.getByLabel("Jeda musik").click();
    await expect(page.locator("audio")).toHaveJSProperty("paused", true);
    release();
    await page.getByLabel("Putar musik").click();
    await expect.poll(() => page.locator("audio").evaluate(el => (el as HTMLAudioElement).currentTime)).toBeGreaterThan(0);
  } finally {
    release();
  }
});
test("Enchanted calendar, directions, copy actions, gallery and wishes", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(path + "?to=" + "M".repeat(80));
  await page.locator("[data-open-invitation]").click();
  await expect(page.getByRole("timer").locator("b")).toHaveCount(4);
  await expect(page.getByRole("link", { name: /Buka Google Maps/ })).toHaveAttribute("href", /maps\/search/);
  await expect(page.getByRole("link", { name: /Google Calendar/ })).toHaveAttribute(
    "href",
    /calendar.google.com/,
  );
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /Unduh kalender/ }).click();
  expect((await download).suggestedFilename()).toBe("the-enchanted.ics");
  await page.locator("nav button").click();
  await page.locator("nav a[href='#kisah']").press("Enter");
  await expect(page.locator("#kisah")).toBeFocused();
  const photo = page.locator("#galeri button").first();
  await photo.click();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("2 / 6");
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
  for (const [name, value] of [
    ["Salin Rekening", "0000000001"],
    ["Salin Alamat", "Contoh Pinus"],
  ]) {
    const actions = page.getByRole("button", { name });
    await expect(actions).toHaveCount(2);
    await actions.first().click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(value);
  }
  const form = page.locator("form");
  await form.locator("input[name=name]").fill("  ");
  await form.locator("textarea").fill("Selamat!");
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toContainText("Periksa");
  await form.locator("input[name=name]").fill("Keluarga QA");
  await form.locator("select").selectOption("Tidak hadir");
  await expect(form.locator("[name=guestCount]")).toHaveCount(0);
  await form.locator("select").selectOption("Hadir");
  await form.locator("[name=guestCount]").fill("2");
  await form.getByRole("button").click();
  await expect(page.locator("#ucapan article")).toContainText("2 tamu");
  await expect(page.locator("#ucapan article")).toContainText("Selamat!");
  expect(
    await page.evaluate(
      () =>
        document.querySelector("form")!.getBoundingClientRect().bottom <=
        document.querySelector("#ucapan")!.getBoundingClientRect().top,
    ),
  ).toBe(true);
});
test("Enchanted missing media recovers with accessible fallback", async ({ page }) => {
  await page.route(/gallery-01\.webp|the-enchanted\.mp3/, (r) => r.abort());
  await page.goto(path);
  await page.locator("[data-open-invitation]").click();
  await expect(page.locator("[data-music] [role=status]")).toContainText(/musik/i);
  await page.locator("#galeri button").first().click();
  await expect(page.getByRole("dialog").getByRole("img")).toContainText("saling menatap");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog img")).toHaveAttribute("aria-busy", "false");
});
