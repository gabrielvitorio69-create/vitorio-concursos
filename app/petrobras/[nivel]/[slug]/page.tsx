import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyButton } from "@/components/BuyButton";
import { Icon } from "@/components/Icon";
import { Syllabus } from "@/components/Syllabus";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { BoardBanner, KitGrid, Diferenciais, TeacherSection, OfferCard, FAQ, buildFaq, FinalCTA, SectionHeading, DisclaimerBox, Testimonials } from "@/components/sections";
import { ESCOLARIDADES, enfasesBy, enfaseUrl, getEdital, getEnfase, publishedEnfases } from "@/lib/data";
import { PRODUCT, SITE, formatPrice, EXAM_BOARD } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedEnfases().map((e) => ({ nivel: e.escolaridade, slug: e.slug }));
}

type P = { params: Promise<{ nivel: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { nivel, slug } = await params;
  const e = getEnfase(nivel, slug);
  if (!e) return {};
  const esc = ESCOLARIDADES[e.escolaridade].label;
  const nome = e.nomeCurto ?? e.nome;
  return pageMetadata({
    title: `Petrobras ${nome}: apostila, simulados e conteúdo programático`,
    description: `Projeto Petrobras 60D para a ênfase ${e.nome} (${esc}), no modelo da ${EXAM_BOARD.short}: cronograma de 60 dias, apostila completa, apostila resumida, 10 simulados comentados e conteúdo programático do edital de referência.`,
    path: enfaseUrl(e),
    keywords: [`concurso Petrobras ${nome}`, "Petrobras Cesgranrio", `apostila Petrobras ${nome}`, `simulado Petrobras ${nome}`, "conteúdo programático Petrobras", e.escolaridade === "superior" ? "Petrobras nível superior" : "Petrobras nível técnico"],
  });
}

export default async function EnfasePage({ params }: P) {
  const { nivel, slug } = await params;
  const e = getEnfase(nivel, slug);
  if (!e) notFound();
  const ed = getEdital(e.editalId);
  const esc = ESCOLARIDADES[e.escolaridade];
  const faq = buildFaq(e.nome);
  const related = enfasesBy(e.escolaridade).filter((x) => x.slug !== e.slug && x.area === e.area).slice(0, 3);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${PRODUCT.name} — ${e.nome}`,
    description: `Material digital preparatório independente para a ênfase ${e.nome} (${esc.label}) do concurso Petrobras.`,
    brand: { "@type": "Brand", name: "Vitorio Concursos" },
    category: "Material preparatório para concursos",
    offers: { "@type": "Offer", price: (PRODUCT.priceCents / 100).toFixed(2), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: `${SITE.url}${enfaseUrl(e)}` },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      {/* BLOCO 1 + 2 — Identificação e headline */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid gap-10 py-10 sm:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <Breadcrumbs dark items={[{ href: "/", label: "Início" }, { href: "/petrobras/", label: "Petrobras" }, { href: `/petrobras/${e.escolaridade}/`, label: esc.label }, { href: enfaseUrl(e), label: e.nomeCurto ?? e.nome }]} />
            <ul className="mt-7 flex flex-wrap gap-2 text-xs font-semibold" aria-label="Identificação">
              <li className="rounded-full bg-white/10 px-3 py-1.5">Petrobras</li>
              <li className="rounded-full bg-white/10 px-3 py-1.5">{esc.label}</li>
              <li className="rounded-full bg-gold-400/20 px-3 py-1.5 text-gold-300">{e.numero !== null ? `Ênfase ${e.numero} · ` : ""}{e.nome}</li>
            </ul>
            <h1 className="mt-6 font-display text-3xl font-extrabold uppercase leading-[1.1] !text-white sm:text-5xl">
              Prepare-se para a ênfase de <span className="text-gold-400">{e.nome}</span> com o Projeto Petrobras 60D.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/75">Uma preparação direcionada para estudar o conteúdo da sua especialidade com organização, estratégia e foco.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BuyButton location="topo" escolaridade={e.escolaridade} />
              <a href="#conteudo-programatico" className="btn-ghost-dark">Ver conteúdo programático</a>
            </div>
          </div>
          <aside className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur">
            <h2 className="text-sm font-semibold uppercase tracking-wider !text-gold-300">Ficha da ênfase</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-white/50">Cargo / ênfase</dt><dd className="font-semibold text-white">{ed.cargo} — {e.nome}</dd></div>
              <div><dt className="text-white/50">Escolaridade</dt><dd className="font-semibold text-white">{esc.label}</dd></div>
              <div><dt className="text-white/50">Edital de referência</dt><dd className="font-semibold text-white">{ed.nome}</dd></div>
              <div className="flex gap-6">
                <div><dt className="text-white/50">Ano</dt><dd className="font-semibold text-white">{ed.ano}</dd></div>
                <div><dt className="text-white/50">Banca do edital</dt><dd className="font-semibold text-white">{ed.banca}</dd></div>
              </div>
              <div className="rounded-lg bg-gold-400/15 px-3 py-2"><dt className="text-gold-300/80">Próximo concurso</dt><dd className="font-semibold text-gold-300">Banca {EXAM_BOARD.name} · material no modelo {EXAM_BOARD.short}</dd></div>
              {e.requisito && (
                <div>
                  <dt className="text-white/50">Requisito (edital)</dt>
                  <dd className="text-white/85">
                    {e.requisito.length > 160 ? (
                      <details className="group">
                        <summary className="cursor-pointer list-none">
                          <span className="group-open:hidden">{e.requisito.slice(0, 120).replace(/[,;\s]+\S*$/, "")}… </span>
                          <span className="font-semibold text-gold-300 underline group-open:hidden">ver completo</span>
                          <span className="hidden font-semibold text-gold-300 underline group-open:inline">ocultar</span>
                        </summary>
                        <p className="mt-1">{e.requisito}</p>
                      </details>
                    ) : (
                      e.requisito
                    )}
                  </dd>
                </div>
              )}
              <div className="border-t border-white/10 pt-3"><dt className="text-white/50">Investimento</dt><dd className="font-display text-2xl font-extrabold text-white">{formatPrice()}</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Sobre o material */}
      <section className="section !pb-0">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHeading eyebrow="Sobre a ênfase" title={e.nome} lead={e.descricao} />
          <div className="card p-6 text-sm leading-relaxed text-ink-700">
            <p>
              O <strong>Projeto Petrobras 60D — {e.nomeCurto ?? e.nome}</strong> organiza o seu estudo em 60 dias, com cronograma, apostila completa, revisão estratégica,
              10 simulados comentados e um guia de prova. O conteúdo segue o programa do <strong>{ed.nome}</strong> ({ed.banca}, {ed.ano}), último edital da ênfase, e todo o material é elaborado no <strong>modelo da {EXAM_BOARD.short}</strong>, banca contratada para o próximo concurso.
            </p>
            {ed.estruturaProva && <p className="mt-3"><strong>Prova no edital anterior ({ed.banca}):</strong> {ed.estruturaProva}</p>}
          </div>
        </div>
      </section>

      <section className="pt-10 sm:pt-14">
        <div className="container-x"><BoardBanner /></div>
      </section>

      {/* BLOCO 3 — Conteúdo programático */}
      <section id="conteudo-programatico" className="section scroll-mt-16">
        <div className="container-x">
          <SectionHeading eyebrow="Conteúdo programático" title="O que estudar para a sua ênfase" lead={<>Conteúdo organizado conforme o <strong>{ed.nome}</strong>. Toque em cada disciplina para ver os tópicos.</>} />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
            <Syllabus
              groups={[
                { titulo: "Conhecimentos específicos", descricao: `Exclusivos da ênfase ${e.nome}.`, disciplinas: e.conhecimentosEspecificos },
                ...(ed.conhecimentosBasicos.length ? [{ titulo: "Conhecimentos básicos", descricao: "Disciplinas comuns a todas as ênfases deste edital.", disciplinas: ed.conhecimentosBasicos }] : []),
              ]}
            />
            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <div className="card p-5 text-sm">
                <p className="flex items-center gap-2 font-bold"><Icon name="doc" className="h-4 w-4 text-brand-600" /> Fonte oficial</p>
                <ul className="mt-2 space-y-2">
                  {ed.fontes.map((f) => (
                    <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline underline-offset-2">{f.titulo}</a></li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-ink-700">
                  Status: {e.status === "validado" ? "conferido com o edital oficial" : "conferido parcialmente — veja a observação"}.
                </p>
                {(e.observacoes || ed.observacoes) && <p className="mt-2 rounded-lg bg-gold-300/20 p-3 text-xs leading-relaxed">{e.observacoes ?? ed.observacoes}</p>}
              </div>
              <div className="card p-5 text-center">
                <p className="text-sm text-ink-700">Material completo da ênfase</p>
                <p className="font-display text-3xl font-extrabold">{formatPrice()}</p>
                <div className="mt-3"><BuyButton location="conteudo-lateral" escolaridade={e.escolaridade} size="md" full>Quero meu material</BuyButton></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* BLOCO 4 — O que você vai receber */}
      <section className="section bg-ink-900/[0.025]">
        <div className="container-x">
          <SectionHeading eyebrow="O que você vai receber" title="5 materiais digitais para a sua preparação" lead={`Todos organizados para a ênfase ${e.nome}.`} />
          <div className="mt-10"><KitGrid /></div>
          <div className="mt-10 text-center"><BuyButton location="meio-kit" escolaridade={e.escolaridade} /></div>
        </div>
      </section>

      {/* BLOCO 5 — Diferenciais */}
      <section className="section bg-ink-950">
        <div className="container-x">
          <SectionHeading dark eyebrow="Diferenciais" title="Por que estudar com o Projeto Petrobras 60D" />
          <div className="mt-10"><Diferenciais /></div>
        </div>
      </section>

      {/* BLOCO 6 — Professor Gabriel */}
      <section className="section">
        <div className="container-x"><TeacherSection /></div>
      </section>

      {/* BLOCO 7 — Oferta */}
      <section id="oferta" className="section scroll-mt-16 bg-grid-light">
        <div className="container-x max-w-3xl">
          <OfferCard enfaseNome={e.nome} location="oferta" escolaridade={e.escolaridade} />
        </div>
      </section>

      {/* Depoimentos */}
      <section className="section !pt-0">
        <div className="container-x"><h2 className="text-2xl font-bold">O que dizem sobre a preparação</h2><div className="mt-6"><Testimonials /></div></div>
      </section>

      {/* BLOCO 8 — FAQ */}
      <section className="section bg-ink-900/[0.025]">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Perguntas frequentes" title="Tire suas dúvidas" />
          <div className="mt-8"><FAQ items={faq} /></div>
          <div className="mt-8"><DisclaimerBox /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section !py-14">
          <div className="container-x">
            <h2 className="text-2xl font-bold">Outras ênfases da área de {e.area}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}><Link href={enfaseUrl(r)} className="card flex h-full items-center justify-between gap-3 p-5 font-semibold hover:border-brand-300 hover:text-brand-700">{r.nome}<Icon name="arrow" className="h-4 w-4 shrink-0" /></Link></li>
              ))}
            </ul>
            <Link href={`/petrobras/${e.escolaridade}/`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700"><Icon name="arrowLeft" className="h-4 w-4" /> Ver todas as ênfases de {esc.label}</Link>
          </div>
        </section>
      )}

      {/* BLOCO 9 — Chamada final */}
      <FinalCTA location="cta-final" buyLabel="Adquirir meu material" escolaridade={e.escolaridade} />
      <div className="h-20 md:hidden" aria-hidden="true" />
      <StickyBuyBar escolaridade={e.escolaridade} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
