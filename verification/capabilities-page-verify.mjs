import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const require = createRequire(import.meta.url);
const WebSocket = require("next/dist/compiled/ws");

const baseUrl = "http://127.0.0.1:3001";
const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9556;
const profile = await mkdtemp(join(tmpdir(), "inko-capabilities-"));
const browser = execFile(edge, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--disable-gpu",
  "--disable-features=Translate,TranslateUI",
  "--lang=en-US",
  "--no-first-run",
  "--no-default-browser-check",
  "about:blank",
]);

let socket;
let nextId = 0;
const pending = new Map();
const runtimeErrors = [];
const consoleErrors = [];

async function getJson(path) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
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
  await delay(1800);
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
  if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
    consoleErrors.push(message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
  }
});

await send("Page.enable");
await send("Runtime.enable");

const inspectCapabilities = `(() => {
  const rect = (node) => node ? Object.fromEntries(["left","top","right","bottom","width","height"].map((key) => [key, Number(node.getBoundingClientRect()[key].toFixed(2))])) : null;
  const visible = [...document.querySelectorAll("main h1, main h2, main h3, main p, main a, main img")].filter((node) => {
    const style = getComputedStyle(node);
    const box = node.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0;
  });
  const clipped = visible.filter((node) => {
    const box = node.getBoundingClientRect();
    if (box.left < -0.5 || box.right > innerWidth + 0.5) return true;
    let parent = node.parentElement;
    while (parent && parent !== document.body) {
      const style = getComputedStyle(parent);
      if ([style.overflowX, style.overflow].includes("hidden")) {
        const parentBox = parent.getBoundingClientRect();
        if (box.left < parentBox.left - 0.5 || box.right > parentBox.right + 0.5) return true;
      }
      parent = parent.parentElement;
    }
    return false;
  }).map((node) => ({ tag: node.tagName, text: node.textContent?.trim().replace(/\\s+/g, " ").slice(0, 80), alt: node.getAttribute("alt"), rect: rect(node) }));
  const ctas = [...document.querySelectorAll('main a')].filter((node) => node.textContent.includes("Start a specification review"));
  const related = ["/capabilities/printing-finishing", "/capabilities/machine-ready-roll-labels"].map((href) => ({ href, found: Boolean(document.querySelector('main a[href="' + href + '"]')) }));
  const images = [...document.querySelectorAll("main img")].map((node) => ({ alt: node.alt, complete: node.complete, naturalWidth: node.naturalWidth, naturalHeight: node.naturalHeight, rect: rect(node) }));
  const heroCopy = document.querySelector("main section h1")?.nextElementSibling;
  const evidenceCopy = [...document.querySelectorAll("main h3")].find((node) => node.textContent.trim() === "Construction-specific")?.nextElementSibling;
  return {
    url: location.href,
    title: document.title,
    h1Count: document.querySelectorAll("main h1").length,
    h1: document.querySelector("main h1")?.textContent?.trim() ?? null,
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    bodyText: document.body.innerText,
    ctas: ctas.map((node) => ({ text: node.textContent.trim().replace(/\\s+/g, " "), href: node.href, rect: rect(node) })),
    related,
    images,
    viewport: { width: innerWidth, height: innerHeight },
    documentWidth: document.documentElement.scrollWidth,
    documentHeight: document.documentElement.scrollHeight,
    hero: rect(document.querySelector("main section")),
    requiredInputs: rect(document.querySelector("#required-inputs")),
    textColors: {
      heroCopy: heroCopy ? getComputedStyle(heroCopy).color : null,
      evidenceCopy: evidenceCopy ? getComputedStyle(evidenceCopy).color : null,
    },
    clipped,
  };
})()`;

const inspectContact = `(() => {
  const form = document.querySelector("#project-form");
  const focusTitle = [...document.querySelectorAll("p")].find((node) => node.textContent.trim() === "Request focus")?.nextElementSibling?.textContent?.trim() ?? null;
  return {
    url: location.href,
    h1: document.querySelector("h1")?.textContent?.trim() ?? null,
    focusTitle,
    submit: form?.querySelector('button[type="submit"]')?.textContent?.trim().replace(/\\s+/g, " ") ?? null,
    values: form ? Object.fromEntries([...form.elements].filter((node) => node.name).map((node) => [node.name, node.type === "checkbox" ? node.checked : node.value])) : {},
  };
})()`;

try {
  await viewport(1440, 900, false);
  await navigate(`${baseUrl}/capabilities`);
  const desktop = await evaluate(inspectCapabilities);
  const linkedRoutes = await Promise.all(
    ["/capabilities/printing-finishing", "/capabilities/machine-ready-roll-labels"].map(async (path) => ({
      path,
      status: (await fetch(`${baseUrl}${path}`, { redirect: "follow" })).status,
    })),
  );

  const contactCases = [];
  for (const [index, cta] of desktop.ctas.entries()) {
    await navigate(cta.href);
    contactCases.push({ index, href: cta.href, actual: await evaluate(inspectContact) });
  }

  await viewport(390, 844, true);
  await navigate(`${baseUrl}/capabilities`);
  const mobile = await evaluate(inspectCapabilities);

  const forbidden = [
    "100% defect detection",
    "zero-defect delivery",
    "every label leaves our facility print-perfect",
    "all finishing processes are performed in-house",
    "full quality control",
    "request a free sample pack",
    "within 5 business days",
    "video coming soon",
    "upload video",
  ];
  const failures = [];
  const expect = (condition, message) => { if (!condition) failures.push(message); };
  const validatePage = (snapshot, label) => {
    expect(snapshot.h1Count === 1 && snapshot.h1 === "Label production capabilities", `${label} H1 mismatch`);
    expect(snapshot.documentWidth <= snapshot.viewport.width, `${label} page-level horizontal overflow detected`);
    expect(snapshot.clipped.length === 0, `${label} visible content clipping detected`);
    expect(snapshot.images.length === 2 && snapshot.images.every((image) => image.complete && image.naturalWidth > 0), `${label} production image loading mismatch`);
    expect(snapshot.ctas.length === 2, `${label} specification-review CTA count mismatch`);
    expect(snapshot.ctas.every((item) => item.href.includes("preset=material-guidance") && item.href.includes("context=Label+Production+Capability+Review") && item.href.includes("sourcePage=%2Fcapabilities") && item.href.endsWith("#project-form")), `${label} contact CTA contract mismatch`);
    expect(snapshot.textColors.heroCopy === "rgba(255, 255, 255, 0.8)", `${label} Hero copy color mismatch`);
    expect(snapshot.textColors.evidenceCopy === "rgba(255, 255, 255, 0.7)", `${label} evidence copy color mismatch`);
  };

  validatePage(desktop, "Desktop");
  validatePage(mobile, "Mobile");
  expect(desktop.canonical === "https://inkolabels.com/capabilities", "Canonical mismatch");
  expect(desktop.title === "Label Production Capabilities | INKO Custom Labels", "Document title mismatch");
  expect(desktop.related.every((item) => item.found), "Related capability links missing");
  expect(linkedRoutes.every((item) => item.status === 200), "Related capability route did not return HTTP 200");
  expect(forbidden.every((phrase) => !desktop.bodyText.toLowerCase().includes(phrase)), "Unsupported or placeholder claim remains visible");
  expect(desktop.requiredInputs.top < desktop.viewport.height && desktop.requiredInputs.bottom > 0, "Desktop first viewport does not reveal the required-input strip");
  for (const item of contactCases) {
    expect(item.actual.focusTitle === "Label material guidance", `CTA ${item.index + 1} focus label mismatch`);
    expect(item.actual.submit === "Submit material review brief", `CTA ${item.index + 1} submit label mismatch`);
    expect(item.actual.values.projectContext === "Label Production Capability Review" && item.actual.values.sourcePage === "/capabilities", `CTA ${item.index + 1} context consumption mismatch`);
  }
  expect(runtimeErrors.length === 0 && consoleErrors.length === 0, "Runtime or console errors detected");

  const results = { desktop, mobile, linkedRoutes, contactCases, forbidden, runtimeErrors, consoleErrors, failures };
  await writeFile("verification/capabilities-page-results.json", `${JSON.stringify(results, null, 2)}\n`, "utf8");
  console.log(JSON.stringify({ failures, desktop: { viewport: desktop.viewport, documentWidth: desktop.documentWidth, images: desktop.images.length, clipped: desktop.clipped.length }, mobile: { viewport: mobile.viewport, documentWidth: mobile.documentWidth, images: mobile.images.length, clipped: mobile.clipped.length }, linkedRoutes, contactCases: contactCases.map((item) => ({ index: item.index, focusTitle: item.actual.focusTitle, submit: item.actual.submit, projectContext: item.actual.values.projectContext, sourcePage: item.actual.values.sourcePage })), runtimeErrors, consoleErrors }, null, 2));
  if (failures.length > 0) process.exitCode = 1;
} finally {
  socket?.close();
  browser.kill();
  await delay(500);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
