/* Tek HTML derleyici: CSS + JS + küçük statik görselleri index.html içine gömer.
   Kullanım: node araclar/tek-html-yap.js
   Çıktı: SuperDuperManager-tek.html */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "SuperDuperManager-tek.html");
const read = (p) => fs.readFileSync(path.resolve(ROOT, p), "utf8");
const exists = (p) => fs.existsSync(path.resolve(ROOT, p));
const clean = (u) => String(u || "").split("?")[0].split("#")[0];

let html = read("index.html");
let cssCount = 0, jsCount = 0, imgCount = 0, jsBytes = 0, cssBytes = 0;
const missing = [];

/* 1) Yerel CSS dosyalarını <style> olarak göm */
html = html.replace(/<link\b([^>]*?)\bhref="([^"]+)"([^>]*?)>/gi, function (tag, pre, href, post) {
  if (!/rel=["']stylesheet["']/i.test(tag)) return tag;
  if (/^(https?:)?\/\//i.test(href) || href.indexOf("data:") === 0) return tag;
  const file = clean(href);
  if (!exists(file)) { missing.push(file); return tag; }
  const css = read(file);
  cssCount++; cssBytes += Buffer.byteLength(css);
  return '<style data-inline-href="' + file + '">\n' + css + '\n</style>';
});

/* 2) Yerel script dosyalarını sırayla göm */
html = html.replace(/<script\b([^>]*?)\bsrc="([^"]+)"([^>]*)><\/script>/gi, function (tag, pre, src, post) {
  if (/^(https?:)?\/\//i.test(src)) return tag;
  const file = clean(src);
  if (!exists(file)) { missing.push(file); return tag; }
  const js = read(file);
  jsCount++; jsBytes += Buffer.byteLength(js);
  return '<script data-inline-src="' + file + '"' + pre + post + '>\n' + js + '\n</script>';
});

/* 3) Küçük yerel <img> kaynaklarını data URI yap (logo gibi) */
const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".svg": "image/svg+xml" };
html = html.replace(/<img\b([^>]*?)src="([^"]+)"([^>]*?)>/gi, function (tag, pre, src, post) {
  if (/^(https?:)?\/\//i.test(src) || src.indexOf("data:") === 0) return tag;
  const file = clean(src);
  if (!exists(file)) return tag;
  const ext = path.extname(file).toLowerCase();
  if (!MIME[ext]) return tag;
  const buf = fs.readFileSync(path.resolve(ROOT, file));
  if (buf.length > 220 * 1024) return tag;
  imgCount++;
  return '<img' + pre + 'src="data:' + MIME[ext] + ';base64,' + buf.toString("base64") + '"' + post + '>';
});

/* 4) Yüklenince yürütülmüş inline script metinlerini boşalt: mobilde 10+ MB kaynak
   metni bellekte tutulmasın (fonksiyonlar zaten derlenmiş durumda). */
const boot = `
<!-- Tek dosya optimizasyonu: yürütülen inline script kaynaklarını serbest bırak. -->
<script>
(function () {
  function freeInlineSources() {
    var nodes = document.querySelectorAll("script[data-inline-src]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = "";
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", freeInlineSources, { once: true });
  } else {
    freeInlineSources();
  }
})();
</script>
`;
html = html.replace(/<\/body>/i, boot + "\n</body>");

fs.writeFileSync(OUT, html, "utf8");
const outMb = (Buffer.byteLength(html) / (1024 * 1024)).toFixed(2);
console.log("Tek HTML:", OUT);
console.log("CSS:", cssCount, "dosya,", (cssBytes / 1048576).toFixed(2), "MB");
console.log("JS:", jsCount, "dosya,", (jsBytes / 1048576).toFixed(2), "MB");
console.log("Gömülü görsel:", imgCount);
if (missing.length) console.log("Eksik dosya:", Array.from(new Set(missing)).join(", "));
console.log("Toplam:", outMb, "MB");
