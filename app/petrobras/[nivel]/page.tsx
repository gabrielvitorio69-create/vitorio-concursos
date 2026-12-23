import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnfaseExplorer } from "@/components/EnfaseExplorer";
import { Icon } from "@/components/Icon";
import { ESCOLARIDADES, enfasesBy, enfaseUrl, getEdital } from "@/lib/data";
import type { Escolaridade } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";
import { EDITAIS } from "@/data/editais";

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ nivel: "medio-tecnico" }, { nivel: "superior" }];
}

export async function generateMetadata({ params }: { params: Promise<{ nivel: string }> }) {
  const { nivel } = await params;
  const isTec = nivel === "medio-tecnico";
  return pageMetadata({
    title: isTec ? "Petrobras nível técnico: ênfases e conteúdo programático" : "Petrobras nível superior: ênfases e conteúdo programático",
    description: isTec
      ? "Lista das ênfases de nível médio/técnico da Petrobras com conteúdo programático do edital de referência. Encontre o material Projeto Petrobras 60D da sua ênfase."
      : "Lista das ênfases de nível superior da Petrobras com conteúdo programático do edital de referência. Encontre o material Projeto Petrobras 60D da sua ênfase.",
    path: `/petrobras/${nivel}/`,
    keywords: [isTec ? "Petrobras nível técnico" : "Petrobras nível superior", "conteúdo programático Petrobras", "apostila Petrobras", "ênfases Petrobras"],
  });
}

export default async function NivelPage({ params }: { params: Promise<{ nivel: string }> }) {
  const { nivel } = await params;
  if (nivel !== "medio-tecnico" && nivel !== "superior") notFound();
  const esc = nivel as Escolaridade;
  const meta = ESCOLARIDADES[esc];
  const list = enfasesBy(esc);
  const editais = EDITAIS.filter((e) => e.escolaridade === esc && list.some((l) => l.editalId === e.id));
  const items = list.map((e) => {
    const ed = getEdital(e.editalId);
    return {
      slug: e.slug,
      href: enfaseUrl(e),
      nome: e.nome,
      numero: e.numero,
      area: e.area,
      descricao: e.descricao,
      escolaridadeLabel: meta.label,
      editalNome: ed.nome,
      ano: ed.ano,
      banca: ed.banca,
    };
  });
  return (
    <>
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="container-x relative py-12 sm:py-16">
          <Breadcrumbs dark items={[{ href: "/", label: "Início" }, { href: "/petrobras/", label: "Petrobras" }, { href: `/petrobras/${esc}/`, label: meta.label }]} />
          <span className="eyebrow-dark mt-8">Etapa 2 de 3 · {meta.label}</span>
          <h1 className="mt-4 text-4xl font-extrabold !text-white sm:text-5xl">Ênfases de {meta.label}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">{meta.descricao} São {list.length} ênfases, cada uma com o conteúdo programático do edital de referência.</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/petrobras/" className="inline-flex items-center gap-2 text-white/70 hover:text-gold-300"><Icon name="arrowLeft" className="h-4 w-4" /> Trocar escolaridade</Link>
          </div>
        </div>
      </section>
      <section className="container-x py-10 sm:py-14">
        <EnfaseExplorer items={items} />
        <div className="mt-14 rounded-2xl border border-ink-900/[0.08] bg-ink-900/[0.02] p-6 text-sm leading-relaxed text-ink-700">
          <h2 className="text-base font-bold">Editais de referência desta lista</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {editais.map((e) => (<li key={e.id}>{e.nome} — {e.banca} ({e.ano})</li>))}
          </ul>
          <p className="mt-3">A banca contratada para o próximo concurso é a Fundação Cesgranrio, e todo o material segue o modelo da Cesgranrio. Os conteúdos exibidos são os dos últimos editais de cada ênfase; o novo edital pode alterar nomes, requisitos e conteúdos. Consulte sempre o edital vigente. <Link href="/fontes/" className="font-semibold text-brand-700 underline">Ver fontes oficiais</Link>.</p>
        </div>
      </section>
    </>
  );
}
