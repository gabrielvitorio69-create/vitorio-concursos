"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "./Icon";

export interface EnfaseCard {
  slug: string;
  href: string;
  nome: string;
  numero: number | null;
  area: string;
  descricao: string;
  escolaridadeLabel: string;
  editalNome: string;
  ano: number;
  banca: string;
}

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function EnfaseExplorer({ items }: { items: EnfaseCard[] }) {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("Todas");
  const areas = useMemo(() => ["Todas", ...Array.from(new Set(items.map((i) => i.area))).sort((a, b) => a.localeCompare(b, "pt-BR"))], [items]);
  const filtered = useMemo(() => {
    const nq = normalize(q.trim());
    return items.filter((i) => (area === "Todas" || i.area === area) && (!nq || normalize(`${i.nome} ${i.area} ${i.descricao}`).includes(nq)));
  }, [items, q, area]);

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-5 border-b border-ink-900/[0.06] bg-white/90 px-5 py-4 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-4 sm:shadow-card">
        <label htmlFor="busca" className="sr-only">Buscar ênfase pelo nome</label>
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-700/60" />
          <input
            id="busca"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar ênfase (ex.: elétrica)"
            className="h-12 w-full rounded-xl border border-ink-900/15 bg-white pl-12 pr-4 text-base outline-none transition placeholder:text-ink-700/50 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20"
            autoComplete="off"
          />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por área">
          {areas.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setArea(a)}
              aria-pressed={area === a}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${area === a ? "border-brand-700 bg-brand-700 text-white" : "border-ink-900/15 bg-white text-ink-800 hover:border-brand-600"}`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-700" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "ênfase encontrada" : "ênfases encontradas"}
      </p>

      <ul id="lista-enfases" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((i) => (
          <li key={i.slug}>
            <Link href={i.href} className="group card flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-300">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{i.area}</span>
                {i.numero !== null && <span className="text-xs font-semibold text-ink-700/60">Ênfase {i.numero}</span>}
              </div>
              <h3 className="mt-3 text-lg font-bold leading-snug group-hover:text-brand-700">{i.nome}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-700">{i.descricao}</p>
              <dl className="mt-4 space-y-1 border-t border-ink-900/[0.06] pt-3 text-xs text-ink-700">
                <div className="flex gap-1"><dt className="font-semibold">Escolaridade:</dt><dd>{i.escolaridadeLabel}</dd></div>
                <div className="flex gap-1"><dt className="font-semibold">Edital:</dt><dd>{i.editalNome} ({i.banca})</dd></div>
              </dl>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                Conhecer o material <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-ink-900/15 p-8 text-center text-ink-700">
          Nenhuma ênfase encontrada. Tente outro termo ou limpe os filtros.
          <button type="button" className="ml-2 font-semibold text-brand-700 underline" onClick={() => { setQ(""); setArea("Todas"); }}>Limpar</button>
        </div>
      )}
    </div>
  );
}
