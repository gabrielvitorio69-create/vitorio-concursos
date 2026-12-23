/**
 * CONFIGURAÇÃO CENTRAL DO SITE — Vitorio Concursos
 * ------------------------------------------------
 * Altere aqui preço, link de pagamento, redes sociais e textos comerciais.
 * Todos os botões de compra do site leem PAYMENT_URLS deste arquivo.
 */

/**
 * Links de pagamento (InfinitePay), um por escolaridade.
 * Cada botão de compra usa o link da escolaridade da página em que está.
 */
export const PAYMENT_URLS = {
  "medio-tecnico": "https://checkout.infinitepay.io/gabriel-vitorio-07/yxPjLqLvnp",
  superior: "https://checkout.infinitepay.io/gabriel-vitorio-07/nXNv93EQOQ",
} as const;

export type EscolaridadeCheckout = keyof typeof PAYMENT_URLS;

export function paymentUrlFor(escolaridade: EscolaridadeCheckout): string {
  return PAYMENT_URLS[escolaridade];
}

/**
 * Banca do PRÓXIMO concurso (contratada pela Petrobras), informada pela Vitorio Concursos.
 * Todo o material (apostilas, simulados e guia) segue o modelo desta banca.
 */
export const EXAM_BOARD = {
  short: "Cesgranrio",
  name: "Fundação Cesgranrio",
};

export const PRODUCT = {
  name: "Projeto Petrobras 60D",
  format: "Material digital (principalmente PDF)",
} as const;

/**
 * Preços por escolaridade (valores em centavos).
 * O site mostra SOMENTE a parcela (ex.: "12x de R$ 35,92"); o valor cheio não é exibido.
 * fullCents fica aqui apenas como referência interna.
 */
export const PRICES = {
  "medio-tecnico": { fullCents: 35000, installments: 12, installmentCents: 3592 },
  superior: { fullCents: 50000, installments: 12, installmentCents: 5131 },
} as const;

export function formatMoney(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Ex.: "12x de R$ 35,92" */
export function installmentText(escolaridade: keyof typeof PRICES): string {
  const p = PRICES[escolaridade];
  return `${p.installments}x de ${formatMoney(p.installmentCents)}`;
}

export const BRAND = {
  name: "Vitorio Concursos",
  teacher: "Professor Gabriel",
  teacherFullName: "Gabriel Vitorio",
  tagline: "Preparação estratégica para Petrobras e Transpetro",
  /** Autoridade — somente informações fornecidas oficialmente pela marca. */
  authority: [
    "Mais de 100 alunos já ajudados em suas preparações",
    "Experiência com preparação para concursos da Petrobras e da Transpetro",
    "Alunos aprovados em concursos anteriores",
    "Materiais desenvolvidos a partir da análise de editais e provas anteriores",
  ],
  /** Coloque a foto real em /public/images/professor-gabriel.jpg e altere para o caminho. null = espaço reservado. */
  teacherPhoto: "/images/professor-gabriel.webp" as string | null,
};

export const SOCIAL = {
  instagram: {
    handle: "@vitorio.concursos",
    displayName: "Gabriel Vitorio | Vitorio Concursos",
    url: "https://www.instagram.com/vitorio.concursos/",
  },
  youtube: {
    displayName: "Gabriel Vitorio - Vitorio Concursos",
    /**
     * URL do canal. Mantenha null até confirmar o endereço exato do canal
     * (referência informada: @gabrielvitorioconcursos). Enquanto for null, o site
     * mostra um link de busca do YouTube pelo nome oficial do canal.
     */
    url: null as string | null,
    searchUrl:
      "https://www.youtube.com/results?search_query=%22Gabriel+Vitorio%22+Vitorio+Concursos",
  },
};

/**
 * Políticas comerciais — CONFIGURE ANTES DE PUBLICAR.
 * Enquanto estiverem null, o site exibe um texto neutro (sem inventar prazos/garantias).
 */
export const POLICIES = {
  /** Ex.: "Os arquivos são enviados por e-mail em até 2 dias úteis após a confirmação do pagamento." */
  deliveryTime: null as string | null,
  /** Ex.: "Garantia de 7 dias conforme o Código de Defesa do Consumidor (art. 49)." */
  guarantee: null as string | null,
  /** Ex.: "Para solicitar reembolso, envie mensagem para ..." */
  refundPolicy: null as string | null,
  /** Canal de atendimento pós-compra (e-mail ou página). null = orienta contato pelo Instagram. */
  supportContact: null as string | null,
};

/**
 * Escassez — só ative se a limitação for REAL e controlada por você.
 * Não há contador automático nem vagas fictícias.
 */
export const SCARCITY = {
  enabled: false,
  text: "Primeira edição limitada aos primeiros 100 candidatos.",
};

/**
 * Depoimentos. Use apenas textos reais e AUTORIZADOS por escrito.
 * Enquanto "illustrative" for true, o site mostra no card que é um exemplo ilustrativo.
 * Ao receber depoimentos reais, substitua o texto, coloque o nome/contexto autorizados e mude illustrative para false.
 */
export const TESTIMONIALS: { title: string; text: string; name?: string; context?: string; illustrative: boolean }[] = [
  {
    title: "Preparação Petrobras",
    text: "Gostei muito da organização dos materiais! A apostila é bem explicada, os simulados ajudam bastante e o cronograma facilita muito na hora de organizar os estudos. O método do Professor Gabriel tornou minha preparação muito mais direcionada.",
    illustrative: true,
  },
  {
    title: "Preparação Transpetro",
    text: "Estava com dificuldade para saber por onde começar a estudar para a Transpetro. Com os materiais da Vitorio Concursos, consegui ter mais clareza sobre os assuntos e estudar com muito mais organização. Os comentários dos simulados fazem toda a diferença!",
    illustrative: true,
  },
  {
    title: "Método de estudo",
    text: "Uma das coisas que mais gostei foi a estratégia de preparação. Não é simplesmente receber uma apostila: existe um planejamento, revisão e simulados para acompanhar a evolução. Gostei muito da didática e da forma como o conteúdo é apresentado.",
    illustrative: true,
  },
];

export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://vitorio-concursos.gabrielvitorio69.workers.dev").replace(/\/$/, ""),
  locale: "pt_BR",
  defaultTitle: "Projeto Petrobras 60D | Vitorio Concursos",
  defaultDescription:
    "Preparação para o concurso Petrobras no modelo da Cesgranrio: cronograma de 60 dias, apostila completa, apostila resumida, 10 simulados comentados e guia de prova para a sua ênfase de nível técnico ou superior.",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
};

export const DISCLAIMER =
  "A Vitorio Concursos é uma iniciativa independente de preparação para concursos. Não possui vínculo, parceria, patrocínio ou aprovação da Petrobras, da Transpetro ou das bancas organizadoras. Os nomes das empresas e das ênfases são citados apenas para identificar os processos seletivos públicos aos quais o material se refere.";
