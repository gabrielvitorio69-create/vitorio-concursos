import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { publishedEnfases, enfaseUrl } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["/", "/petrobras/", "/petrobras/medio-tecnico/", "/petrobras/superior/", "/professor-gabriel/", "/fontes/", "/aviso-legal/", "/privacidade/"];
  return [
    ...fixed.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...publishedEnfases().map((e) => ({ url: `${SITE.url}${enfaseUrl(e)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
