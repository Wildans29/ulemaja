import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { catalogItems } from "../../invitations/registry";

const products = catalogItems();
const widths = [320,360,375,390,430,768,1024,1440,1920];

async function fits(page:Page) {
  // Measure after resize handlers and the following layout have both run.
  const {content,viewport,overflow} = await page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
    const content = document.documentElement.scrollWidth;
    const overflow = content > innerWidth ? [...document.querySelectorAll("main *")].filter(el=>el.getBoundingClientRect().right>innerWidth).slice(0,12).map(el=>`${el.tagName}.${el.getAttribute("class")}`) : [];
    return {content,viewport:innerWidth,overflow};
  });
  expect(content,`Horizontal overflow at ${viewport}px: ${overflow.join(", ")}`).toBeLessThanOrEqual(viewport);
}

test.beforeEach(async ({page})=>{
  await page.route("https://www.google.com/maps**", route=>route.fulfill({contentType:"text/html",body:"Peta contoh"}));
});

test("catalog journey, search and filters", async ({page})=>{
  await page.goto("/");
  await page.getByRole("link",{name:/Jelajahi Template/i}).first().click();
  await page.getByLabel("Cari desain undangan").fill("Javanese");
  await expect(page.getByText("Menampilkan 1 desain")).toBeVisible();
  await page.getByLabel("Urutkan atau filter desain").selectOption("Gratis");
  await expect(page.getByText("Desain tidak ditemukan.")).toBeVisible();
  await page.getByRole("button",{name:"Reset pencarian"}).click();
  await expect(page.getByText("Menampilkan 11 desain")).toBeVisible();
});

test("public landing pages fit the responsive matrix",async({page})=>{
  for (const path of ["/","/templates",...products.filter(item=>item.edition<=6).map(item=>item.previewRoute)]) {
    await page.goto(path);
    for (const width of widths) {
      await page.setViewportSize({width,height:844});
      await fits(page);
    }
  }
});

test("eleven live products, alias, canonical metadata and genuine 404s",async({page,request})=>{
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(13);
  expect(sitemap).not.toContain("/demo/");
  expect(await (await request.get("/robots.txt")).text()).toContain("/sitemap.xml");
  expect((await request.get("/favicon.ico")).ok()).toBe(true);
  for (const item of products) {
    expect((await page.goto(item.previewRoute))?.status()).toBe(200);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href",new RegExp(`${item.previewRoute}$`));
    await expect(page.locator("meta[property='og:image']").first()).toHaveAttribute("content",new RegExp(`${item.slug}/preview-desktop.jpg$`));
    await page.getByRole("button",{name:"Desktop"}).click();
    await expect(page.getByAltText(`Tampilan desktop ${item.name}`)).toBeVisible();
    await page.getByRole("button",{name:"Ponsel"}).click();
    expect((await page.goto(item.demoRoute))?.status()).toBe(200);
    await expect(page.locator("[data-showcase=cover]")).toBeVisible();
    await expect(page.locator("meta[name=robots]").first()).toHaveAttribute("content",/noindex/);
    await expect(page.locator("meta[name=referrer]")).toHaveAttribute("content","no-referrer");
  }
  await page.goto("/templates/garden-of-love");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href",/the-minimalist$/);
  for (const prefix of ["demo","templates"]) {
    const res = await request.get(`/${prefix}/unknown-edition`);
    expect(res.status()).toBe(404);
    expect(await res.text()).toContain("Halaman tidak ditemukan");
  }
});

test("recipients are local to each navigation and shown as text",async({page})=>{
  for (const [query,name] of [["to=Bapak+Andi","Bapak Andi"],["to=Ibu+Sari","Ibu Sari"],["to=","Tamu Undangan"],
    ["to=A&to=B","Tamu Undangan"],["to="+encodeURIComponent("<script>🌸</script>"),"<script>🌸</script>"],
    ["to="+"A".repeat(300),"A".repeat(80)]]) {
    await page.goto(`/demo/garden-of-love?${query}`);
    await expect(page.locator("[data-showcase=cover]")).toContainText(name);
  }
});

test("simultaneous requests do not share recipient data",async({request})=>{
  const [andi,sari] = await Promise.all(["Bapak+Andi","Ibu+Sari"].map(async name=>(await request.get(`/demo/the-eternal?to=${name}`)).text()));
  expect(andi).toContain("Bapak Andi"); expect(andi).not.toContain("Ibu Sari");
  expect(sari).toContain("Ibu Sari"); expect(sari).not.toContain("Bapak Andi");
});

test("unparseable event start shows a stable fallback",async({page})=>{
  await page.addInitScript(()=>{
    const parse = Date.parse;
    Date.parse = text => text === "2028-12-09T08:00:00+07:00" ? NaN : parse(text);
  });
  await page.goto("/demo/the-eternal");
  await page.locator("[data-open-invitation]").click();
  await expect(page.getByText("Tanggal belum ditentukan.")).toBeVisible();
  await expect(page.getByRole("timer")).toContainText("00");
});

test("calendar-day boundaries in Jakarta",async({page})=>{
  for (const [time, status] of [
    ["2028-12-08T15:00:00Z", ""],["2028-12-09T00:00:00Z","Hari pernikahan telah tiba."],
    ["2028-12-09T01:00:01Z","Acara sedang berlangsung."],["2028-12-09T06:00:01Z","Acara telah selesai."],
  ]) {
    await page.clock.setFixedTime(new Date(time));
    await page.goto("/demo/the-eternal");
    await page.locator("[data-open-invitation]").click();
    await expect(page.getByRole("timer")).toBeVisible();
    if (status) await expect(page.getByText(status,{exact:false}).first()).toBeVisible();
    else await expect(page.getByText(/Hari pernikahan telah tiba|Acara telah selesai/)).toHaveCount(0);
  }
});

test("missing lightbox asset and touch gesture", async({page})=>{
  await page.route(/gallery-01(?:\.|%2E)jpg/i,route=>route.abort());
  await page.goto("/demo/the-minimalist");
  await page.locator("[data-open-invitation]").click();
  const trigger = page.locator("#galeri button").first();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("img",{name:/Kedua pengantin saling menatap/})).toHaveText("Kedua pengantin saling menatap, dengan buket bunga di antara mereka.");
  const frame = dialog.locator("div").first();
  await frame.evaluate(target=>{
    const point = (x:number) => new Touch({target,identifier:1,clientX:x,clientY:120});
    target.dispatchEvent(new TouchEvent("touchstart",{bubbles:true,touches:[point(200)]}));
    target.dispatchEvent(new TouchEvent("touchend",{bubbles:true,changedTouches:[point(65)]}));
  });
  await expect(dialog).toContainText("2 / 6");
  await dialog.getByRole("button",{name:"Tutup galeri"}).click();
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(()=>document.body.style.overflow)).not.toBe("hidden");
});

for (const item of products.filter(item=>item.edition<=6)) {
  test(`${item.name}: cover, nine widths, guide, RSVP, gallery and gift`,async({page,context},info)=>{
    await context.grantPermissions(["clipboard-read","clipboard-write"]);
    await page.goto(`${item.demoRoute}?to=Ibu+Sari&other=private`);
    const open = page.locator("[data-open-invitation]");
    await expect(open).toBeVisible();
    for (const width of widths) {
      await page.setViewportSize({width,height:width===320 ? 480 : 844});
      await open.scrollIntoViewIfNeeded();
      await expect(open).toBeInViewport();
      await fits(page);
    }
    await open.click();
    const gallery = page.locator("section:is(#galeri,#gallery) button");
    await expect(gallery).toHaveCount(item.slug==="the-javanese" ? 8 : 6);
    for (const width of widths) {
      await page.setViewportSize({width,height:width===320 ? 480 : 844});
      await fits(page);
    }
    await page.setViewportSize({width:320,height:480});
    const menu = page.getByRole("button",{name:"Buka menu"});
    if (await menu.isVisible()) await menu.click();
    const mobileLink = page.locator("nav a[href='#kisah']:visible").first();
    await mobileLink.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#kisah")).toBeFocused();
    await expect(page).toHaveURL(/#kisah$/);
    // Stress the real layout with fictional copy without adding a fixture route.
    const stress = page.locator("section:is(#couple,#mempelai) :is(h2,h3), section:is(#event,#acara) p");
    const original = await stress.allTextContents();
    await stress.evaluateAll(nodes=>nodes.forEach(node=>{ node.textContent="NamaPanjang".repeat(12)+" Alamat fiktif ".repeat(12); }));
    await fits(page);
    await stress.evaluateAll((nodes,values)=>nodes.forEach((node,i)=>{node.textContent=values[i];}),original);
    await page.setViewportSize({width:1920,height:844});
    const guide = page.locator("#panduan");
    const hasDock = ["the-minimalist","the-javanese"].includes(item.slug);
    if (hasDock) {
      await expect(menu).toHaveAttribute("aria-expanded","false");
      await menu.click();
    }
    await page.locator("nav a[href='#panduan']:visible").first().click();
    await expect(page).toHaveURL(/#panduan$/);
    await expect(guide).toBeFocused();
    await expect(hasDock ? menu : page.locator("nav a[href='#panduan']:visible").first()).toHaveAttribute("aria-current","location");
    const share = guide.getByRole("link",{name:/WhatsApp/});
    expect(new URL((await share.getAttribute("href"))!).searchParams.get("text")).toMatch(new RegExp(`${item.demoRoute}$`));
    await guide.getByLabel("Jenis tautan").selectOption("personal");
    await guide.getByRole("button",{name:"Salin tautan"}).click();
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toMatch(/\?to=Ibu\+Sari$/);
    const download = page.waitForEvent("download");
    await guide.getByRole("button",{name:/Unduh kalender/}).click();
    const file = await readFile((await (await download).path())!,"utf8");
    const dates = new URL((await guide.getByRole("link",{name:/Google Calendar/}).getAttribute("href"))!).searchParams.get("dates")!.split("/");
    expect(file).toContain(`DTSTART:${dates[0]}\r\nDTEND:${dates[1]}`);
    await page.locator("input[name=name]").fill("Tamu QA");
    await page.locator("[name=guestCount]").fill("2");
    await page.locator("[name=attendance]").selectOption("Tidak hadir");
    await expect(page.locator("[name=guestCount]")).toHaveCount(0);
    await page.locator("[name=attendance]").selectOption("Hadir");
    await expect(page.locator("[name=guestCount]")).toHaveValue("");
    await page.locator("[name=message]").fill("Salam dari keluarga fiktif.");
    await page.locator("form button").last().click();
    await expect(page.locator("article").filter({hasText:"Tamu QA"}).first()).toContainText("Salam dari keluarga fiktif.");
    if (!hasDock) await page.getByText("Transfer Bank",{exact:true}).click();
    await page.getByRole("button",{name:hasDock?"Salin Rekening":"Salin Nomor Rekening"}).first().click();
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(hasDock?"0000000001":"0000DEMO01");
    await gallery.first().click();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("dialog")).toContainText(item.slug==="the-javanese"?"2 / 8":"2 / 6");
    await page.keyboard.press("Escape");
    await expect(gallery.first()).toBeFocused();
    await expect(page.locator("iframe[loading=lazy]")).toHaveAttribute("referrerpolicy","no-referrer");
    for (const width of [390,1440]) {
      await page.setViewportSize({width,height:844});
      await page.locator("#kisah").evaluate(el=>el.scrollIntoView({block:"start"}));
      await page.screenshot({path:info.outputPath(`story-${width}.png`)});
    }
  });
}
