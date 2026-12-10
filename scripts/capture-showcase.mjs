import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { mkdtemp, rm, writeFile, rename } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { setTimeout as delay } from "node:timers/promises";

const require = createRequire(import.meta.url);
const width = 390;
const height = 844;
const timeout = 30_000;

function browserPath() {
  const candidates = [
    process.env.SHOWCASE_BROWSER,
    ...[process.env.ProgramFiles, process.env["ProgramFiles(x86)"], process.env.LOCALAPPDATA]
      .filter(Boolean).flatMap(dir => [
        path.join(dir, "Microsoft/Edge/Application/msedge.exe"),
        path.join(dir, "Google/Chrome/Application/chrome.exe"),
      ]),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome",
  ];
  const executable = candidates.find(candidate => candidate && existsSync(candidate));
  if (!executable) throw Error("Atur SHOWCASE_BROWSER ke executable Edge, Chrome, atau Chromium.");
  return executable;
}

// Both processes request ephemeral ports. Read their actual endpoints rather
// than attaching to an existing browser or accidentally capturing another app.
function endpoint(child, stream, pattern) {
  return new Promise((resolve, reject) => {
    let output = "";
    const timer = setTimeout(() => reject(Error(`Startup timeout: ${output}`)), timeout);
    function finish(error, value) {
      clearTimeout(timer);
      stream.off("data", read);
      child.off("error", failed);
      child.off("exit", exited);
      if (error) reject(error); else resolve(value);
    }
    function failed(error) { finish(error); }
    function exited(code) { finish(Error(`Startup gagal (${code}): ${output}`)); }
    function read(chunk) {
      output = (output + chunk).slice(-4000);
      const match = output.match(pattern);
      if (match) finish(null, match[1]);
    }
    stream.on("data", read);
    child.once("error", failed);
    child.once("exit", exited);
  });
}

async function connect(url) {
  const socket = new WebSocket(url);
  await once(socket, "open", { signal: AbortSignal.timeout(timeout) });
  let id = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    const job = pending.get(message.id);
    if (!job) return;
    clearTimeout(job.timer);
    pending.delete(message.id);
    if (message.error) job.reject(Error(message.error.message)); else job.resolve(message.result);
  };
  socket.onclose = () => {
    for (const job of pending.values()) {
      clearTimeout(job.timer);
      job.reject(Error("Browser terputus."));
    }
    pending.clear();
  };
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const key = ++id;
      const timer = setTimeout(() => { pending.delete(key); reject(Error(`Timeout: ${method}`)); }, timeout);
      pending.set(key, { resolve, reject, timer });
      socket.send(JSON.stringify({ id: key, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  }
  async function wait(expression) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (await evaluate(`Boolean(${expression})`)) return;
      await delay(100);
    }
    throw Error(`Elemen demo belum siap: ${expression}`);
  }
  return { send, evaluate, wait };
}

async function capture(page, base, slug) {
  const pathname = `/demo/${slug}`;
  await page.send("Page.navigate", { url: base + pathname });
  await page.wait(`location.pathname === ${JSON.stringify(pathname)} && document.readyState === "complete" && document.querySelector('[data-showcase="cover"]')?.getBoundingClientRect().height > 0`);

  async function screenshot(format = "webp") {
    await page.evaluate(`(async () => {
      await document.fonts.ready;
      const visible = [...document.images].filter(image => {
        const rect = image.getBoundingClientRect();
        return rect.width && rect.top < innerHeight && rect.bottom > 0;
      });
      await Promise.all(visible.map(image => image.decode()));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    })()`);
    const shot = await page.send("Page.captureScreenshot", { format, quality: 88 });
    return Buffer.from(shot.data, "base64");
  }

  const cover = await screenshot();
  // Re-attempt the opening button while React hydrates; inline covers already
  // have their content mounted and do not need a click.
  await page.wait(`(() => {
    if (document.querySelector('[data-showcase="content"]')) return true;
    document.querySelector("button[data-open-invitation]")?.click();
    return false;
  })()`);
  await page.evaluate(`document.querySelector('[data-showcase="content"]').scrollIntoView({behavior:"instant"})`);
  const content = await screenshot();
  await page.send("Emulation.setDeviceMetricsOverride", {width:1200,height:630,deviceScaleFactor:1,mobile:false});
  await page.evaluate(`document.querySelector('[data-showcase="content"]').scrollIntoView({behavior:"instant"})`);
  const desktop = await screenshot("jpeg");
  await page.send("Emulation.setDeviceMetricsOverride", {width,height,deviceScaleFactor:1,mobile:true});
  const directory = path.join("public/images/templates", slug);
  const stage = await mkdtemp(path.join(directory, ".capture-"));
  try {
    for (const [name, bytes] of [["cover", cover], ["content", content]]) {
      await writeFile(path.join(stage, `preview-${name}.webp`), bytes);
    }
    await writeFile(path.join(stage,"preview-desktop.jpg"),desktop);
    for (const name of ["preview-cover.webp", "preview-content.webp", "preview-desktop.jpg"]) {
      await rename(path.join(stage, name), path.join(directory, name));
    }
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
  console.log(`${slug}: 2 WebP (${width} × ${height}) + desktop JPEG (1200 × 630)`);
}

async function main() {
  const selected = process.argv.slice(2);
  if (selected.length > 1 || selected.some(slug => !/^[a-z0-9-]+$/.test(slug))) {
    throw Error("Gunakan npm run showcase:capture [-- nama-template].");
  }
  if (!existsSync(".next/BUILD_ID")) throw Error("Jalankan npm run build terlebih dahulu.");
  const executable = browserPath();
  const profile = await mkdtemp(path.join(tmpdir(), "ulemaja-showcase-"));
  let browser, server, page;
  try {
    server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", "0"], { stdio: ["ignore", "pipe", "inherit"] });
    const base = await endpoint(server, server.stdout, /Local:\s+(http:\/\/127\.0\.0\.1:\d+)\s/);
    browser = spawn(executable, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
      "--disable-extensions", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
    const debuggerUrl = await endpoint(browser, browser.stderr, /DevTools listening on (ws:\/\/[^\s]+)\s/);
    const tabs = await (await fetch(`http://${new URL(debuggerUrl).host}/json/list`)).json();
    page = await connect(tabs.find(tab => tab.type === "page").webSocketDebuggerUrl);
    await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: true });
    await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await page.send("Page.navigate", { url: `${base}/templates` });
    await page.wait(`document.querySelector('article a[href^="/demo/"]')`);
    const slugs = await page.evaluate(`[...document.querySelectorAll('article a[href^="/demo/"]')].map(a => a.pathname.slice(6))`);
    for (const slug of selected.length ? selected : new Set(slugs)) {
      if (!slugs.includes(slug) || !/^[a-z0-9-]+$/.test(slug)) throw Error(`Slug tidak terdaftar: ${slug}`);
      await capture(page, base, slug);
    }
  } finally {
    if (browser && browser.exitCode === null && browser.pid) {
      const stopped = once(browser, "exit", { signal: AbortSignal.timeout(5000) }).catch(() => {});
      if (page) await page.send("Browser.close").catch(() => {}); else browser.kill();
      await stopped;
      if (browser.exitCode === null) browser.kill();
    }
    server?.kill();
    // On Windows the browser's Crashpad helper can outlive its parent briefly.
    await rm(profile, { recursive: true, force: true, maxRetries: 16, retryDelay: 250 });
  }
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
