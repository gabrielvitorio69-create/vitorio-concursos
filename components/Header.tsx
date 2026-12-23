"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { paymentUrlFor } from "@/lib/config";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/petrobras/", label: "Escolher escolaridade" },
  { href: "/petrobras/medio-tecnico/", label: "Nível Médio/Técnico" },
  { href: "/petrobras/superior/", label: "Nível Superior" },
  { href: "/professor-gabriel/", label: "Professor Gabriel" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Botão de compra do menu: só em páginas de ênfase, com o link da escolaridade da página.
  const isEnfasePage = /^\/petrobras\/(medio-tecnico|superior)\/[^/]+\/?$/.test(pathname ?? "");
  const menuEsc = isEnfasePage ? (pathname!.startsWith("/petrobras/superior/") ? "superior" : "medio-tecnico") : null;
  const isActive = (href: string) => {
    const p = (pathname ?? "/").replace(/\/?$/, "/");
    return href === "/" || href === "/petrobras/" ? p === href : p.startsWith(href);
  };

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-ink-900/[0.06] bg-white/85 backdrop-blur-md">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV.slice(1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:text-brand-700 ${isActive(n.href) ? "text-brand-700" : "text-ink-700"}`}
              aria-current={isActive(n.href) ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/petrobras/" className="btn-primary hidden !px-4 !py-2.5 text-sm sm:inline-flex">
            Encontrar minha ênfase
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-ink-900/10 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
      {open && (
        <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Menu mobile" className="container-x flex flex-col gap-1 py-6">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-4 text-lg font-semibold ${isActive(n.href) ? "bg-brand-50 text-brand-700" : "text-ink-900"}`}
              >
                {n.label}
                <Icon name="arrow" className="h-5 w-5 opacity-50" />
              </Link>
            ))}
            {menuEsc ? (
              <a
                href={paymentUrlFor(menuEsc)}
                target="_blank"
                rel="noopener noreferrer"
                data-buy="true"
                data-escolaridade={menuEsc}
                data-location="menu-mobile"
                className="btn-gold mt-4 px-6 py-4"
              >
                Adquirir Projeto Petrobras 60D
              </a>
            ) : (
              <Link href="/petrobras/" onClick={() => setOpen(false)} className="btn-gold mt-4 px-6 py-4">
                Encontrar minha ênfase
              </Link>
            )}
          </nav>
        </div>
      )}
    </>
  );
}
