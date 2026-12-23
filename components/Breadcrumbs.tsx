import Link from "next/link";
import { SITE } from "@/lib/config";

export function Breadcrumbs({ items, dark = false }: { items: { href: string; label: string }[]; dark?: boolean }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: `${SITE.url}${it.href}` })),
  };
  return (
    <nav aria-label="Trilha de navegação" className={`text-sm ${dark ? "text-white/60" : "text-ink-700"}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className={dark ? "text-white" : "text-ink-950"}>{it.label}</span>
            ) : (
              <Link href={it.href} className={`underline-offset-4 hover:underline ${dark ? "hover:text-gold-300" : "hover:text-brand-700"}`}>{it.label}</Link>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
