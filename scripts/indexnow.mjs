// Tells Bing (and so ChatGPT search, Copilot, DuckDuckGo) about every URL of the sitemap. Run after a deploy:
//   node scripts/indexnow.mjs
const KEY = "ca2afe6be8bb60cc0c94910a6da95625";
const SITE = "https://scanzivo.com";
const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))];
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "scanzivo.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs, HTTP ${res.status}`);
