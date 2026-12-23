import type { Disciplina } from "@/lib/types";
import { Icon } from "./Icon";

const TIPO_LABEL: Record<Disciplina["tipo"], string> = {
  basico: "Conhecimentos básicos (comum a todas as ênfases do edital)",
  especifico: "Conhecimentos específicos (exclusivo da ênfase)",
  complementar: "Conteúdo complementar",
};

export function Syllabus({ groups }: { groups: { titulo: string; descricao?: string; disciplinas: Disciplina[] }[] }) {
  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <div key={g.titulo}>
          <h3 className="flex items-center gap-2 text-xl font-bold"><Icon name="layers" className="h-5 w-5 text-brand-600" />{g.titulo}</h3>
          {g.descricao && <p className="mt-1 text-sm text-ink-700">{g.descricao}</p>}
          <div className="mt-4 space-y-3">
            {g.disciplinas.map((d, idx) => (
              <details key={d.nome + idx} className="group rounded-2xl border border-ink-900/[0.08] bg-white shadow-card open:border-brand-200" open={idx === 0 && g.disciplinas.length <= 3}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 sm:p-5">
                  <span>
                    <span className="block font-display text-base font-bold text-ink-950 sm:text-lg">{d.nome}</span>
                    <span className="mt-0.5 block text-xs text-ink-700/70">{TIPO_LABEL[d.tipo]} · {d.topicos.length} {d.topicos.length === 1 ? "tópico" : "tópicos"}</span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-180">
                    <Icon name="chevron" className="h-5 w-5" />
                  </span>
                </summary>
                <ul className="space-y-2.5 border-t border-ink-900/[0.06] px-4 pb-5 pt-4 text-sm leading-relaxed text-ink-800 sm:px-5">
                  {d.topicos.map((t, i) => (
                    <Topic key={i} text={t} />
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Exibe um tópico do edital. Tópicos longos ("Título: a; b; c") viram título + subtópicos. */
function Topic({ text }: { text: string }) {
  const m = text.match(/^(\d{1,2}(?:\.\d{1,2})?)\s+(.*)$/);
  const num = m?.[1];
  const body = m ? m[2] : text;
  let head = body;
  let subs: string[] = [];
  if (body.length > 160) {
    const idx = body.indexOf(": ");
    if (idx > 0 && idx < 140) {
      head = body.slice(0, idx);
      subs = body.slice(idx + 2).split(/;\s+|\.\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/).map((x) => x.trim().replace(/[.;]$/, "")).filter(Boolean);
    }
  }
  const isSub = num?.includes(".");
  return (
    <li className={`flex gap-3 ${isSub ? "pl-6" : ""}`}>
      <span className={`mt-0.5 min-w-[1.75rem] shrink-0 font-mono text-xs font-semibold ${isSub ? "text-brand-500" : "text-brand-700"}`}>{num ?? "•"}</span>
      <span>
        <span className={subs.length ? "font-semibold text-ink-950" : ""}>{head}</span>
        {subs.length > 0 && (
          <ul className="mt-1.5 grid gap-1 text-ink-700 sm:grid-cols-2 sm:gap-x-6">
            {subs.map((x, j) => (
              <li key={j} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />{x}</li>
            ))}
          </ul>
        )}
      </span>
    </li>
  );
}
