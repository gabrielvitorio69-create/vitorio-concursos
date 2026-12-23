import type { Edital } from "@/lib/types";

/**
 * EDITAIS DE REFERÊNCIA (documentos oficiais).
 * conhecimentosBasicos = disciplinas comuns a todas as ênfases daquele edital.
 */
export const EDITAIS: Edital[] = [
  {
    id: "petrobras-psp-rh-2023-2",
    nome: "Edital nº 1 – PETROBRAS/PSP RH 2023.2",
    ano: 2023,
    banca: "Cebraspe",
    escolaridade: "medio-tecnico",
    cargo: "Profissional Petrobras de Nível Técnico Júnior",
    dataPublicacao: "dezembro de 2023 (versão atualizada com as retificações publicadas no DOU; inscrições e provas em 2024)",
    estruturaProva:
      "provas objetivas no modelo certo/errado: P1 – Conhecimentos básicos (40 itens) e P2 – Conhecimentos específicos (60 itens, em 3 blocos), com duração de 4 horas.",
    conhecimentosBasicos: [
  {
    "nome": "Língua Portuguesa",
    "tipo": "basico",
    "topicos": [
      "1 Compreensão e interpretação de textos de gêneros variados",
      "2 Reconhecimento de tipos textuais: narração, descrição, dissertação",
      "3 Domínio da ortografia oficial",
      "4 Emprego das classes de palavras: substantivos, adjetivos, verbos, conjunções, preposições, pronomes, advérbios",
      "5 Reconhecimento e emprego das estruturas morfossintáticas do texto",
      "5.1 Relações de regência entre termos",
      "5.2 Relações de concordância entre termos",
      "5.3 Sinais de pontuação",
      "6 Reescritura de frases e parágrafos do texto"
    ]
  },
  {
    "nome": "Matemática",
    "tipo": "basico",
    "topicos": [
      "1 Teoria dos conjuntos. Conjuntos numéricos. Relações entre conjuntos",
      "2 Funções exponenciais, logarítmicas e trigonométricas. Equações de 1º grau. Equações polinomiais reduzidas ao 2º grau. Equações exponenciais, logarítmicas e trigonométricas",
      "3 Análise combinatória: permutação, arranjo, combinação. Eventos independentes",
      "4 Progressão aritmética. Progressão geométrica",
      "5 Matrizes. Determinantes. Sistemas lineares",
      "6 Trigonometria. Geometria plana. Geometria espacial",
      "7 Geometria analítica: equação da reta, parábola e círculo",
      "8 Matemática financeira: capital, juros simples, juros compostos, montante"
    ]
  }
],
    fontes: [
      {
        titulo: "Edital nº 1 – PETROBRAS/PSP RH 2023.2 (atualizado, Cebraspe)",
        url: "https://cdn.cebraspe.org.br/concursos/petrobras_23_ntj/arquivos/ED_1_PETROBRAS_PSP_23_2_ABERTURA_ATUALIZADO_RET_3_DOU.PDF",
      },
      {
        titulo: "Mesmo edital no site da Petrobras",
        url: "https://petrobras.com.br/documents/d/f3a44542-113e-11ee-be56-0242ac120002/ed_1_petrobras_psp_23_2_abertura_atualizado_ret_3_dou",
      },
    ],
    observacoes: "Conteúdo programático extraído do Anexo IV (Objetos de Avaliação); requisitos e atribuições do Anexo III.",
  },
  {
    id: "petrobras-psp-rh-2021",
    nome: "Edital nº 1 – PETROBRAS/PSP RH 2021",
    ano: 2021,
    banca: "Cebraspe",
    escolaridade: "superior",
    cargo: "Profissional Petrobras de Nível Superior Júnior",
    dataPublicacao: "15 de dezembro de 2021",
    estruturaProva:
      "provas objetivas no modelo certo/errado: P1 – Conhecimentos básicos (50 itens) e P2 – Conhecimentos específicos (70 itens, em 3 blocos), com duração de 4 horas.",
    conhecimentosBasicos: [
  {
    "nome": "Língua Portuguesa",
    "tipo": "basico",
    "topicos": [
      "1 Compreensão e interpretação de textos de gêneros variados",
      "2 Reconhecimento de tipos e gêneros textuais",
      "3 Domínio da ortografia oficial",
      "4 Domínio dos mecanismos de coesão textual",
      "4.1 Emprego de elementos de referenciação, substituição e repetição, de conectores e de outros elementos de sequenciação textual",
      "4.2 Emprego de tempos e modos verbais",
      "5 Domínio da estrutura morfossintática do período",
      "5.1 Emprego das classes de palavras",
      "5.2 Relações de coordenação entre orações e entre termos da oração",
      "5.3 Relações de subordinação entre orações e entre termos da oração",
      "5.4 Emprego dos sinais de pontuação",
      "5.5 Concordância verbal e nominal",
      "5.6 Regência verbal e nominal",
      "5.7 Emprego do sinal indicativo de crase",
      "5.8 Colocação dos pronomes átonos",
      "6 Reescrita de frases e parágrafos do texto",
      "6.1 Significação das palavras",
      "6.2 Substituição de palavras ou de trechos de texto",
      "6.3 Reorganização da estrutura de orações e de períodos do texto",
      "6.4 Reescrita de textos de diferentes gêneros e níveis de formalidade"
    ]
  },
  {
    "nome": "Língua Inglesa",
    "tipo": "basico",
    "topicos": [
      "1 Compreensão de textos escritos em língua inglesa",
      "2 Itens gramaticais relevantes para o entendimento dos sentidos dos textos"
    ]
  }
],
    fontes: [
      {
        titulo: "Edital nº 1 – PETROBRAS/PSP RH 2021, de 15/12/2021 (site da Petrobras)",
        url: "https://petrobras.com.br/documents/d/f3a44542-113e-11ee-be56-0242ac120002/editalpetroleobrasileiro",
      },
      {
        titulo: "Edital nº 3 – PETROBRAS/PSP RH 2021 (retificações, Cebraspe)",
        url: "https://cdn.cebraspe.org.br/concursos/PETROBRAS_21_NS/arquivos/ED_3_PETROBRAS_PSP1_2021_RETIFICAES.PDF",
      },
    ],
    observacoes:
      "Conteúdo programático extraído do Anexo III (Objetos de Avaliação); requisitos e atribuições do Anexo II, com a retificação do Edital nº 3 (requisitos da Ênfase 2).",
  },
];

/** Notas de pesquisa e divergências — exibidas na página /fontes. */
export const RESEARCH_NOTES: string[] = [
  "As 16 ênfases de nível técnico são as do Edital nº 1 – PETROBRAS/PSP RH 2023.2 (Cebraspe) e as 24 ênfases de nível superior são as do Edital nº 1 – PETROBRAS/PSP RH 2021 (Cebraspe). São editais diferentes, de anos diferentes.",
  "O processo de nível técnico PETROBRAS/PSP RH 2023.1 (Cebraspe) teve 12 ênfases, todas presentes também no PSP RH 2023.2, que acrescentou Manutenção – Caldeiraria, Projetos, Construção e Montagem – Edificações, Projetos, Construção e Montagem – Instrumentação e Químico de Petróleo. Usamos o PSP RH 2023.2 como referência por ser o mais recente e o mais completo.",
  "Banca do próximo concurso: Fundação Cesgranrio, contratada pela Petrobras (informação da Vitorio Concursos). Todo o material do Projeto Petrobras 60D segue o modelo da Cesgranrio. Os conteúdos programáticos exibidos são os dos últimos editais (Cebraspe) e serão atualizados quando o novo edital for publicado, pois ele pode alterar ênfases, requisitos e conteúdos.",
  "No Anexo III do edital de 2021, alguns títulos aparecem abreviados ou com erro de digitação (ex.: “Terminas e Dutos”). No site usamos os nomes oficiais do Anexo II (quadro de ênfases).",
  "No edital PSP RH 2023.2, a Ênfase 14 aparece como “Química de Petróleo” no Anexo III (requisitos) e como “Químico de Petróleo” no Anexo IV (conteúdos). Usamos o nome do Anexo III.",
  "Na Língua Portuguesa do edital de 2021, o texto oficial traz “Reconhecimento de 33 tipos e gêneros textuais”; o “33” parece um resto de numeração de página e foi omitido.",
];
