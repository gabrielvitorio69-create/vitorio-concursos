"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/config";

/**
 * Analytics (GA4) e Meta Pixel — carregados SOMENTE se os IDs estiverem configurados
 * (variáveis NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_META_PIXEL_ID) e o visitante ACEITAR (LGPD).
 * Sem IDs, nenhum banner é exibido e nenhum script de terceiros é carregado.
 */
const KEY = "vc-consent-v1";

function loadScripts() {
  const w = window as unknown as Record<string, unknown> & { dataLayer: unknown[] };
  if (SITE.gaId && !document.getElementById("ga4")) {
    const s = document.createElement("script");
    s.id = "ga4";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE.gaId)}`;
    document.head.appendChild(s);
    w.dataLayer = w.dataLayer || [];
    // eslint-disable-next-line prefer-rest-params
    const gtag = function () { (w.dataLayer as unknown[]).push(arguments); };
    (w as Record<string, unknown>).gtag = gtag;
    // @ts-expect-error gtag variádico
    gtag("js", new Date()); gtag("config", SITE.gaId, { anonymize_ip: true });
  }
  if (SITE.metaPixelId && !document.getElementById("meta-pixel")) {
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return; const n: any = (f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement; t.async = true; t.src = v; t.id = "meta-pixel"; b.head.appendChild(t);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    (window as any).fbq("init", SITE.metaPixelId); (window as any).fbq("track", "PageView");
    /* eslint-enable */
  }
}

export function ConsentAnalytics() {
  const enabled = Boolean(SITE.gaId || SITE.metaPixelId);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const v = localStorage.getItem(KEY);
    if (v === "accepted") loadScripts();
    else if (!v) setShow(true);
  }, [enabled]);
  if (!enabled || !show) return null;
  const choose = (accepted: boolean) => {
    localStorage.setItem(KEY, accepted ? "accepted" : "declined");
    setShow(false);
    if (accepted) loadScripts();
  };
  return (
    <div role="dialog" aria-label="Preferências de cookies" className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-2xl bg-ink-950 p-5 text-sm text-white/80 shadow-2xl md:bottom-4">
      <p>
        Usamos cookies de medição (Google Analytics / Meta) apenas com o seu consentimento, para entender o uso do site. Veja a{" "}
        <Link href="/privacidade/" className="underline">política de privacidade</Link>.
      </p>
      <div className="mt-4 flex gap-2">
        <button className="btn-gold px-4 py-2 text-sm" onClick={() => choose(true)}>Aceitar</button>
        <button className="btn-ghost-dark px-4 py-2 text-sm" onClick={() => choose(false)}>Recusar</button>
      </div>
    </div>
  );
}
