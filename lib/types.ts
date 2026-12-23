export type Escolaridade = "medio-tecnico" | "superior";

/**
 * validado  = lista de ênfases e conteúdo conferidos com o edital oficial citado.
 * parcial   = ênfase confirmada em documento oficial; conteúdo resumido/condensado ou com divergência registrada.
 * pendente  = não confirmada em documento oficial — NÃO é publicada no site.
 */
export type StatusValidacao = "validado" | "parcial" | "pendente";

export type TipoDisciplina = "basico" | "especifico" | "complementar";

export interface Disciplina {
  nome: string;
  tipo: TipoDisciplina;
  /** Tópicos do edital. Use "Título: sub1; sub2" livremente — o texto é exibido como está. */
  topicos: string[];
}

export interface Fonte {
  titulo: string;
  url: string;
}

export interface Edital {
  id: string;
  /** Ex.: "Edital nº 1 – PETROBRAS/PSP-RH 2023.2" */
  nome: string;
  ano: number;
  banca: string;
  escolaridade: Escolaridade;
  cargo: string;
  /** Data de publicação, quando confirmada. */
  dataPublicacao?: string;
  /** Estrutura da prova conforme o edital. */
  estruturaProva?: string;
  /** Disciplinas comuns a todas as ênfases deste edital (conhecimentos básicos). */
  conhecimentosBasicos: Disciplina[];
  fontes: Fonte[];
  observacoes?: string;
}

export interface Enfase {
  slug: string;
  /** Nome oficial da ênfase, como no edital. */
  nome: string;
  /** Nome curto para cards e menus. */
  nomeCurto?: string;
  escolaridade: Escolaridade;
  /** Número da ênfase no edital de referência (null se não houver). */
  numero: number | null;
  editalId: string;
  /** Área para filtros (ex.: "Manutenção", "Engenharia"). */
  area: string;
  descricao: string;
  /** Requisito de formação conforme o edital, quando confirmado. */
  requisito?: string;
  /** Conhecimentos específicos (exclusivos da ênfase). */
  conhecimentosEspecificos: Disciplina[];
  status: StatusValidacao;
  /** Divergências ou limitações da pesquisa — exibidas na página. */
  observacoes?: string;
}
