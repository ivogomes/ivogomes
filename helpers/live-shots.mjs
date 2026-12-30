// Screenshots of live websites for the portfolio project pages.
// Run on macOS from the project folder:
//   node helpers/live-shots.mjs            # every set
//   node helpers/live-shots.mjs sapoux     # one set: sapo | sapoux | meo
// Needs Node 22+ (built-in WebSocket), Google Chrome and sips. Installs nothing.
//
// Unlike project-screenshots.sh, this drives Chrome over the DevTools protocol, so it can
// block cookie-consent and ad scripts, dismiss banners and scroll before capturing.
//
// Output (same sizes as the other project shots):
//   assets/projects/<name>.jpg        1600x1000
//   assets/projects/<name>-thumb.jpg  600x375

import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "assets", "projects");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ONLY = process.argv[2] || "";

// set, output name, url, scroll position (px from the top, in 1280px-wide page pixels)
const SHOTS = [
  ["sapo", "sapo-live-home", "https://www.sapo.pt/", 0],
  ["sapoux", "sapo-ux-live-home", "https://ux.sapo.pt/", 0],
  ["sapoux", "sapo-ux-live-usability", "https://ux.sapo.pt/usabilidade/", 0],
  ["sapoux", "sapo-ux-live-rules", "https://ux.sapo.pt/usabilidade/web/introducao/", 0],
  ["sapoux", "sapo-ux-live-checklist", "https://ux.sapo.pt/checklists/usabilidade/", 0],
  ["meo", "meo-live-home", "https://www.meo.pt/", 0],
  ["meo", "meo-empresas-live-home", "https://www.meo.pt/empresas", 0],
];

// Ad slots that are served by the site itself (so blocking ad networks doesn't remove them).
const HIDE = [
  "#pub-billboard", "#billboard", ".billboard", ".pub-container", ".pub-container-xl",
  ".pub-container-opp", ".pub-label", ".rv-banner", ".gam-native-slot", ".native-ad-wrapper",
  "[id^='gam-']", "[id^='div-gpt-ad']", "ins.adsbygoogle",
].join(",");

// Consent managers and ad networks: blocked, so their overlays and empty ad frames don't show.
const BLOCK = [
  "*cmp.inmobi.com*", "*quantcast*", "*didomi*", "*onetrust*", "*cookielaw*",
  "*doubleclick.net*", "*googlesyndication.com*", "*googletagservices.com*",
  "*adservice.google.*", "*amazon-adsystem.com*", "*adnxs.com*", "*criteo*",
  "*taboola*", "*outbrain*", "*teads*", "*smartadserver*",
];

// Runs in the page before each capture: accepts any cookie notice that is left, hides
// fixed cookie/consent overlays, and undoes the scroll lock some of them add.
const CLEANUP = `(() => {
  const rx = /cookie|consent|cmp|gdpr|rgpd/i;
  const names = el => (el.id || "") + " " + (typeof el.className === "string" ? el.className : "");
  const inBanner = el => { for (; el; el = el.parentElement) if (rx.test(names(el))) return true; return false; };
  for (const b of document.querySelectorAll("button, a, [role=button]")) {
    if (/^\\s*(aceit|concord|accept|agree|ok\\b|entendi|compreendi)/i.test(b.textContent || "") && inBanner(b)) b.click();
  }
  for (const el of document.querySelectorAll("body *")) {
    const pos = getComputedStyle(el).position;
    if ((pos === "fixed" || pos === "sticky") && rx.test(names(el))) el.style.setProperty("display", "none", "important");
  }
  const style = document.createElement("style");
  style.textContent = ${JSON.stringify(HIDE)} + "{display:none!important}";
  document.head.appendChild(style);
  document.documentElement.style.setProperty("overflow", "auto", "important");
  document.body.style.setProperty("overflow", "auto", "important");
})()`;

const sleep = ms => new Promise(r => setTimeout(r, ms));

if (typeof WebSocket === "undefined") { console.error("Needs Node 22 or newer (built-in WebSocket)."); process.exit(1); }
if (!existsSync(CHROME)) { console.error(`Google Chrome not found at: ${CHROME}`); process.exit(1); }

const tmp = mkdtempSync(join(tmpdir(), "live-shots-"));
const profile = join(tmp, "profile");
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--mute-audio",
  "--no-first-run", "--no-default-browser-check",
  `--user-data-dir=${profile}`, "--remote-debugging-port=0", "about:blank",
], { stdio: "ignore" });

let ws;
try {
  // Chrome writes the port it picked to DevToolsActivePort.
  const portFile = join(profile, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  const port = readFileSync(portFile, "utf8").split("\n")[0];
  let page;
  for (let i = 0; i < 50 && !page; i++) {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json().catch(() => []);
    page = list.find(t => t.type === "page");
    if (!page) await sleep(100);
  }

  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      listeners.get(msg.method)(msg.params); listeners.delete(msg.method);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = nextId++; pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (method, timeout) => new Promise(res => {
    const t = setTimeout(res, timeout);
    listeners.set(method, () => { clearTimeout(t); res(); });
  });

  await send("Page.enable");
  await send("Network.enable");
  await send("Network.setBlockedURLs", { urls: BLOCK });
  // 1280x800 viewport at 1.25x = a 1600x1000 image.
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1.25, mobile: false });

  for (const [set, name, url, scroll] of SHOTS) {
    if (ONLY && ONLY !== set) continue;
    console.log(`→ ${name}`);
    try {
      const loaded = once("Page.loadEventFired", 30000);
      await send("Page.navigate", { url });
      await loaded;
      await sleep(8000); // late scripts, fonts, lazy images (MEO's logo loads last)
      await send("Runtime.evaluate", { expression: CLEANUP });
      if (scroll) {
        await send("Runtime.evaluate", { expression: `window.scrollTo(0, ${scroll})` });
        await sleep(2500); // lazy-loaded images below the fold
        await send("Runtime.evaluate", { expression: CLEANUP });
      }
      await sleep(500);
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      const png = join(tmp, `${name}.png`);
      writeFileSync(png, Buffer.from(data, "base64"));
      execFileSync("sips", ["-z", "1000", "1600", "-s", "format", "jpeg", "-s", "formatOptions", "85", png, "--out", join(OUT, `${name}.jpg`)], { stdio: "ignore" });
      execFileSync("sips", ["-z", "375", "600", "-s", "format", "jpeg", "-s", "formatOptions", "80", png, "--out", join(OUT, `${name}-thumb.jpg`)], { stdio: "ignore" });
    } catch (e) {
      console.log(`✕ ${name} failed: ${e.message}`);
    }
  }
} finally {
  try { ws?.close(); } catch {}
  chrome.kill();
  await sleep(300);
  rmSync(tmp, { recursive: true, force: true });
}
console.log("Done.");
