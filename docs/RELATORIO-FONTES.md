# Relatório de fontes oficiais e cadastro das ênfases

Gerado em 23/12/2026 a partir de `data/editais.ts` e `data/enfases.ts`.

## Resumo

- Ênfases cadastradas: **40** (16 de nível médio/técnico e 24 de nível superior)
- Status: validado: 40 · parcial: 0 · pendente: 0
- Método: download dos PDFs oficiais (sites da Petrobras e do Cebraspe), extração do texto com `pdftotext` e leitura automatizada dos anexos (scripts em `scripts/editais/`), seguida de conferência das 40 ênfases (nome oficial, número, requisito e blocos) e revisão por amostragem dos tópicos contra o PDF. Recomenda-se uma revisão humana final de cada página antes da publicação.

## Notas da pesquisa e divergências

- As 16 ênfases de nível técnico são as do Edital nº 1 – PETROBRAS/PSP RH 2023.2 (Cebraspe) e as 24 ênfases de nível superior são as do Edital nº 1 – PETROBRAS/PSP RH 2021 (Cebraspe). São editais diferentes, de anos diferentes.
- O processo de nível técnico PETROBRAS/PSP RH 2023.1 (Cebraspe) teve 12 ênfases, todas presentes também no PSP RH 2023.2, que acrescentou Manutenção – Caldeiraria, Projetos, Construção e Montagem – Edificações, Projetos, Construção e Montagem – Instrumentação e Químico de Petróleo. Usamos o PSP RH 2023.2 como referência por ser o mais recente e o mais completo.
- Banca do próximo concurso: Fundação Cesgranrio, contratada pela Petrobras (informação da Vitorio Concursos). Todo o material do Projeto Petrobras 60D segue o modelo da Cesgranrio. Os conteúdos programáticos exibidos são os dos últimos editais (Cebraspe) e serão atualizados quando o novo edital for publicado, pois ele pode alterar ênfases, requisitos e conteúdos.
- No Anexo III do edital de 2021, alguns títulos aparecem abreviados ou com erro de digitação (ex.: “Terminas e Dutos”). No site usamos os nomes oficiais do Anexo II (quadro de ênfases).
- No edital PSP RH 2023.2, a Ênfase 14 aparece como “Química de Petróleo” no Anexo III (requisitos) e como “Químico de Petróleo” no Anexo IV (conteúdos). Usamos o nome do Anexo III.
- Na Língua Portuguesa do edital de 2021, o texto oficial traz “Reconhecimento de 33 tipos e gêneros textuais”; o “33” parece um resto de numeração de página e foi omitido.

## Edital nº 1 – PETROBRAS/PSP RH 2023.2

- Escolaridade: Nível médio/técnico
- Cargo: Profissional Petrobras de Nível Técnico Júnior
- Banca: Cebraspe
- Ano: 2023
- Publicação: dezembro de 2023 (versão atualizada com as retificações publicadas no DOU; inscrições e provas em 2024)
- Prova: provas objetivas no modelo certo/errado: P1 – Conhecimentos básicos (40 itens) e P2 – Conhecimentos específicos (60 itens, em 3 blocos), com duração de 4 horas.
- Fontes:
  - [Edital nº 1 – PETROBRAS/PSP RH 2023.2 (atualizado, Cebraspe)](https://cdn.cebraspe.org.br/concursos/petrobras_23_ntj/arquivos/ED_1_PETROBRAS_PSP_23_2_ABERTURA_ATUALIZADO_RET_3_DOU.PDF)
  - [Mesmo edital no site da Petrobras](https://petrobras.com.br/documents/d/f3a44542-113e-11ee-be56-0242ac120002/ed_1_petrobras_psp_23_2_abertura_atualizado_ret_3_dou)
- Conhecimentos básicos: Língua Portuguesa (9 tópicos), Matemática (8 tópicos)

| Nº | Ênfase (nome oficial) | Área | Blocos específicos | Tópicos | Status | Página |
|---|---|---|---|---|---|---|
| 1 | Enfermagem do Trabalho | Saúde e Segurança | 3 | 29 | validado | `/petrobras/medio-tecnico/enfermagem-do-trabalho/` |
| 2 | Inspeção de Equipamentos e Instalações | Inspeção | 3 | 24 | validado | `/petrobras/medio-tecnico/inspecao-de-equipamentos-e-instalacoes/` |
| 3 | Logística de Transportes – Controle | Logística e Suprimento | 3 | 14 | validado | `/petrobras/medio-tecnico/logistica-de-transportes-controle/` |
| 4 | Manutenção – Caldeiraria | Manutenção | 3 | 15 | validado | `/petrobras/medio-tecnico/manutencao-caldeiraria/` |
| 5 | Manutenção – Elétrica | Manutenção | 3 | 26 | validado | `/petrobras/medio-tecnico/manutencao-eletrica/` |
| 6 | Manutenção – Instrumentação | Manutenção | 3 | 15 | validado | `/petrobras/medio-tecnico/manutencao-instrumentacao/` |
| 7 | Manutenção – Mecânica | Manutenção | 3 | 15 | validado | `/petrobras/medio-tecnico/manutencao-mecanica/` |
| 8 | Operação | Operação | 3 | 32 | validado | `/petrobras/medio-tecnico/operacao/` |
| 9 | Operação de Lastro | Operação | 3 | 38 | validado | `/petrobras/medio-tecnico/operacao-de-lastro/` |
| 10 | Projetos, Construção e Montagem – Edificações | Projetos, Construção e Montagem | 3 | 9 | validado | `/petrobras/medio-tecnico/projetos-construcao-e-montagem-edificacoes/` |
| 11 | Projetos, Construção e Montagem – Elétrica | Projetos, Construção e Montagem | 3 | 21 | validado | `/petrobras/medio-tecnico/projetos-construcao-e-montagem-eletrica/` |
| 12 | Projetos, Construção e Montagem – Instrumentação | Projetos, Construção e Montagem | 3 | 17 | validado | `/petrobras/medio-tecnico/projetos-construcao-e-montagem-instrumentacao/` |
| 13 | Projetos, Construção e Montagem – Mecânica | Projetos, Construção e Montagem | 3 | 19 | validado | `/petrobras/medio-tecnico/projetos-construcao-e-montagem-mecanica/` |
| 14 | Química de Petróleo | Química | 3 | 33 | validado | `/petrobras/medio-tecnico/quimica-de-petroleo/` |
| 15 | Segurança do Trabalho | Saúde e Segurança | 3 | 11 | validado | `/petrobras/medio-tecnico/seguranca-do-trabalho/` |
| 16 | Suprimento de Bens e Serviços – Administração | Logística e Suprimento | 3 | 19 | validado | `/petrobras/medio-tecnico/suprimento-de-bens-e-servicos-administracao/` |

## Edital nº 1 – PETROBRAS/PSP RH 2021

- Escolaridade: Nível superior
- Cargo: Profissional Petrobras de Nível Superior Júnior
- Banca: Cebraspe
- Ano: 2021
- Publicação: 15 de dezembro de 2021
- Prova: provas objetivas no modelo certo/errado: P1 – Conhecimentos básicos (50 itens) e P2 – Conhecimentos específicos (70 itens, em 3 blocos), com duração de 4 horas.
- Fontes:
  - [Edital nº 1 – PETROBRAS/PSP RH 2021, de 15/12/2021 (site da Petrobras)](https://petrobras.com.br/documents/d/f3a44542-113e-11ee-be56-0242ac120002/editalpetroleobrasileiro)
  - [Edital nº 3 – PETROBRAS/PSP RH 2021 (retificações, Cebraspe)](https://cdn.cebraspe.org.br/concursos/PETROBRAS_21_NS/arquivos/ED_3_PETROBRAS_PSP1_2021_RETIFICAES.PDF)
- Conhecimentos básicos: Língua Portuguesa (20 tópicos), Língua Inglesa (2 tópicos)

| Nº | Ênfase (nome oficial) | Área | Blocos específicos | Tópicos | Status | Página |
|---|---|---|---|---|---|---|
| 1 | Administração | Gestão e Negócios | 3 | 12 | validado | `/petrobras/superior/administracao/` |
| 2 | Análise de Comercialização e Logística – Comércio e Suprimento | Comercialização e Logística | 3 | 8 | validado | `/petrobras/superior/analise-de-comercializacao-e-logistica-comercio-e-suprimento/` |
| 3 | Análise de Comercialização e Logística – Transporte Marítimo | Comercialização e Logística | 3 | 19 | validado | `/petrobras/superior/analise-de-comercializacao-e-logistica-transporte-maritimo/` |
| 4 | Análise de Sistemas – Engenharia de Software | Tecnologia e Dados | 3 | 171 | validado | `/petrobras/superior/analise-de-sistemas-engenharia-de-software/` |
| 5 | Análise de Sistemas – Infraestrutura | Tecnologia e Dados | 3 | 96 | validado | `/petrobras/superior/analise-de-sistemas-infraestrutura/` |
| 6 | Análise de Sistemas – Processos de Negócio | Tecnologia e Dados | 3 | 98 | validado | `/petrobras/superior/analise-de-sistemas-processos-de-negocio/` |
| 7 | Ciência de Dados | Tecnologia e Dados | 3 | 92 | validado | `/petrobras/superior/ciencia-de-dados/` |
| 8 | Economia | Gestão e Negócios | 3 | 10 | validado | `/petrobras/superior/economia/` |
| 9 | Engenharia Ambiental | Engenharias | 3 | 82 | validado | `/petrobras/superior/engenharia-ambiental/` |
| 10 | Engenharia Civil | Engenharias | 3 | 27 | validado | `/petrobras/superior/engenharia-civil/` |
| 11 | Engenharia de Equipamentos – Elétrica | Engenharia de Equipamentos | 3 | 21 | validado | `/petrobras/superior/engenharia-de-equipamentos-eletrica/` |
| 12 | Engenharia de Equipamentos – Eletrônica | Engenharia de Equipamentos | 3 | 18 | validado | `/petrobras/superior/engenharia-de-equipamentos-eletronica/` |
| 13 | Engenharia de Equipamentos – Inspeção | Engenharia de Equipamentos | 3 | 24 | validado | `/petrobras/superior/engenharia-de-equipamentos-inspecao/` |
| 14 | Engenharia de Equipamentos – Mecânica | Engenharia de Equipamentos | 3 | 89 | validado | `/petrobras/superior/engenharia-de-equipamentos-mecanica/` |
| 15 | Engenharia de Equipamentos – Terminais e Dutos | Engenharia de Equipamentos | 3 | 18 | validado | `/petrobras/superior/engenharia-de-equipamentos-terminais-e-dutos/` |
| 16 | Engenharia de Petróleo | Engenharias | 3 | 32 | validado | `/petrobras/superior/engenharia-de-petroleo/` |
| 17 | Engenharia de Processamento | Engenharias | 3 | 7 | validado | `/petrobras/superior/engenharia-de-processamento/` |
| 18 | Engenharia de Produção | Engenharias | 3 | 39 | validado | `/petrobras/superior/engenharia-de-producao/` |
| 19 | Engenharia de Segurança de Processo | Segurança | 3 | 24 | validado | `/petrobras/superior/engenharia-de-seguranca-de-processo/` |
| 20 | Engenharia de Segurança do Trabalho | Segurança | 3 | 10 | validado | `/petrobras/superior/engenharia-de-seguranca-do-trabalho/` |
| 21 | Engenharia Naval | Engenharias | 3 | 3 | validado | `/petrobras/superior/engenharia-naval/` |
| 22 | Geofísica – Física | Geociências | 3 | 55 | validado | `/petrobras/superior/geofisica-fisica/` |
| 23 | Geofísica – Geologia | Geociências | 3 | 37 | validado | `/petrobras/superior/geofisica-geologia/` |
| 24 | Geologia | Geociências | 3 | 39 | validado | `/petrobras/superior/geologia/` |

