import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const WIDTH = 1200;
const HEIGHT = 630;

function readDataUri(filePath) {
  if (!filePath || !fs.existsSync(filePath)) return null;
  const ext = path.extname(filePath).toLowerCase();
  const mime =
    ext === ".png"
      ? "image/png"
      : ext === ".webp"
        ? "image/webp"
        : ext === ".woff2"
          ? "font/woff2"
          : "image/jpeg";
  const b64 = fs.readFileSync(filePath).toString("base64");
  return `data:${mime};base64,${b64}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function titleFontSize(title, hasPhoto) {
  const len = title.length;
  if (hasPhoto) {
    if (len <= 26) return 68;
    if (len <= 42) return 58;
    if (len <= 60) return 50;
    return 44;
  }
  if (len <= 28) return 82;
  if (len <= 48) return 68;
  if (len <= 70) return 58;
  return 50;
}

function buildHtml(item, { fontUri, avatarUri }) {
  const photoUri = item.hero_image ? readDataUri(item.hero_image) : null;
  const hasPhoto = Boolean(photoUri);
  const titleSize = titleFontSize(item.title, hasPhoto);
  const dateLabel = escapeHtml((item.date || "").toUpperCase());
  const titleHtml = escapeHtml(item.title);
  const descHtml = escapeHtml(item.description || "");
  const isLandscape = Boolean(item.hero_landscape);

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: "Geist";
    src: url("${fontUri}") format("woff2");
    font-weight: 100 900;
    font-style: normal;
    font-display: block;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    background: #09090b;
    color: #fafafa;
    font-family: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
  .canvas {
    position: relative;
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    background:
      radial-gradient(900px 540px at 14% 0%, rgba(255, 255, 255, 0.07), transparent 62%),
      radial-gradient(700px 480px at 92% 100%, rgba(161, 161, 170, 0.06), transparent 60%),
      #09090b;
    display: flex;
    align-items: stretch;
  }
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
    background-size: 64px 64px;
    -webkit-mask-image: radial-gradient(ellipse 80% 75% at 22% 15%, rgba(0,0,0,0.85) 0%, transparent 78%);
    mask-image: radial-gradient(ellipse 80% 75% at 22% 15%, rgba(0,0,0,0.85) 0%, transparent 78%);
    pointer-events: none;
  }
  .frame-border {
    position: absolute;
    inset: 18px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 18px;
    pointer-events: none;
  }
  .content {
    position: relative;
    z-index: 2;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: ${hasPhoto ? "64px 48px 60px 72px" : "74px 88px 68px 88px"};
    min-width: 0;
  }
  .top-meta {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0.14em;
    color: #a1a1aa;
  }
  .top-meta .dot {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: #e4e4e7;
    opacity: 0.7;
  }
  .headline-block {
    display: flex;
    flex-direction: column;
    gap: 22px;
    margin: auto 0;
    padding: 12px 0;
  }
  h1 {
    font-size: ${titleSize}px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.038em;
    color: #fafafa;
    text-wrap: balance;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .deck {
    font-size: ${hasPhoto ? 21 : 25}px;
    font-weight: 400;
    line-height: 1.48;
    letter-spacing: -0.01em;
    color: #a1a1aa;
    max-width: ${hasPhoto ? "610px" : "860px"};
    display: -webkit-box;
    -webkit-line-clamp: ${hasPhoto ? 3 : 2};
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 22px;
    border-top: 1px solid rgba(255, 255, 255, 0.09);
  }
  .author {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 999px;
    object-fit: cover;
    object-position: center 22%;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  .author-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .author-name {
    font-size: 19px;
    font-weight: 600;
    color: #f4f4f5;
    letter-spacing: -0.015em;
  }
  .author-domain {
    font-size: 15px;
    font-weight: 400;
    color: #71717a;
    letter-spacing: 0.01em;
  }
  .domain-pill {
    font-size: 16px;
    font-weight: 500;
    color: #a1a1aa;
    letter-spacing: -0.01em;
  }
  .media-col {
    position: relative;
    z-index: 2;
    width: ${isLandscape ? "480px" : "436px"};
    padding: 44px 44px 44px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .photo-frame {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
    background: #18181b;
  }
  .photo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${isLandscape ? "center center" : "center 18%"};
    display: block;
  }
  .photo-frame::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(9,9,11,0) 70%, rgba(9,9,11,0.28) 100%);
    pointer-events: none;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="grid-overlay"></div>
    <div class="frame-border"></div>
    <div class="content">
      <div class="top-meta">
        <span>${dateLabel}</span>
      </div>
      <div class="headline-block">
        <h1>${titleHtml}</h1>
        ${descHtml ? `<p class="deck">${descHtml}</p>` : ""}
      </div>
      <div class="footer">
        <div class="author">
          ${avatarUri ? `<img class="avatar" src="${avatarUri}" alt="" />` : ""}
          <div class="author-text">
            <span class="author-name">Tornike Onoprishvili</span>
            ${hasPhoto ? `<span class="author-domain">tornikeo.com</span>` : ""}
          </div>
        </div>
        ${hasPhoto ? "" : `<span class="domain-pill">tornikeo.com/blog</span>`}
      </div>
    </div>
    ${
      hasPhoto
        ? `<div class="media-col">
             <div class="photo-frame">
               <img src="${photoUri}" alt="" />
             </div>
           </div>`
        : ""
    }
  </div>
</body>
</html>`;
}

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
  ].filter(Boolean);
  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error("No Chrome/Chromium binary found for OG image rendering.");
}

async function waitForWsUrl(port) {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("Timed out waiting for headless Chrome DevTools endpoint.");
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function main() {
  const manifestPath = process.argv[2];
  if (!manifestPath) {
    console.error("Usage: node render-og-images.mjs <manifest.json>");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const items = manifest.items || [];
  if (items.length === 0) return;

  const repoRoot = manifest.site_source;
  const fontPath = path.join(
    repoRoot,
    "ui/node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  );
  const avatarPath = path.join(repoRoot, "assets/img/portrait.webp");
  const fontUri = readDataUri(fontPath);
  const avatarUri = readDataUri(avatarPath);

  const chromeBin = findChrome();
  const port = 19222 + Math.floor(Math.random() * 4000);
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "og-chrome-"));
  const chrome = spawn(
    chromeBin,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      `--window-size=${WIDTH},${HEIGHT}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  try {
    const wsUrl = await waitForWsUrl(port);
    const cdp = new CdpClient(wsUrl);
    await cdp.ready;

    await cdp.send("Page.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 1,
      mobile: false,
    });

    const { frameTree } = await cdp.send("Page.getFrameTree");
    const frameId = frameTree.frame.id;

    for (const item of items) {
      fs.mkdirSync(path.dirname(item.output), { recursive: true });
      const html = buildHtml(item, { fontUri, avatarUri });
      await cdp.send("Page.setDocumentContent", { frameId, html });
      await cdp.send("Runtime.evaluate", {
        expression: `Promise.all([
          document.fonts.ready,
          ...Array.from(document.images).map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; }))
        ])`,
        awaitPromise: true,
      });
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "png",
        clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 },
      });
      fs.writeFileSync(item.output, Buffer.from(data, "base64"));
    }

    cdp.close();
  } finally {
    chrome.kill("SIGKILL");
    await new Promise((resolve) => {
      chrome.once("exit", resolve);
      setTimeout(resolve, 1000);
    });
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // ignore temp dir cleanup races
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
