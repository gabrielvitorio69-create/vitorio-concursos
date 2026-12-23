/** Gera docs/RELATORIO-FONTES.md a partir de data/editais.ts e data/enfases.ts. Uso: npx tsx não é necessário — roda via node com import dinâmico do JSON embutido. */
import { readFileSync, writeFileSync } from "node:fs";
const load = (f, name) => {
  const src = readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8");
  const start = src.indexOf(`export const ${name}`);
  const body = src.slice(src.indexOf("=", start) + 1);
  const end = body.indexOf("];\n") + 1;
  // eslint-disable-next-line no-new-func
  return Function(`return (${body.slice(0, end)})`)();
};
const EDITAIS = load("editais.ts", "EDITAIS");
const NOTES = load("editais.ts", "RESEARCH_NOTES");
const ENFASES = load("enfases.ts", "ENFASES");
let md = `# Relatório de fontes oficiais e cadastro das ênfases\n\nGerado em ${new Date().toLocaleDateString("pt-BR")} a partir de \`data/editais.ts\` e \`data/enfases.ts\`.\n\n`;
md += `## Resumo\n\n- Ênfases cadastradas: **${ENFASES.length}** (${ENFASES.filter((e) => e.escolaridade === "medio-tecnico").length} de nível médio/técnico e ${ENFASES.filter((e) => e.escolaridade === "superior").length} de nível superior)\n- Status: ${["validado", "parcial", "pendente"].map((s) => `${s}: ${ENFASES.filter((e) => e.status === s).length}`).join(" · ")}\n- Método: download dos PDFs oficiais (sites da Petrobras e do Cebraspe), extração do texto com \`pdftotext\` e leitura automatizada dos anexos (scripts em \`scripts/editais/\`), seguida de conferência das 40 ênfases (nome oficial, número, requisito e blocos) e revisão por amostragem dos tópicos contra o PDF. Recomenda-se uma revisão humana final de cada página antes da publicação.\n\n`;
md += `## Notas da pesquisa e divergências\n\n${NOTES.map((n) => `- ${n}`).join("\n")}\n\n`;
for (const ed of EDITAIS) {
  const list = ENFASES.filter((e) => e.editalId === ed.id).sort((a, b) => a.numero - b.numero);
  md += `## ${ed.nome}\n\n- Escolaridade: ${ed.escolaridade === "superior" ? "Nível superior" : "Nível médio/técnico"}\n- Cargo: ${ed.cargo}\n- Banca: ${ed.banca}\n- Ano: ${ed.ano}${ed.dataPublicacao ? `\n- Publicação: ${ed.dataPublicacao}` : ""}\n- Prova: ${ed.estruturaProva}\n- Fontes:\n${ed.fontes.map((f) => `  - [${f.titulo}](${f.url})`).join("\n")}\n- Conhecimentos básicos: ${ed.conhecimentosBasicos.map((d) => `${d.nome} (${d.topicos.length} tópicos)`).join(", ")}\n\n`;
  md += `| Nº | Ênfase (nome oficial) | Área | Blocos específicos | Tópicos | Status | Página |\n|---|---|---|---|---|---|---|\n`;
  for (const e of list) {
    const t = e.conhecimentosEspecificos.reduce((s, d) => s + d.topicos.length, 0);
    md += `| ${e.numero} | ${e.nome} | ${e.area} | ${e.conhecimentosEspecificos.length} | ${t} | ${e.status} | \`/petrobras/${e.escolaridade}/${e.slug}/\` |\n`;
  }
  md += "\n";
}
writeFileSync(new URL("../docs/RELATORIO-FONTES.md", import.meta.url), md);
console.log("docs/RELATORIO-FONTES.md gerado");
