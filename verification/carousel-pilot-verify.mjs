import { execFile } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9333;
const profile = await mkdtemp(join(tmpdir(), "inko-carousel-"));
const browser = execFile(edge, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--disable-gpu",
  "--no-first-run",
  "--no-default-browser-check",
  "about:blank",
]);

let socket;
let nextId = 0;
const pending = new Map();
const runtimeErrors = [];

async function getJson(path) {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}${path}`);
      if (response.ok) return response.json();
    } catch {}
    await delay(200);
  }
  throw new Error(`CDP endpoint unavailable: ${path}`);
}

function send(method, params = {}) {
  const id = ++nextId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function navigate(url) {
  await send("Page.navigate", { url });
  await delay(1200);
}

async function viewport(width, height, mobile = false) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile,
    screenWidth: width,
    screenHeight: height,
  });
}

const page = (await getJson("/json/list")).find((entry) => entry.type === "page");
socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const waiter = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) waiter.reject(new Error(message.error.message));
    else waiter.resolve(message.result);
  }
  if (message.method === "Runtime.exceptionThrown") runtimeErrors.push(message.params.exceptionDetails.text);
});

await send("Page.enable");
await send("Runtime.enable");

const targetUrl = "http://127.0.0.1:3001/products/oil-resistant-labels";
const fallbackUrl = "http://127.0.0.1:3001/products/waterproof-condensation-resistant-labels";
const inspectTarget = `(() => {
  const rect = (node) => node ? Object.fromEntries(["left","top","right","bottom","width","height"].map((key) => [key, Number(node.getBoundingClientRect()[key].toFixed(2))])) : null;
  const carousel = document.querySelector('[aria-roledescription="carousel"]');
  const trust = [...document.querySelectorAll("section")].find((node) => node.textContent.includes("FORMULA IDENTIFIED") && node.textContent.includes("PASS CRITERIA AGREED"));
  const floating = document.querySelector('a[aria-label="Chat on WhatsApp"]')?.closest(".fixed");
  const overlap = trust && floating ? !(floating.getBoundingClientRect().right <= trust.getBoundingClientRect().left || floating.getBoundingClientRect().left >= trust.getBoundingClientRect().right || floating.getBoundingClientRect().bottom <= trust.getBoundingClientRect().top || floating.getBoundingClientRect().top >= trust.getBoundingClientRect().bottom) : false;
  const controls = carousel ? [...carousel.querySelectorAll("button")].map((node) => ({ label: node.getAttribute("aria-label"), current: node.getAttribute("aria-current"), rect: rect(node) })) : [];
  const caption = carousel ? carousel.querySelector("span.text-xs")?.textContent?.trim() : null;
  const images = carousel ? [...carousel.querySelectorAll("img")].map((node) => ({ src: node.currentSrc || node.src, complete: node.complete, naturalWidth: node.naturalWidth, naturalHeight: node.naturalHeight })) : [];
  const h1 = document.querySelector("h1");
  return {
    viewport: { width: innerWidth, height: innerHeight },
    documentWidth: document.documentElement.scrollWidth,
    carouselCount: document.querySelectorAll('[aria-roledescription="carousel"]').length,
    carouselRect: rect(carousel),
    h1Rect: rect(h1),
    h1Text: h1?.textContent?.trim(),
    controls,
    current: controls.find((item) => item.current === "true")?.label ?? null,
    caption,
    images,
    productDetailCount: [...document.querySelectorAll("p")].filter((node) => node.textContent.trim() === "Product detail").length,
    trustRect: rect(trust),
    floatingRect: rect(floating),
    floatTrustOverlap: overlap,
  };
})()`;

try {
  await viewport(1440, 900, false);
  await navigate(targetUrl);
  const desktopInitial = await evaluate(inspectTarget);
  await evaluate(`document.querySelector('button[aria-label="Pause image rotation"]')?.click(); document.querySelector('button[aria-label="Show next image"]')?.click()`);
  await delay(600);
  const desktopAfterClick = await evaluate(inspectTarget);

  await navigate(targetUrl);
  const autoBefore = await evaluate(inspectTarget);
  await delay(6500);
  const autoAfter = await evaluate(inspectTarget);

  await viewport(390, 844, true);
  await navigate(targetUrl);
  const mobile = await evaluate(inspectTarget);

  await viewport(1440, 900, false);
  await navigate(fallbackUrl);
  const fallback = await evaluate(`(() => {
    const hero = [...document.querySelectorAll("section")].find((node) => node.querySelector("h1"));
    return {
      viewport: { width: innerWidth, height: innerHeight },
      documentWidth: document.documentElement.scrollWidth,
      carouselCount: document.querySelectorAll('[aria-roledescription="carousel"]').length,
      carouselControlCount: document.querySelectorAll('button[aria-label^="Show image"], button[aria-label="Show previous image"], button[aria-label="Show next image"], button[aria-label="Pause image rotation"], button[aria-label="Resume image rotation"]').length,
      heroImageCount: hero ? hero.querySelectorAll("img").length : null,
      heroImageLoaded: hero ? [...hero.querySelectorAll("img")].map((img) => ({ complete: img.complete, naturalWidth: img.naturalWidth })) : [],
    };
  })()`);

  console.log(JSON.stringify({ desktopInitial, desktopAfterClick, autoBefore, autoAfter, mobile, fallback, runtimeErrors }, null, 2));
} finally {
  socket?.close();
  browser.kill();
  await rm(profile, { recursive: true, force: true });
}
