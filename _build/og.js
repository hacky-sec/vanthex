/* Renders the link-preview images (LinkedIn, WhatsApp, X): assets/og-en.png and assets/og-tr.png, 1200x630.
   Only needed when the slogan or logo changes:  node _build/og.js   (uses the installed Microsoft Edge) */
const fs = require("fs"), path = require("path"), os = require("os"), { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const root = path.resolve(__dirname, "..");
const logo = fs.readFileSync(path.join(root, "logo/vanthex-icon-white.svg"), "utf8");
const TEXT = {
  en: ["Find your weaknesses", "before attackers do.", "Penetration Testing & Social Engineering"],
  tr: ["Zafiyetlerinizi", "saldırganlardan önce bulun.", "Sızma Testi ve Sosyal Mühendislik"],
};
let hex = "";
const r = 46, dx = r * 1.5, dy = r * Math.sqrt(3);
for (let c = 0; c * dx < 1250; c++) for (let q = 0; q * dy < 700; q++) {
  const x = c * dx, y = q * dy + (c % 2 ? dy / 2 : 0);
  hex += `<polygon points="${[0, 60, 120, 180, 240, 300].map(a => `${(x + r * Math.cos(a * Math.PI / 180)).toFixed(1)},${(y + r * Math.sin(a * Math.PI / 180)).toFixed(1)}`).join(" ")}"/>`;
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "vtx-og-"));
for (const [lang, [a, b, c]] of Object.entries(TEXT)) {
  const f = path.join(tmp, lang + ".html");
  fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@600;700;800&display=block" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:linear-gradient(160deg,#0E2547,#081830);color:#fff;font-family:Inter,"Segoe UI",sans-serif;position:relative;overflow:hidden}
.g{position:absolute;inset:0}.g polygon{fill:none;stroke:#60A5FA;stroke-opacity:.09}
.in{position:absolute;inset:0;padding:70px 80px;display:flex;flex-direction:column;justify-content:space-between}
.b{display:flex;align-items:center;gap:20px;font-weight:700;font-size:32px;letter-spacing:.12em;line-height:1}.b svg{width:68px;height:68px}.b small{display:block;font-size:15px;letter-spacing:.34em;color:#9FB2D1;margin-top:9px}
h1{font-size:74px;line-height:1.08;font-weight:800;letter-spacing:-.02em}h1 em{font-style:normal;color:#2DD4BF}p{font-size:30px;font-weight:600;color:#B9C7DD}
.l{position:absolute;left:0;right:0;bottom:0;height:10px;background:#14B8A6}</style>
<svg class="g" viewBox="0 0 1200 630">${hex}</svg>
<div class="in"><div class="b">${logo}<span>VANTHEX<small>SECURITY</small></span></div><h1>${a}<br><em>${b}</em></h1><p>${c.replace("&", "&amp;")}</p></div><div class="l"></div>`);
  execFileSync(EDGE, ["--headless", "--disable-gpu", "--hide-scrollbars", "--virtual-time-budget=6000", `--user-data-dir=${path.join(tmp, "edge")}`,
    "--window-size=1200,630", `--screenshot=${path.join(root, "assets", `og-${lang}.png`)}`, pathToFileURL(f).href], { stdio: "pipe" });
  console.log(`assets/og-${lang}.png`);
}
