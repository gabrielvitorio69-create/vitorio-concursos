import Link from "next/link";
import { KIT, DIFERENCIAIS } from "@/data/kit";
import { BRAND, SOCIAL, PRODUCT, PRICES, formatMoney, SCARCITY, TESTIMONIALS, POLICIES, DISCLAIMER, EXAM_BOARD, type EscolaridadeCheckout } from "@/lib/config";
import { Icon, InstagramIcon, YouTubeIcon } from "./Icon";
import { BuyButton } from "./BuyButton";

export function SectionHeading({ eyebrow, title, lead, dark = false, center = false }: { eyebrow?: string; title: React.ReactNode; lead?: React.ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</span>}
      <h2 className={`h-section mt-4 ${dark ? "!text-white" : ""}`}>{title}</h2>
      {lead && <p className={`lead mt-4 ${dark ? "!text-white/70" : ""}`}>{lead}</p>}
    </div>
  );
}

/** Mockup ilustrativo (representação visual, não fotografia do material final). */
export function KitMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-md" aria-label="Representação ilustrativa dos materiais do kit">
      <div className="absolute -inset-6 rounded-[2rem] bg-gold-400/10 blur-2xl" aria-hidden="true" />
      <div className="relative grid grid-cols-6 gap-3">
        {[
          { t: "Cronograma 60 dias", c: "from-brand-600 to-brand-900", s: "col-span-3 row-span-2 h-56", i: "calendar" },
          { t: "Apostila completa", c: "from-ink-700 to-ink-950", s: "col-span-3 h-[6.6rem]", i: "book" },
          { t: "O Néctar da Petrobras", c: "from-gold-400 to-gold-600", s: "col-span-3 h-[6.6rem]", i: "spark", dark: true },
          { t: "10 simulados", c: "from-brand-500 to-brand-800", s: "col-span-3 h-24", i: "check" },
          { t: "Guia de prova", c: "from-ink-800 to-brand-950", s: "col-span-3 h-24", i: "compass" },
        ].map((b) => (
          <div key={b.t} className={`${b.s} flex flex-col justify-between rounded-2xl bg-gradient-to-br ${b.c} p-4 shadow-card ring-1 ring-white/10`}>
            <Icon name={b.i} className={`h-6 w-6 ${b.dark ? "text-ink-950" : "text-gold-300"}`} />
            <div>
              <span className={`block text-[0.6rem] font-semibold uppercase tracking-[0.16em] ${b.dark ? "text-ink-950/60" : "text-white/50"}`}>Projeto Petrobras 60D</span>
              <span className={`mt-1 block font-display text-sm font-bold leading-tight ${b.dark ? "text-ink-950" : "text-white"}`}>{b.t}</span>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-center text-xs text-white/50">Representação ilustrativa. Materiais entregues em formato digital (PDF).</figcaption>
    </figure>
  );
}

/** Faixa informando a banca do próximo concurso. */
export function BoardBanner({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6 ${dark ? "border border-gold-400/30 bg-gold-400/10 text-white" : "border border-gold-500/30 bg-gold-300/15 text-ink-900"}`}>
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${dark ? "bg-gold-400 text-ink-950" : "bg-ink-950 text-gold-400"}`}><Icon name="target" className="h-6 w-6" /></span>
      <p className="text-sm leading-relaxed sm:text-base">
        <strong className={dark ? "text-gold-300" : "text-ink-950"}>Próximo concurso: banca {EXAM_BOARD.name}.</strong>{" "}
        A {EXAM_BOARD.short} é a banca contratada para o próximo concurso da Petrobras, e <strong>todo o material do Projeto Petrobras 60D segue o modelo da {EXAM_BOARD.short}</strong>.
      </p>
    </div>
  );
}

export function KitGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
      {KIT.map((k) => (
        <article key={k.id} className="card relative flex flex-col p-6">
          <div className="flex items-start justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Icon name={k.icon} className="h-6 w-6" />
            </span>
            <span className="font-display text-3xl font-extrabold text-ink-900/[0.08]">{k.numero}</span>
          </div>
          <h3 className="mt-5 text-xl font-bold">{k.titulo}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">{k.resumo}</p>
          {!compact && (
            <ul className="mt-4 space-y-2 text-sm">
              {k.itens.map((i) => (
                <li key={i} className="flex gap-2">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

export function Diferenciais() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {DIFERENCIAIS.map((d, i) => (
        <div key={d.titulo} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <span className="font-display text-sm font-bold text-gold-400">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-2 text-lg font-bold !text-white">{d.titulo}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/65">{d.texto}</p>
        </div>
      ))}
    </div>
  );
}

export function TeacherSection({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-400/30 to-brand-500/20 blur-xl" aria-hidden="true" />
        {BRAND.teacherPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={BRAND.teacherPhoto} alt="Professor Gabriel Vitorio, da Vitorio Concursos" width={800} height={1000} className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-card ring-1 ring-ink-900/5" loading="lazy" decoding="async" />
        ) : (
          <div className="relative grid aspect-[4/5] w-full place-items-center rounded-[1.75rem] border-2 border-dashed border-brand-300 bg-gradient-to-br from-brand-50 to-white text-center shadow-card">
            <div className="px-8">
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-100 text-brand-700"><Icon name="user" className="h-10 w-10" /></span>
              <p className="mt-4 font-display font-bold text-ink-900">Espaço reservado para a foto do Professor Gabriel</p>
              <p className="mt-1 text-xs text-ink-700">Adicione a fotografia real em <code>/public/images</code> e configure em <code>lib/config.ts</code>.</p>
            </div>
          </div>
        )}
      </div>
      <div>
        <span className="eyebrow"><Icon name="user" className="h-3.5 w-3.5" /> Quem orienta a sua preparação</span>
        <H className="h-section mt-4">Professor Gabriel <span className="text-brand-700">| Vitorio Concursos</span></H>
        <p className="lead mt-4">
          O Professor Gabriel é o responsável pela orientação pedagógica da Vitorio Concursos, marca de preparação para concursos públicos com foco especial em
          <strong> Petrobras e Transpetro</strong>. O Projeto Petrobras 60D nasceu para ajudar candidatos a estudar de forma mais organizada, direcionada e estratégica.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {BRAND.authority.map((a) => (
            <li key={a} className="flex gap-3 rounded-xl border border-ink-900/[0.07] bg-white p-4 text-sm font-medium shadow-card">
              <Icon name="shield" className="h-5 w-5 shrink-0 text-brand-600" />
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <SocialPill kind="instagram" />
          <SocialPill kind="youtube" />
        </div>
      </div>
    </div>
  );
}

export function SocialPill({ kind }: { kind: "instagram" | "youtube" }) {
  if (kind === "instagram")
    return (
      <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-semibold transition hover:border-brand-600 hover:text-brand-700">
        <InstagramIcon className="h-4 w-4" /> {SOCIAL.instagram.handle}
      </a>
    );
  return (
    <a href={SOCIAL.youtube.url ?? SOCIAL.youtube.searchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-semibold transition hover:border-brand-600 hover:text-brand-700">
      <YouTubeIcon className="h-4 w-4" /> {SOCIAL.youtube.displayName}
    </a>
  );
}

export function SocialSection() {
  const yt = SOCIAL.youtube.url ?? SOCIAL.youtube.searchUrl;
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" className="group card relative overflow-hidden p-7 transition hover:-translate-y-0.5">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] opacity-10 transition group-hover:opacity-20" aria-hidden="true" />
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white"><InstagramIcon className="h-6 w-6" /></span>
        <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink-700/70">Instagram</p>
        <h3 className="mt-1 text-2xl font-bold">{SOCIAL.instagram.handle}</h3>
        <p className="mt-1 text-sm text-ink-700">{SOCIAL.instagram.displayName}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-700">Dicas de estudo, novidades dos concursos da Petrobras e da Transpetro e bastidores da preparação.</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">Seguir no Instagram <Icon name="external" className="h-4 w-4" /></span>
      </a>
      <a href={yt} target="_blank" rel="noopener noreferrer" className="group card relative overflow-hidden p-7 transition hover:-translate-y-0.5">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#ff0000] opacity-[0.07] transition group-hover:opacity-[0.14]" aria-hidden="true" />
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#ff0000] text-white"><YouTubeIcon className="h-6 w-6" /></span>
        <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-ink-700/70">YouTube</p>
        <h3 className="mt-1 text-2xl font-bold">{SOCIAL.youtube.displayName}</h3>
        <p className="mt-4 text-sm leading-relaxed text-ink-700">Aulas, resoluções de questões e orientações de estudo com o Professor Gabriel.</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">{SOCIAL.youtube.url ? "Acessar o canal" : "Encontrar o canal no YouTube"} <Icon name="external" className="h-4 w-4" /></span>
      </a>
    </div>
  );
}

export function HowItWorks() {
  const steps = [
    { t: "Escolha sua escolaridade", d: "Nível médio/técnico ou nível superior.", i: "cap" },
    { t: "Encontre sua ênfase", d: "Busque pelo nome do cargo ou filtre por área.", i: "search" },
    { t: "Consulte o conteúdo programático", d: "Veja os tópicos do edital de referência da sua ênfase.", i: "doc" },
    { t: "Adquira o Projeto Petrobras 60D", d: "Pagamento seguro pelo checkout da InfinitePay.", i: "lock" },
    { t: "Receba seu material digital", d: "Os arquivos em PDF são enviados após a confirmação do pagamento.", i: "layers" },
  ];
  return (
    <ol className="grid gap-4 md:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.t} className="relative rounded-2xl border border-ink-900/[0.07] bg-white p-5 shadow-card">
          <div className="flex items-center gap-3 md:flex-col md:items-start">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-950 font-display text-sm font-bold text-gold-400">{i + 1}</span>
            <Icon name={s.i} className="hidden h-5 w-5 text-brand-600 md:block" />
          </div>
          <h3 className="mt-3 text-base font-bold">{s.t}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-700">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function OfferCard({ enfaseNome, location = "oferta", escolaridade }: { enfaseNome?: string; location?: string; escolaridade: EscolaridadeCheckout }) {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-950 p-1 shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-gold-400/40 via-transparent to-brand-500/40" aria-hidden="true" />
      <div className="relative rounded-[1.6rem] bg-gradient-to-b from-brand-950 to-ink-950 p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow-dark">Oferta</span>
          {SCARCITY.enabled && <span className="rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-300">{SCARCITY.text}</span>}
        </div>
        <h2 className="mt-5 font-display text-3xl font-extrabold uppercase !text-white sm:text-4xl">{PRODUCT.name}</h2>
        {enfaseNome && <p className="mt-2 text-white/70">Ênfase: <strong className="text-white">{enfaseNome}</strong></p>}
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-300">Todo o material no modelo da {EXAM_BOARD.short}</p>
        <ul className="mt-6 grid gap-2.5 text-white/85 sm:grid-cols-2">
          {KIT.map((k) => (
            <li key={k.id} className="flex gap-2.5 text-sm sm:text-base">
              <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              {k.titulo}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-white/60">Investimento</p>
            <p className="font-display font-extrabold text-white">
              <span className="text-2xl sm:text-3xl">{PRICES[escolaridade].installments}x de </span>
              <span className="text-5xl sm:text-6xl">{formatMoney(PRICES[escolaridade].installmentCents)}</span>
            </p>
            <p className="mt-1 text-xs text-white/50">{PRODUCT.format}. Formas de pagamento disponíveis no checkout da InfinitePay.</p>
          </div>
        </div>
        <div className="mt-6">
          <BuyButton location={location} escolaridade={escolaridade} full />
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-white/50">
          <Icon name="lock" className="h-3.5 w-3.5" /> Você será direcionado(a) ao checkout seguro da InfinitePay.
        </p>
        {POLICIES.guarantee && <p className="mt-2 text-center text-xs text-white/60">{POLICIES.guarantee}</p>}
      </div>
    </div>
  );
}

export function Testimonials({ columns = 3 }: { columns?: 1 | 3 }) {
  if (TESTIMONIALS.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-ink-900/10 p-8 text-center">
        <p className="font-display font-bold">Depoimentos de alunos</p>
        <p className="mx-auto mt-1 max-w-lg text-sm text-ink-700">Espaço reservado para depoimentos reais e autorizados.</p>
      </div>
    );
  }
  return (
    <div className={`grid gap-4 ${columns === 3 ? "md:grid-cols-3" : ""}`}>
      {TESTIMONIALS.map((t) => (
        <figure key={t.title} className="flex flex-col rounded-2xl border border-ink-900/[0.07] bg-white p-6">
          <span className="font-display text-4xl leading-none text-gold-500" aria-hidden="true">“</span>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{t.title}</p>
          <blockquote className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-800">{t.text}</blockquote>
          <figcaption className="mt-5 border-t border-ink-900/[0.06] pt-3 text-xs text-ink-700/70">
            {t.name && <span className="block text-sm font-semibold text-ink-900">{t.name}</span>}
            {t.context && <span className="block">{t.context}</span>}
            {t.illustrative && <span className="italic">— Exemplo ilustrativo de depoimento.</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FAQ({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-ink-900/[0.07] rounded-2xl border border-ink-900/[0.07] bg-white shadow-card">
      {items.map((it) => (
        <details key={it.q} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink-950 sm:text-lg">
            {it.q}
            <Icon name="chevron" className="h-5 w-5 shrink-0 text-brand-600 transition group-open:rotate-180" />
          </summary>
          <div className="mt-3 text-sm leading-relaxed text-ink-700 sm:text-base">{it.a}</div>
        </details>
      ))}
    </div>
  );
}

export function deliveryText(): string {
  return (
    POLICIES.deliveryTime ??
    "A compra é feita pelo checkout da InfinitePay. Após a confirmação do pagamento, a Vitorio Concursos envia os arquivos digitais conforme o seu processo de atendimento."
  );
}

export function supportText(): string {
  return POLICIES.supportContact ?? `Em caso de dúvida após a compra, fale com a Vitorio Concursos pelo Instagram ${SOCIAL.instagram.handle}.`;
}

export function buildFaq(enfaseNome?: string): { q: string; a: string }[] {
  const nome = enfaseNome ? `a ênfase ${enfaseNome}` : "a sua ênfase";
  return [
    { q: "O material é específico para minha ênfase?", a: `Sim. O cronograma, as apostilas e os simulados do Projeto Petrobras 60D são organizados para ${nome}, com base no conteúdo programático do edital de referência indicado nesta página e no modelo da ${EXAM_BOARD.short}, banca do próximo concurso.` },
    { q: "Qual é a banca do próximo concurso?", a: `A banca contratada para o próximo concurso da Petrobras é a ${EXAM_BOARD.name}. Todo o material do Projeto Petrobras 60D (apostilas, simulados e guia de prova) segue o modelo da ${EXAM_BOARD.short}. O conteúdo programático exibido no site é o do último edital da ênfase, até a publicação do novo edital.` },
    { q: "O material é digital?", a: "Sim. Todo o material é digital, entregue principalmente em PDF. Não há envio de material impresso." },
    { q: "Como receberei os arquivos?", a: `${deliveryText()} ${supportText()}` },
    { q: "O que está incluído?", a: "Cinco materiais: (1) Cronograma estratégico de 60 dias; (2) Apostila completa; (3) Apostila resumida — O Néctar da Petrobras; (4) 10 simulados com gabaritos comentados; (5) Guia de dicas de prova com o Professor Gabriel." },
    { q: "O cronograma tem duração de 60 dias?", a: "Sim. O cronograma foi planejado para 60 dias de estudo, com organização diária, revisões, exercícios, simulados e revisão final. Você pode adaptá-lo à sua rotina." },
    { q: "Os simulados possuem gabaritos comentados?", a: `Sim. São 10 simulados com questões originais no modelo da ${EXAM_BOARD.short}, cada um com gabarito e comentários explicativos.` },
    { q: "Posso estudar pelo celular?", a: "Sim. Os arquivos em PDF podem ser abertos no celular, no tablet ou no computador." },
    { q: "O material é oficial da Petrobras?", a: "Não. O Projeto Petrobras 60D é um material preparatório independente, produzido pela Vitorio Concursos. Não há vínculo, parceria, patrocínio ou aprovação da Petrobras ou das bancas organizadoras." },
    { q: "O material garante a aprovação?", a: "Não. Nenhum material garante aprovação. O Projeto Petrobras 60D oferece organização, estratégia e conteúdo direcionado para que você aproveite melhor o seu tempo de estudo." },
    ...(POLICIES.refundPolicy ? [{ q: "Qual é a política de reembolso?", a: POLICIES.refundPolicy }] : []),
  ];
}

export function DisclaimerBox() {
  return (
    <div className="flex gap-3 rounded-2xl border border-gold-500/30 bg-gold-300/10 p-5 text-sm leading-relaxed text-ink-800">
      <Icon name="shield" className="h-5 w-5 shrink-0 text-gold-600" />
      <p>{DISCLAIMER}</p>
    </div>
  );
}

export function FinalCTA({ location = "cta-final", buyLabel, escolaridade }: { location?: string; buyLabel?: string; escolaridade?: EscolaridadeCheckout }) {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -bottom-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold-400/20 blur-3xl" aria-hidden="true" />
      <div className="container-x relative text-center">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold uppercase !text-white sm:text-5xl">Sua preparação merece um planejamento.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/75">
          Encontre sua ênfase, organize seus estudos e comece sua preparação com o Projeto Petrobras 60D.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {buyLabel && escolaridade ? (
            <BuyButton location={location} escolaridade={escolaridade}>{buyLabel}</BuyButton>
          ) : (
            <Link href="/petrobras/" className="btn-gold px-7 py-4 text-base sm:text-lg">
              Quero encontrar minha ênfase <Icon name="arrow" className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
