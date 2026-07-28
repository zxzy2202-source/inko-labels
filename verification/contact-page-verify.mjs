import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const require = createRequire(import.meta.url);
const WebSocket = require("next/dist/compiled/ws");

const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const port = 9555;
const profile = await mkdtemp(join(tmpdir(), "inko-contact-"));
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
  await delay(1600);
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

const inspect = `(() => {
  const rect = (node) => node ? Object.fromEntries(["left","top","right","bottom","width","height"].map((key) => [key, Number(node.getBoundingClientRect()[key].toFixed(2))])) : null;
  const form = document.querySelector("#project-form");
  const nav = document.querySelector('nav[aria-label="Inquiry form sections"]');
  const summary = [...document.querySelectorAll("aside > div")].find((node) => node.textContent.includes("Project summary"));
  const review = document.querySelector('[aria-labelledby="review-details-title"]');
  const visible = [...document.querySelectorAll("main input:not(.hidden), main select, main textarea, main button, main a")]
    .filter((node) => { const style = getComputedStyle(node); const box = node.getBoundingClientRect(); return style.display !== "none" && style.visibility !== "hidden" && box.width > 0 && box.height > 0; });
  const clipped = visible.filter((node) => {
    if (nav?.contains(node)) return false;
    const box = node.getBoundingClientRect();
    return box.left < -0.5 || box.right > innerWidth + 0.5;
  }).map((node) => ({ tag: node.tagName, name: node.getAttribute("name"), text: node.textContent?.trim().slice(0, 60), rect: rect(node) }));
  return {
    url: location.href,
    h1: document.querySelector("h1")?.textContent?.trim() ?? null,
    fieldsets: form?.querySelectorAll("fieldset").length ?? 0,
    nav: nav ? [...nav.querySelectorAll("button")].map((node) => ({ text: node.textContent.trim().replace(/\\s+/g, " "), current: node.getAttribute("aria-current") })) : [],
    focusTitle: [...document.querySelectorAll("p")].find((node) => node.textContent.trim() === "Request focus")?.nextElementSibling?.textContent?.trim() ?? null,
    submit: form?.querySelector('button[type="submit"]')?.textContent?.trim().replace(/\\s+/g, " ") ?? null,
    summary: summary?.textContent?.trim().replace(/\\s+/g, " ") ?? null,
    review: review ? [...review.querySelectorAll("button")].map((node) => node.textContent.trim().replace(/\\s+/g, " ")) : [],
    values: form ? Object.fromEntries([...form.elements].filter((node) => node.name).map((node) => [node.name, node.type === "checkbox" ? node.checked : node.value])) : {},
    viewport: { width: innerWidth, height: innerHeight },
    documentWidth: document.documentElement.scrollWidth,
    navRect: rect(nav),
    navScroll: nav ? { clientWidth: nav.clientWidth, scrollWidth: nav.scrollWidth, overflowX: getComputedStyle(nav).overflowX, position: getComputedStyle(nav).position } : null,
    clipped,
  };
})()`;

const fillRequired = `(() => {
  const values = {
    name: "Test User",
    company: "INKO QA",
    email: "qa@example.com",
    country: "China",
    businessType: "Brand owner",
    productType: "Food & beverage",
    containerMaterial: "Glass jar",
    applicationMethod: "Manual application",
    environment: "Indoor dry room temperature",
    quantity: "10000 labels / 2 SKUs",
    artworkStatus: "Production-ready",
  };
  for (const [name, value] of Object.entries(values)) {
    const node = document.querySelector('[name="' + name + '"]');
    node.value = value;
    node.dispatchEvent(new Event(node.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    node.dispatchEvent(new Event("change", { bubbles: true }));
  }
  return true;
})()`;

try {
  await viewport(1440, 900, false);
  await navigate("http://127.0.0.1:3001/contact");
  const desktop = await evaluate(inspect);

  const presetCases = [];
  for (const item of [
    { key: "artwork-ready", label: "Artwork-ready label project", submit: "Submit artwork-ready brief" },
    { key: "material-guidance", label: "Label material guidance", submit: "Submit material review brief" },
    { key: "construction-comparison", label: "Label construction comparison", submit: "Submit comparison brief" },
  ]) {
    await navigate(`http://127.0.0.1:3001/contact?preset=${item.key}&context=${item.key}&sourcePage=%2F#project-form`);
    presetCases.push({ expected: item, actual: await evaluate(inspect) });
  }

  await navigate("http://127.0.0.1:3001/contact?preset=unknown&context=unknown&sourcePage=%2F#project-form");
  const unknownPreset = await evaluate(inspect);

  await navigate("http://127.0.0.1:3001/contact?preset=material-guidance&context=material-guidance&sourcePage=%2F#project-form");
  const initialPresetSnapshot = await evaluate(inspect);
  await evaluate(fillRequired);
  await delay(300);
  const completed = await evaluate(inspect);

  const navigationState = await evaluate(`(async () => {
    const buttons = [...document.querySelectorAll('nav[aria-label="Inquiry form sections"] button')];
    buttons[2].click();
    await new Promise((resolve) => setTimeout(resolve, 500));
    const readCurrent = () => [...document.querySelectorAll('nav[aria-label="Inquiry form sections"] button')].map((node) => node.getAttribute("aria-current"));
    const focusEvents = [];
    const form = document.querySelector("#project-form");
    form.addEventListener("focusin", (event) => focusEvents.push(event.target.name), { once: true });
    const afterClick = readCurrent();
    const productType = document.querySelector('[name="productType"]');
    productType.focus();
    productType.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 100));
    const afterFocus = readCurrent();
    return { afterClick, afterFocus, activeName: document.activeElement?.name, focusEvents };
  })()`);

  const nativeValidation = await evaluate(`(() => {
    const form = document.querySelector("#project-form");
    const checkbox = form.elements.privacyConsent;
    checkbox.checked = false;
    let submitted = 0;
    form.addEventListener("submit", () => { submitted += 1; }, { once: true });
    form.querySelector('button[type="submit"]').click();
    return { valid: form.checkValidity(), submitted, activeName: document.activeElement?.name, message: checkbox.validationMessage, company: form.elements.company.value };
  })()`);

  await evaluate(`(() => {
    const checkbox = document.querySelector('[name="privacyConsent"]');
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event("change", { bubbles: true }));
    document.querySelector('#project-form button[type="submit"]').click();
    return true;
  })()`);
  await delay(1800);
  const apiError = await evaluate(`(() => {
    const form = document.querySelector("#project-form");
    return {
      alert: document.querySelector('[role="alert"]')?.textContent?.trim() ?? null,
      statusText: document.body.textContent.includes("Your entries are still here"),
      company: form?.elements.company?.value ?? null,
      quantity: form?.elements.quantity?.value ?? null,
    };
  })()`);

  await viewport(390, 844, true);
  await navigate("http://127.0.0.1:3001/contact?preset=artwork-ready&context=artwork-ready&sourcePage=%2F#project-form");
  const mobile = await evaluate(inspect);
  await evaluate('window.scrollTo(0, document.querySelector("#order-production").offsetTop); true');
  await delay(200);
  const mobileScrolled = await evaluate(inspect);

  await viewport(1440, 900, false);
  await navigate("http://127.0.0.1:3001/contact?preset=material-guidance&context=material-guidance&sourcePage=%2F#project-form");
  await evaluate('document.querySelector("a[href=\\"/contact#project-form\\"]").click(); true');
  await delay(1000);
  const clearedPreset = await evaluate(inspect);

  await viewport(390, 844, true);
  await navigate("http://127.0.0.1:3001/es/contact");
  const spanish = await evaluate(`(() => ({
    lang: document.documentElement.lang,
    h1: document.querySelector("h1")?.textContent?.trim() ?? null,
    newModuleCount: [...document.querySelectorAll("h1,h2,p")].filter((node) => ["Tell us about your label project", "Project summary", "Review your project details"].includes(node.textContent.trim())).length,
    fieldsets: document.querySelectorAll("main fieldset").length,
    viewportWidth: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
  }))()`);

  const failures = [];
  const expect = (condition, message) => { if (!condition) failures.push(message); };
  expect(desktop.h1 === "Tell us about your label project" && desktop.fieldsets === 3, "Desktop contact structure mismatch");
  expect(desktop.documentWidth <= desktop.viewport.width && desktop.clipped.length === 0, "Desktop overflow or clipping detected");
  for (const item of presetCases) {
    expect(item.actual.focusTitle === item.expected.label, `${item.expected.key} focus label mismatch`);
    expect(item.actual.submit === item.expected.submit, `${item.expected.key} submit label mismatch`);
    expect(item.actual.values.projectContext === item.expected.key && item.actual.values.sourcePage === "/", `${item.expected.key} context mismatch`);
  }
  expect(unknownPreset.focusTitle === null && unknownPreset.submit === "Submit for specification review", "Unknown preset did not fall back safely");
  expect(initialPresetSnapshot.values.applicationMethod === "Not confirmed" && initialPresetSnapshot.values.environment.length > 0 && initialPresetSnapshot.values.message.length > 0, "Preset defaults missing from initial snapshot");
  expect(completed.summary.includes("3 of 3 sections complete") && completed.summary.includes("INKO QA") && completed.summary.includes("Food & beverage") && completed.summary.includes("10000 labels / 2 SKUs"), "Completed summary mismatch");
  expect(completed.nav.every((item) => item.text.includes("Complete")), "Section completion states mismatch");
  expect(navigationState.afterClick[2] === "step" && navigationState.afterFocus[1] === "step" && navigationState.activeName === "productType", "Active section navigation mismatch");
  expect(nativeValidation.valid === false && nativeValidation.submitted === 0 && nativeValidation.activeName === "privacyConsent", "Native privacy validation mismatch");
  expect(apiError.statusText && apiError.company === "INKO QA" && apiError.quantity === "10000 labels / 2 SKUs", "API error did not preserve entered values");
  expect(mobile.documentWidth <= mobile.viewport.width && mobile.clipped.length === 0, "Mobile overflow or clipping detected");
  expect(mobile.navScroll.position === "sticky" && mobileScrolled.navRect.top >= 79 && mobileScrolled.navRect.top <= 81, "Mobile progress navigation is not persistently visible");
  expect(clearedPreset.focusTitle === null && clearedPreset.submit === "Submit for specification review" && clearedPreset.values.applicationMethod === "" && clearedPreset.values.environment === "" && clearedPreset.values.message === "", "Client-side preset clearing retained stale defaults");
  expect(spanish.lang === "es" && spanish.newModuleCount === 0 && spanish.documentWidth <= spanish.viewportWidth, "Spanish contact regression detected");
  expect(runtimeErrors.length === 0 && consoleErrors.length === 0, "Runtime or console errors detected");

  const results = { desktop, presetCases, unknownPreset, initialPresetSnapshot, completed, navigationState, nativeValidation, apiError, mobile, mobileScrolled, clearedPreset, spanish, runtimeErrors, consoleErrors, failures };
  console.log(JSON.stringify(results, null, 2));
  if (failures.length > 0) process.exitCode = 1;
} finally {
  socket?.close();
  browser.kill();
  await delay(500);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
