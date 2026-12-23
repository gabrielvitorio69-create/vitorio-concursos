import type { Metadata } from "next";
import { SITE } from "./config";

export function pageMetadata({ title, description, path, keywords }: { title: string; description: string; path: string; keywords?: string[] }): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Vitorio Concursos", locale: SITE.locale, type: "website", images: [{ url: `${SITE.url}/og.png`, width: 1200, height: 630, alt: "Projeto Petrobras 60D — Vitorio Concursos" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE.url}/og.png`] },
  };
}
