import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EDITAIS } from "@/data/editais";
import { ENFASES } from "@/data/enfases";
import { ESCOLARIDADES, enfaseUrl } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { RESEARCH_NOTES } from "@/data/editais";

export const metadata = pageMetadata({
  title: "Fontes oficiais e editais de referência — Concurso Petrobras",
  description: "Editais oficiais da Petrobras consultados para montar a lista de ênfases e o conteúdo programático do Projeto Petrobras 60D, com status de validação.",
  path: "/fontes/",
});

const STATUS = { validado: "Validado", parcial: "Parcial", pendente: "Pendente (não publicado)" } as const;

export default function FontesPage() {
  return (
    <section className="section">
      <div className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Início" }, { href: "/fontes/", label: "Fontes oficiais" }]} />
        <h1 className="mt-8 text-4xl font-extrabold">Fontes oficiais e editais de referência</h1>
        <p className="lead mt-4 max-w-3xl">
          Transparência sobre de onde vêm as ênfases e os conteúdos programáticos exibidos no site. As ênfases são históricas e pertencem a editais diferentes.
          Um novo edital pode alterar nomes, requisitos e conteúdos — consulte sempre o edital vigente.
        </p>
        {RESEARCH_NOTES.length > 0 && (
          <div className="mt-8 rounded-2xl border border-gold-500/30 bg-gold-300/10 p-5 text-sm leading-relaxed">
            <h2 className="text-base font-bold">Notas da pesquisa e divergências registradas</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">{RESEARCH_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
        <div className="mt-10 space-y-8">
          {EDITAIS.map((ed) => {
            const list = ENFASES.filter((e) => e.editalId === ed.id).sort((a, b) => (a.numero ?? 0) - (b.numero ?? 0));
            return (
              <article key={ed.id} className="card p-6">
                <h2 className="text-xl font-bold">{ed.nome}</h2>
                <p className="mt-1 text-sm text-ink-700">{ESCOLARIDADES[ed.escolaridade].label} · {ed.cargo} · Banca: {ed.banca} · Ano: {ed.ano}{ed.dataPublicacao ? ` · Publicação: ${ed.dataPublicacao}` : ""}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {ed.fontes.map((f) => <li key={f.url}><a className="break-all text-brand-700 underline" href={f.url} target="_blank" rel="noopener noreferrer">{f.titulo}</a></li>)}
                </ul>
                {ed.observacoes && <p className="mt-3 text-sm text-ink-700">{ed.observacoes}</p>}
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[32rem] text-left text-sm">
                    <thead><tr className="border-b text-xs uppercase tracking-wider text-ink-700"><th className="py-2 pr-3">Nº</th><th className="py-2 pr-3">Ênfase</th><th className="py-2">Status</th></tr></thead>
                    <tbody>
                      {list.map((e) => (
                        <tr key={e.slug} className="border-b border-ink-900/[0.05]">
                          <td className="py-2 pr-3">{e.numero ?? "—"}</td>
                          <td className="py-2 pr-3">{e.status === "pendente" ? e.nome : <Link className="text-brand-700 underline" href={enfaseUrl(e)}>{e.nome}</Link>}</td>
                          <td className="py-2">{STATUS[e.status]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
