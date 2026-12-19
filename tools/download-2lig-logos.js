const fs = require("fs");
const path = require("path");

const TEAMS = [
  { id: 900001, code: "2L01", name: "68 Aksaray Belediyespor", slug: "68-aksaray-belediyespor", page: "68 Aksaray Belediyespor", city: "Aksaray", group: "B", base: 50.5 },
  { id: 900002, code: "2L02", name: "Adana Demirspor", slug: "adana-demirspor", page: "Adana Demirspor", city: "Adana", group: "B", base: 57.5 },
  { id: 900003, code: "2L03", name: "Aliağa FK", slug: "aliaga-fk", page: "Aliağa FK", city: "İzmir", group: "B", base: 50.5 },
  { id: 900004, code: "2L04", name: "Ankaraspor", slug: "ankaraspor", page: "Ankaraspor", city: "Ankara", group: "B", base: 53.0 },
  { id: 900005, code: "2L05", name: "Arnavutköy Belediyespor", slug: "arnavutkoy-belediyespor", page: "Arnavutköy Belediyespor", city: "İstanbul", group: "B", base: 51.0 },
  { id: 900006, code: "2L06", name: "Çorluspor 1947", slug: "corluspor-1947", page: "Çorluspor 1947", city: "Tekirdağ", group: "B", base: 50.0 },
  { id: 900007, code: "2L07", name: "Elazığspor", slug: "elazigspor", page: "Elazığspor", city: "Elazığ", group: "B", base: 55.0 },
  { id: 900008, code: "2L08", name: "Erbaaspor", slug: "erbaaspor", page: "Erbaaspor", city: "Tokat", group: "B", base: 50.5 },
  { id: 900009, code: "2L09", name: "Güzide Gebzespor", slug: "guzide-gebzespor", page: "Güzide Gebzespor", city: "Kocaeli", group: "B", base: 52.0 },
  { id: 900010, code: "2L10", name: "Hatayspor", slug: "hatayspor", page: "Hatayspor", city: "Hatay", group: "B", base: 56.5 },
  { id: 900011, code: "2L11", name: "Isparta 32 Spor", slug: "isparta-32-spor", page: "Isparta 32 SK", city: "Isparta", group: "B", base: 51.0 },
  { id: 900012, code: "2L12", name: "İnegöl Kafkasspor", slug: "inegol-kafkasspor", page: "İnegöl Kafkasspor", city: "Bursa", group: "B", base: 50.0 },
  { id: 900013, code: "2L13", name: "Kastamonuspor", slug: "kastamonuspor", page: "Kastamonuspor (1942)", city: "Kastamonu", group: "B", base: 54.0 },
  { id: 900014, code: "2L14", name: "Menemen FK", slug: "menemen-fk", page: "Menemen FK", city: "İzmir", group: "B", base: 52.5 },
  { id: 900015, code: "2L15", name: "Muşspor", slug: "musspor", page: "Muşspor (2015)", city: "Muş", group: "B", base: 55.5 },
  { id: 900016, code: "2L16", name: "Sebat Gençlikspor", slug: "sebat-genclikspor", page: "Sebat Gençlikspor", city: "Trabzon", group: "B", base: 51.0 },
  { id: 900017, code: "2L17", name: "Somaspor", slug: "somaspor", page: "Somaspor", city: "Manisa", group: "B", base: 51.5 },
  { id: 900018, code: "2L18", name: "Şanlıurfaspor", slug: "sanliurfaspor", page: "Şanlıurfaspor", city: "Şanlıurfa", group: "B", base: 56.0 },
  { id: 900019, code: "2L19", name: "12 Bingölspor", slug: "12-bingolspor", page: "12 Bingölspor", city: "Bingöl", group: "K", base: 50.5 },
  { id: 900020, code: "2L20", name: "1461 Trabzon FK", slug: "1461-trabzon-fk", page: "1461 Trabzon FK", city: "Trabzon", group: "K", base: 53.5 },
  { id: 900021, code: "2L21", name: "52 Orduspor", slug: "52-orduspor", page: "52 Orduspor", city: "Ordu", group: "K", base: 54.5 },
  { id: 900022, code: "2L22", name: "Adana 01 FK", slug: "adana-01-fk", page: "Adana 01 FK", city: "Adana", group: "K", base: 54.0 },
  { id: 900023, code: "2L23", name: "Altınordu", slug: "altinordu", page: "Altınordu FK", city: "İzmir", group: "K", base: 52.0 },
  { id: 900024, code: "2L24", name: "Ankara Demirspor", slug: "ankara-demirspor", page: "Ankara Demirspor", city: "Ankara", group: "K", base: 51.5 },
  { id: 900025, code: "2L25", name: "Beyoğlu Yeni Çarşı", slug: "beyoglu-yeni-carsi", page: "Beyoğlu Yeni Çarşı SF", city: "İstanbul", group: "K", base: 52.5 },
  { id: 900026, code: "2L26", name: "Erzincanspor", slug: "erzincanspor", page: "Erzincanspor (1984)", city: "Erzincan", group: "K", base: 55.5 },
  { id: 900027, code: "2L27", name: "Fethiyespor", slug: "fethiyespor", page: "Fethiyespor", city: "Muğla", group: "K", base: 52.0 },
  { id: 900028, code: "2L28", name: "İnegölspor", slug: "inegolspor", page: "İnegölspor", city: "Bursa", group: "K", base: 51.5 },
  { id: 900029, code: "2L29", name: "İskenderunspor", slug: "iskenderunspor", page: "İskenderunspor (1978)", city: "Hatay", group: "K", base: 53.0 },
  { id: 900030, code: "2L30", name: "Kahramanmaraş İstiklalspor", slug: "kahramanmaras-istiklalspor", page: "Kahramanmaraş İstiklalspor", city: "Kahramanmaraş", group: "K", base: 50.5 },
  { id: 900031, code: "2L31", name: "Karacabey Belediyespor", slug: "karacabey-belediyespor", page: "Karacabey Belediyespor", city: "Bursa", group: "K", base: 50.0 },
  { id: 900032, code: "2L32", name: "Kırklarelispor", slug: "kirklarelispor", page: "Kırklarelispor", city: "Kırklareli", group: "K", base: 51.0 },
  { id: 900033, code: "2L33", name: "Kütahyaspor", slug: "kutahyaspor", page: "Kütahyaspor", city: "Kütahya", group: "K", base: 51.5 },
  { id: 900034, code: "2L34", name: "MKE Ankaragücü", slug: "mke-ankaragucu", page: "MKE Ankaragücü (futbol takımı)", city: "Ankara", group: "K", base: 58.0 },
  { id: 900035, code: "2L35", name: "Sakaryaspor", slug: "sakaryaspor", page: "Sakaryaspor", city: "Sakarya", group: "K", base: 57.0 },
  { id: 900036, code: "2L36", name: "Serikspor", slug: "serikspor", page: "Serikspor", city: "Antalya", group: "K", base: 51.0 }
];

const UA = "SuperDuperMangr/1.0 (contact: test@example.com)";
const OUT = path.join("veritabani", "tff-2-lig-2026-27", "teams");
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function getJson(url) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
    if (r.ok) return r.json();
    if (r.status !== 429) throw new Error("HTTP " + r.status + " " + url);
    await sleep(2500 * (i + 1));
  }
  throw new Error("HTTP 429 " + url);
}

async function logoOf(team) {
  const q = "https://tr.wikipedia.org/w/api.php?action=parse&redirects=1&prop=text&section=0&format=json&formatversion=2&page=" + encodeURIComponent(team.page);
  let j;
  try { j = await getJson(q); } catch (e) { return { err: e.message }; }
  if (!j.parse || !j.parse.text) return { err: "page missing" };
  const h = j.parse.text;
  const at = h.indexOf("infobox-image");
  if (at < 0) return { err: "no infobox image" };
  const chunk = h.slice(at, at + 2500);
  const m = chunk.match(/<img[^>]+src="([^"]+)"/);
  if (!m) return { err: "no img" };
  let src = m[1];
  if (src.startsWith("//")) src = "https:" + src;
  const ext = (src.split("?")[0].match(/\.([a-z0-9]+)$/i) || [])[1] || "";
  if (/svg/i.test(ext)) src = src.replace(/\/svg\//, "/png/");
  const r = await fetch(src, { headers: { "User-Agent": "Mozilla/5.0", Referer: "https://tr.wikipedia.org/" } });
  if (!r.ok) return { err: "image HTTP " + r.status };
  const buf = Buffer.from(await r.arrayBuffer());
  const dir = path.join(OUT, team.id + "-" + team.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "logo.png"), buf);
  return { ok: true, bytes: buf.length, src };
}

(async () => {
  const results = [];
  for (const t of TEAMS) {
    try {
      const r = await logoOf(t);
      results.push({ id: t.id, name: t.name, page: t.page, ...r });
      console.log((r.ok ? "OK " : "FAIL ") + t.name + " " + (r.bytes || r.err || ""));
    } catch (e) {
      results.push({ id: t.id, name: t.name, page: t.page, err: e.message });
      console.log("FAIL " + t.name + " " + e.message);
    }
    await sleep(700);
  }
  fs.writeFileSync(path.join("veritabani", "tff-2-lig-2026-27", "logo-download.json"), JSON.stringify(results, null, 2));
  console.log("DONE " + results.filter(x => x.ok).length + "/" + TEAMS.length);
})();
