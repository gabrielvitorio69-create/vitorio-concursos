/**
 * Teste completo do site exportado (pasta /out).
 * Uso: npm run build && npm run test:links
 * 1) Testes estáticos em TODAS as páginas HTML: links internos, botões de compra, SEO.
 * 2) Testes em navegador (Playwright/Chromium) em larguras de celular, tablet e desktop:
 *    overflow horizontal, menu mobile, busca de ênfases, clique real nos botões de compra.
 */
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import http from "node:http";

const OUT = new URL("../out/", import.meta.url).pathname;
const PAYMENT_URL = readFileSync(new URL("../lib/config.ts", import.meta.url), "utf8").match(/PAYMENT_URL = "([^"]+)"/)[1];
const EXPECTED = "https://checkout.infinitepay.io/gabriel-vitorio-07/yxPjLqLvnp";
const errors = [];
const report = { pages: 0, buyButtons: 0, internalLinks: 0, externalLinks: new Set(), perPage: [] };
const fail = (m) => errors.push(m);

if (PAYMENT_URL !== EXPECTED) fail(`PAYMENT_URL em lib/config.ts difere do link oficial: ${PAYMENT_URL}`);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html") && !f.includes("/_next/"));
const routeOf = (f) => "/" + f.slice(OUT.length).replace(/index\.html$/, "").replace(/\.html$/, "/");
const routeExists = (path) => {
  const clean = path.split("#")[0].split("?")[0];
  if (clean === "" ) return true;
  const p = join(OUT, decodeURIComponent(clean));
  return existsSync(p) && statSync(p).isFile() ? true : existsSync(join(p, "index.html"));
};

const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

for (const file of htmlFiles) {
  const route = routeOf(file);
  if (route === "/404/" || route === "/_not-found/") continue;
  const html = readFileSync(file, "utf8");
  report.pages++;
  const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
  let buys = 0;
  for (const a of anchors) {
    const href = (attr(a, "href") || "").replace(/&amp;/g, "&");
    if (/data-buy="true"/.test(a)) {
      buys++;
      if (href !== EXPECTED) fail(`${route}: botão de compra aponta para ${href}`);
      if (attr(a, "target") !== "_blank") fail(`${route}: botão de compra sem target=_blank`);
      if (!/noopener/.test(attr(a, "rel") || "")) fail(`${route}: botão de compra sem rel=noopener`);
    } else if (/infinitepay|checkout/i.test(href)) {
      fail(`${route}: link de checkout sem data-buy: ${href}`);
    }
    if (href.startsWith("/")) {
      report.internalLinks++;
      if (!routeExists(href)) fail(`${route}: link interno quebrado ${href}`);
    } else if (/^https?:/.test(href)) report.externalLinks.add(href);
    else if (href && !href.startsWith("#") && !href.startsWith("mailto:")) fail(`${route}: href suspeito ${href}`);
  }
  // botões sem ação
  if (/<a\b(?![^>]*href=)[^>]*>/.test(html)) fail(`${route}: <a> sem href`);
  // SEO
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const h1 = (html.match(/<h1\b/g) || []).length;
  const og = /property="og:title"/.test(html);
  if (!title) fail(`${route}: sem <title>`);
  if (!desc) fail(`${route}: sem meta description`);
  if (!canonical) fail(`${route}: sem canonical`);
  else if (!canonical.endsWith(route)) fail(`${route}: canonical incorreto ${canonical}`);
  if (h1 !== 1) fail(`${route}: ${h1} <h1> (esperado 1)`);
  if (!og) fail(`${route}: sem Open Graph`);
  if (!/lang="pt-BR"/.test(html)) fail(`${route}: sem lang pt-BR`);
  const isEnfase = /^\/petrobras\/(medio-tecnico|superior)\/[^/]+\/$/.test(route);
  if (isEnfase) {
    if (buys < 6) fail(`${route}: apenas ${buys} botões de compra`);
    if (!/R\$(\s|\u00a0|&nbsp;)350,00/.test(html)) fail(`${route}: preço não encontrado`);
    if (!/id="conteudo-programatico"/.test(html)) fail(`${route}: sem conteúdo programático`);
    for (const t of ["Bloco I", "Conhecimentos básicos", "Edital nº 1 – PETROBRAS/PSP RH", "Cebraspe", "Professor Gabriel", "O material é oficial da Petrobras?", "Sua preparação merece um planejamento."]) {
      if (!html.includes(t)) fail(`${route}: conteúdo obrigatório ausente: ${t}`);
    }
    for (const t of ["Cronograma estratégico de 60 dias", "Apostila completa", "O Néctar da Petrobras", "10 simulados com gabaritos comentados", "Guia de dicas de prova"]) {
      if (!html.includes(t)) fail(`${route}: item do kit ausente: ${t}`);
    }
  }
  report.buyButtons += buys;
  report.perPage.push({ route, buys, title });
}

// sitemap/robots
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (sitemapUrls.length < 48) fail(`sitemap com ${sitemapUrls.length} URLs`);
for (const u of sitemapUrls) if (!routeExists(new URL(u).pathname)) fail(`sitemap aponta para rota inexistente: ${u}`);
if (!readFileSync(join(OUT, "robots.txt"), "utf8").includes("Sitemap:")) fail("robots.txt sem Sitemap");

const forbidden = [/garant(ia|imos|e) (de )?aprova/i, /parceir[oa] oficial/i, /material oficial da petrobras/i];
for (const file of htmlFiles) {
  const text = readFileSync(file, "utf8").replace(/<[^>]+>/g, " ");
  for (const re of forbidden) {
    const m = text.match(re);
    if (m && !/não|Não|nenhum|Nenhum|Sem |sem /.test(text.slice(Math.max(0, m.index - 60), m.index))) fail(`${routeOf(file)}: frase proibida "${m[0]}"`);
  }
}

console.log(`\n== Testes estáticos ==\nPáginas: ${report.pages}\nBotões de compra: ${report.buyButtons}\nLinks internos verificados: ${report.internalLinks}\nLinks externos únicos: ${report.externalLinks.size}`);
[...report.externalLinks].sort().forEach((u) => console.log("  externo:", u));

// ---------- Navegador ----------
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  let f = join(OUT, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) { res.writeHead(404, { "content-type": "text/html" }); res.end(readFileSync(join(OUT, "404.html"))); return; }
  res.writeHead(200, { "content-type": MIME[extname(f)] || "application/octet-stream" });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(4173, r));
const BASE = "http://localhost:4173";

let pw;
try { pw = await import("playwright"); } catch { const { createRequire } = await import("node:module"); pw = createRequire(import.meta.url)("playwright"); }
const browser = await pw.chromium.launch();
const viewports = [
  { name: "celular-360", width: 360, height: 740 },
  { name: "celular-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1366", width: 1366, height: 900 },
];
const routes = report.perPage.map((p) => p.route);
let checks = 0;
for (const vp of viewports) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.width < 768, hasTouch: vp.width < 768 });
  await ctx.route(/^(?!http:\/\/localhost).*/, (r) => r.abort()); // nada sai para a internet
  const page = await ctx.newPage();
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(e.message));
  for (const r of routes) {
    const resp = await page.goto(BASE + r, { waitUntil: "load" });
    if (!resp || resp.status() !== 200) fail(`[${vp.name}] ${r}: HTTP ${resp?.status()}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) fail(`[${vp.name}] ${r}: overflow horizontal de ${overflow}px`);
    const small = await page.evaluate(() => [...document.querySelectorAll("a[data-buy]")].filter((a) => { const b = a.getBoundingClientRect(); return b.width > 0 && (b.height < 40); }).length);
    if (small) fail(`[${vp.name}] ${r}: ${small} botão(ões) de compra com menos de 40px de altura`);
    checks++;
  }
  if (consoleErrors.length) fail(`[${vp.name}] erros de JavaScript: ${consoleErrors.slice(0, 3).join(" | ")}`);
  await ctx.close();
}

// Fluxo completo no celular: início -> escolaridade -> lista -> busca -> ênfase -> clique em TODOS os botões de compra
{
  const ctx = await browser.newContext({ ...pw.devices["iPhone 13"] });
  await ctx.route(/^(?!http:\/\/localhost).*/, (r) => r.abort());
  // o checkout real não é carregado no teste: devolvemos uma página vazia para registrar a URL aberta
  await ctx.route("https://checkout.infinitepay.io/**", (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>stub</title>" }));
  const page = await ctx.newPage();
  await page.goto(BASE + "/");
  await page.getByRole("link", { name: /encontrar minha ênfase/i }).first().click();
  await page.waitForURL("**/petrobras/");
  await page.getByRole("link", { name: /nível médio \/ técnico/i }).first().click();
  await page.waitForURL("**/petrobras/medio-tecnico/");
  await page.fill("#busca", "eletrica");
  const n = await page.locator("#lista-enfases a").count();
  if (n < 2 || !(await page.locator("a[href='/petrobras/medio-tecnico/manutencao-eletrica/']").count())) fail(`busca "eletrica" (técnico) retornou ${n} resultados`);
  await page.fill("#busca", "xyzinexistente");
  if (await page.locator("#lista-enfases a").count() !== 0) fail("busca sem resultado não esvaziou a lista");
  await page.fill("#busca", "elétrica");
  await page.locator("a[href='/petrobras/medio-tecnico/manutencao-eletrica/']").click();
  await page.waitForURL("**/manutencao-eletrica/");
  await page.waitForLoadState("networkidle");
  // menu mobile
  await page.getByRole("button", { name: /abrir menu/i }).click();
  try { await page.locator("#menu-mobile").waitFor({ state: "visible", timeout: 5000 }); } catch { fail("menu mobile não abriu"); }
  if ((await page.locator("#menu-mobile a[data-buy]").getAttribute("href")) !== EXPECTED) fail("botão de compra do menu mobile com link errado");
  await page.getByRole("button", { name: /fechar menu/i }).click();
  // voltar
  await page.goBack();
  await page.waitForURL("**/petrobras/medio-tecnico/");
  await page.goForward();
  // clicar em cada botão de compra visível e capturar a nova aba
  const buys = page.locator("a[data-buy]");
  const total = await buys.count();
  let clicked = 0;
  for (let i = 0; i < total; i++) {
    const b = buys.nth(i);
    if (!(await b.isVisible())) continue;
    await b.scrollIntoViewIfNeeded();
    const [popup] = await Promise.all([ctx.waitForEvent("page"), b.click()]);
    await popup.waitForLoadState();
    const url = popup.url();
    if (url !== EXPECTED) fail(`clique no botão ${i} (${await b.getAttribute("data-location")}) abriu ${url}`);
    await popup.close();
    clicked++;
  }
  if (clicked < 6) fail(`apenas ${clicked} botões de compra clicáveis na página de ênfase (celular)`);
  console.log(`\nFluxo mobile completo OK — ${clicked} botões de compra clicados na página de ênfase, todos abriram o checkout.`);
  // FAQ expansível e conteúdo programático
  const det = page.locator("#conteudo-programatico details").first();
  await det.locator("summary").click();
  await ctx.close();
}
await browser.close();
server.close();

console.log(`\n== Testes no navegador ==\n${checks} carregamentos de página em ${viewports.length} larguras de tela (${viewports.map((v) => v.width + "px").join(", ")}).`);
const summary = { date: new Date().toISOString(), pages: report.pages, buyButtons: report.buyButtons, internalLinks: report.internalLinks, browserChecks: checks, errors };
writeFileSync(new URL("../docs/test-results.json", import.meta.url), JSON.stringify({ ...summary, perPage: report.perPage }, null, 2));
if (errors.length) {
  console.log(`\n✗ ${errors.length} problema(s):`);
  errors.forEach((e) => console.log("  -", e));
  process.exit(1);
}
console.log("\n✓ Todos os testes passaram.");
