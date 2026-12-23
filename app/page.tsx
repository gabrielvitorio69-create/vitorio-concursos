import Link from "next/link";
import { Icon } from "@/components/Icon";
import { BoardBanner, KitGrid, KitMockup, SectionHeading, TeacherSection, SocialSection, HowItWorks, FinalCTA, Testimonials, DisclaimerBox, FAQ, buildFaq } from "@/components/sections";
import { enfasesBy } from "@/lib/data";
import { formatPrice } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projeto Petrobras 60D | Preparação para o Concurso Petrobras — Vitorio Concursos",
  description:
    "Sua preparação para a Petrobras começa aqui: cronograma de 60 dias, apostila completa, apostila resumida, 10 simulados comentados e guia de prova para ênfases de nível técnico e superior.",
  path: "/",
  keywords: ["concurso Petrobras", "Petrobras Cesgranrio", "Petrobras nível técnico", "Petrobras nível superior", "apostila Petrobras", "material Petrobras", "simulado Petrobras", "preparação Petrobras"],
});

export default function Home() {
  const tec = enfasesBy("medio-tecnico").length;
  const sup = enfasesBy("superior").length;
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-500/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-gold-400/15 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div>
            <span className="eyebrow-dark fade-up"><Icon name="target" className="h-3.5 w-3.5" /> Projeto Petrobras 60D</span>
            <h1 className="fade-up mt-6 font-display text-[2.35rem] font-extrabold uppercase leading-[1.05] !text-white sm:text-6xl lg:text-[4.1rem]">
              Sua preparação para a <span className="text-gold-400">Petrobras</span> começa aqui.
            </h1>
            <p className="fade-up-2 mt-6 max-w-xl text-lg font-medium text-white/90 sm:text-xl">
              Estude com estratégia, planejamento e materiais direcionados para a sua ênfase.
            </p>
            <p className="fade-up-2 mt-3 max-w-xl text-base leading-relaxed text-white/65">
              Conheça o Projeto Petrobras 60D, uma preparação desenvolvida pela Vitorio Concursos para candidatos de nível médio, técnico e superior.
            </p>
            <div className="fade-up-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/petrobras/" className="btn-gold px-7 py-4 text-base sm:text-lg">
                Encontrar minha ênfase <Icon name="arrow" className="h-5 w-5" />
              </Link>
              <a href="#o-projeto" className="btn-ghost-dark">Conhecer o projeto</a>
            </div>
            <dl className="fade-up-3 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div><dt className="text-xs text-white/55">Ênfases técnicas</dt><dd className="font-display text-2xl font-bold text-white">{tec}</dd></div>
              <div><dt className="text-xs text-white/55">Ênfases superiores</dt><dd className="font-display text-2xl font-bold text-white">{sup}</dd></div>
              <div><dt className="text-xs text-white/55">Preparação</dt><dd className="font-display text-2xl font-bold text-white">60 dias</dd></div>
            </dl>
          </div>
          <KitMockup />
        </div>
      </section>

      {/* BANCA */}
      <section className="pt-10 sm:pt-14">
        <div className="container-x"><BoardBanner /></div>
      </section>

      {/* APRESENTAÇÃO */}
      <section id="o-projeto" className="section scroll-mt-16 !pt-12 sm:!pt-16">
        <div className="container-x">
          <SectionHeading
            eyebrow="O que é o Projeto Petrobras 60D"
            title={<>Uma preparação direcionada de <span className="text-brand-700">60 dias</span>, feita para a sua ênfase.</>}
            lead="Organização, estratégia e foco no conteúdo do concurso. Você recebe cinco materiais digitais que trabalham juntos: do planejamento diário à revisão final."
          />
          <div className="mt-12"><KitGrid /></div>
          <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-brand-50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink-800"><strong className="font-display text-xl">{formatPrice()}</strong> · os cinco materiais da sua ênfase em formato digital.</p>
            <Link href="/petrobras/" className="btn-primary">Escolher minha ênfase <Icon name="arrow" className="h-5 w-5" /></Link>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="section bg-grid-light bg-ink-900/[0.02]">
        <div className="container-x">
          <SectionHeading eyebrow="Como funciona" title="Do primeiro clique ao seu material em 5 passos." center />
          <div className="mt-12"><HowItWorks /></div>
        </div>
      </section>

      {/* AUTORIDADE */}
      <section className="section">
        <div className="container-x"><TeacherSection /></div>
      </section>

      {/* REDES SOCIAIS */}
      <section className="section bg-ink-900/[0.025]">
        <div className="container-x">
          <SectionHeading eyebrow="Canais oficiais" title="Acompanhe a Vitorio Concursos." lead="Conteúdo gratuito, dicas e novidades sobre os concursos da Petrobras e da Transpetro." />
          <div className="mt-10"><SocialSection /></div>
        </div>
      </section>

      {/* DEPOIMENTOS + FAQ */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Alunos" title="Depoimentos" />
            <div className="mt-8"><Testimonials columns={1} /></div>
            <div className="mt-8"><DisclaimerBox /></div>
          </div>
          <div>
            <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
            <div className="mt-8"><FAQ items={buildFaq().slice(0, 6)} /></div>
            <div className="mt-6"><Link href="/petrobras/" className="btn-gold px-5 py-3 text-sm sm:text-base">Adquirir meu material <Icon name="arrow" className="h-5 w-5" /></Link></div>
          </div>
        </div>
      </section>

      <FinalCTA location="home-cta-final" />
    </>
  );
}
