import { TeacherSection, SectionHeading, SocialSection, FinalCTA } from "@/components/sections";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Professor Gabriel — Vitorio Concursos | Preparação Petrobras e Transpetro",
  description: "Conheça o Professor Gabriel, responsável pela orientação pedagógica da Vitorio Concursos, com foco na preparação para Petrobras e Transpetro.",
  path: "/professor-gabriel/",
});

export default function ProfessorPage() {
  return (
    <>
      <section className="section">
        <div className="container-x">
          <Breadcrumbs items={[{ href: "/", label: "Início" }, { href: "/professor-gabriel/", label: "Professor Gabriel" }]} />
          <h1 className="sr-only">Professor Gabriel — Vitorio Concursos</h1>
          <div className="mt-10"><TeacherSection /></div>
        </div>
      </section>
      <section className="section bg-ink-900/[0.025]">
        <div className="container-x">
          <SectionHeading eyebrow="Canais oficiais" title="Onde encontrar o Professor Gabriel" />
          <div className="mt-10"><SocialSection /></div>
        </div>
      </section>
      <FinalCTA location="professor-cta" />
    </>
  );
}
