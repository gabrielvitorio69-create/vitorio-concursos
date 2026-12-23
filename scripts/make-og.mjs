/** Gera public/og.png (1200x630) para Open Graph. Uso: node scripts/make-og.mjs */
import { createRequire } from "node:module";
const pw = createRequire(import.meta.url)("playwright");
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:#05201a;color:#fff;position:relative;overflow:hidden}
.g{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:44px 44px}
.b1{position:absolute;right:-120px;top:-160px;width:560px;height:560px;border-radius:50%;background:rgba(31,138,90,.45);filter:blur(80px)}
.b2{position:absolute;left:-80px;bottom:-200px;width:460px;height:460px;border-radius:50%;background:rgba(240,199,90,.22);filter:blur(80px)}
.c{position:relative;padding:72px 80px}
.tag{display:inline-block;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:8px 16px;color:#f6dc8a;font-weight:700;letter-spacing:.16em;font-size:18px}
h1{font-size:76px;line-height:1.02;margin:28px 0 0;font-weight:900;text-transform:uppercase;letter-spacing:-.02em}
h1 span{color:#f0c75a}
p{font-size:28px;color:rgba(255,255,255,.75);margin:24px 0 0}
.f{position:absolute;left:80px;bottom:60px;display:flex;align-items:center;gap:16px;font-size:26px;font-weight:800}
.l{width:52px;height:52px;border-radius:14px;background:#0d4530;display:grid;place-items:center;border:1px solid rgba(240,199,90,.5)}
.f small{display:block;font-size:16px;color:rgba(255,255,255,.6);letter-spacing:.18em;font-weight:600}
</style></head><body><div class="g"></div><div class="b1"></div><div class="b2"></div><div class="c">
<div class="tag">PROJETO PETROBRAS 60D</div>
<h1>Sua preparação para a <span>Petrobras</span> começa aqui.</h1>
<p>Cronograma de 60 dias · apostilas · 10 simulados comentados · guia de prova</p></div>
<div class="f"><div class="l"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 5l8 14 8-14" fill="none" stroke="#f0c75a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="5.5" r="1.6" fill="#fff"/></svg></div>
<div>Vitorio <span style="color:#f0c75a">Concursos</span><small>PROFESSOR GABRIEL</small></div></div></body></html>`;
const b = await pw.chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html);
await p.screenshot({ path: new URL("../public/og.png", import.meta.url).pathname });
await b.close();
console.log("public/og.png gerado");
