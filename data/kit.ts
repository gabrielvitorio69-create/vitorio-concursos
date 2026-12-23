/** Os cinco materiais do Projeto Petrobras 60D. Edite os textos aqui. */
export const KIT = [
  {
    id: "cronograma",
    numero: "01",
    titulo: "Cronograma estratégico de 60 dias",
    resumo: "O seu plano de estudos dia a dia, montado para a sua ênfase.",
    itens: [
      "Organização diária dos estudos",
      "Divisão das disciplinas",
      "Priorização de assuntos",
      "Revisões programadas",
      "Resolução de exercícios",
      "Simulados",
      "Revisão final",
      "Acompanhamento de desempenho",
    ],
    icon: "calendar",
  },
  {
    id: "apostila",
    numero: "02",
    titulo: "Apostila completa",
    resumo: "Material aprofundado conforme o conteúdo programático da sua ênfase.",
    itens: [
      "Explicações didáticas",
      "Exemplos resolvidos",
      "Fórmulas, quando aplicáveis",
      "Conceitos organizados por tópico do edital",
      "Exercícios para fixação no modelo da Cesgranrio",
    ],
    icon: "book",
  },
  {
    id: "nectar",
    numero: "03",
    titulo: "Apostila resumida — O Néctar da Petrobras",
    resumo: "Revisão estratégica com foco no que mais aparece nas provas anteriores.",
    itens: [
      "Análise de provas anteriores",
      "Recorrência de temas",
      "Relevância dos conteúdos",
      "Ideal para revisões rápidas e para a reta final",
    ],
    icon: "spark",
  },
  {
    id: "simulados",
    numero: "04",
    titulo: "10 simulados com gabaritos comentados",
    resumo: "Simulados específicos para a sua ênfase, no modelo da Cesgranrio, banca contratada para o próximo concurso.",
    itens: [
      "Questões originais",
      "Questões no modelo da Cesgranrio",
      "Gabarito de cada simulado",
      "Comentários explicativos",
    ],
    icon: "check",
  },
  {
    id: "guia",
    numero: "05",
    titulo: "Guia de dicas de prova com Professor Gabriel",
    resumo: "Orientações práticas para chegar preparado(a) ao dia da prova.",
    itens: [
      "Estratégia de resolução",
      "Administração do tempo",
      "Revisão",
      "Questões difíceis",
      "Erros comuns",
      "Preparação para o dia da prova",
    ],
    icon: "compass",
  },
] as const;

export const DIFERENCIAIS = [
  { titulo: "Preparação direcionada à ênfase", texto: "Cronograma, apostilas e simulados pensados para a sua especialidade." },
  { titulo: "Conteúdo organizado conforme o edital", texto: "Os tópicos seguem o conteúdo programático do edital de referência." },
  { titulo: "Análise de provas anteriores", texto: "Prioridades definidas a partir do que a banca já cobrou." },
  { titulo: "Planejamento de 60 dias", texto: "Um caminho claro do primeiro dia de estudo até a revisão final." },
  { titulo: "Modelo Cesgranrio", texto: "Todo o material segue o modelo da Cesgranrio, banca contratada para o próximo concurso, com 10 simulados comentados." },
  { titulo: "Material digital", texto: "Arquivos em PDF para estudar no computador, tablet ou celular." },
] as const;
