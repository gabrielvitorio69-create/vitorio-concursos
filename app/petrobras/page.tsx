import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DisclaimerBox } from "@/components/sections";
import { ESCOLARIDADES, enfasesBy } from "@/lib/data";
import type { Escolaridade } from "@/lib/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Concurso Petrobras: escolha sua escolaridade — nível técnico ou superior",
  description: "Escolha entre Petrobras nível médio/técnico e Petrobras nível superior para encontrar a sua ênfase e o material do Projeto Petrobras 60D.",
  path: "/petrobras/",
  keywords: ["concurso Petrobras", "Petrobras nível técnico", "Petrobras nível superior"],
});

export default function EscolaridadePage() {
  const cards: { key: Escolaridade; icon: string }[] = [
    { key: "medio-tecnico", icon: "wrench" },
    { key: "superior", icon: "cap" },
  ];
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="container-x relative py-12 sm:py-20">
        <Breadcrumbs items={[{ href: "/", label: "Início" }, { href: "/petrobras/", label: "Petrobras" }]} />
        <div className="mt-8 max-w-2xl">
          <span className="eyebrow">Etapa 1 de 3</span>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Qual é a sua escolaridade?</h1>
          <p className="lead mt-4">Escolha o nível do cargo que você deseja disputar na Petrobras. Em seguida, você encontrará as ênfases correspondentes.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map(({ key, icon }) => {
            const e = ESCOLARIDADES[key];
            const n = enfasesBy(key).length;
            return (
              <Link key={key} href={`/petrobras/${key}/`} className="group card relative flex flex-col overflow-hidden p-7 transition hover:-translate-y-1 hover:border-brand-300 sm:p-9">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/10 transition group-hover:bg-gold-400/20" aria-hidden="true" />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-950 text-gold-400"><Icon name={icon} className="h-7 w-7" /></span>
                <h2 className="mt-6 text-2xl font-extrabold uppercase sm:text-3xl">{e.titulo}</h2>
                <p className="mt-3 text-ink-700">{e.descricao}</p>
                <p className="mt-4 text-sm font-semibold text-brand-700">{n} ênfases disponíveis</p>
                <span className="btn-primary mt-7 self-start uppercase">{e.cta} <Icon name="arrow" className="h-5 w-5" /></span>
              </Link>
            );
          })}
        </div>
        <div className="mt-12"><DisclaimerBox /></div>
      </div>
    </section>
  );
}
