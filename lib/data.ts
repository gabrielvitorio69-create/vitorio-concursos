import { ENFASES } from "@/data/enfases";
import { EDITAIS } from "@/data/editais";
import type { Enfase, Escolaridade } from "./types";

export const ESCOLARIDADES: Record<Escolaridade, { label: string; titulo: string; descricao: string; cta: string }> = {
  "medio-tecnico": {
    label: "Nível Médio / Técnico",
    titulo: "Nível Médio / Técnico",
    descricao: "Encontre as especialidades técnicas e escolha o cargo correspondente ao seu objetivo.",
    cta: "Ver ênfases técnicas",
  },
  superior: {
    label: "Nível Superior",
    titulo: "Nível Superior",
    descricao: "Encontre as especialidades de nível superior e escolha sua área de atuação.",
    cta: "Ver ênfases de nível superior",
  },
};

/** Somente ênfases confirmadas em documento oficial são publicadas. */
export function publishedEnfases(): Enfase[] {
  return ENFASES.filter((e) => e.status !== "pendente");
}

export function enfasesBy(escolaridade: Escolaridade): Enfase[] {
  return publishedEnfases()
    .filter((e) => e.escolaridade === escolaridade)
    .sort((a, b) => (a.numero ?? 999) - (b.numero ?? 999) || a.nome.localeCompare(b.nome, "pt-BR"));
}

export function getEnfase(escolaridade: string, slug: string): Enfase | undefined {
  return publishedEnfases().find((e) => e.escolaridade === escolaridade && e.slug === slug);
}

export function getEdital(id: string) {
  const ed = EDITAIS.find((e) => e.id === id);
  if (!ed) throw new Error(`Edital não encontrado: ${id}`);
  return ed;
}

export function enfaseUrl(e: Pick<Enfase, "escolaridade" | "slug">): string {
  return `/petrobras/${e.escolaridade}/${e.slug}/`;
}
