# Relatório de testes

Testes executados com `npm run build && npm run test:links` (script `scripts/test-site.mjs`).
O resultado detalhado da última execução fica em `docs/test-results.json`.

## Resultado da última execução (23/12/2026)

**✓ Todos os testes passaram — 0 problemas.**

| Verificação | Resultado |
|---|---|
| Páginas HTML geradas e testadas | 48 (início, escolha de escolaridade, 2 listas, 40 páginas de ênfase, professor, fontes, aviso legal, privacidade) |
| Botões de compra encontrados | 240, cada um com o link da escolaridade da página, `target="_blank"` e `rel="noopener noreferrer"` |
| Nível médio/técnico (16 páginas) | 96 botões → `https://checkout.infinitepay.io/gabriel-vitorio-07/yxPjLqLvnp` |
| Nível superior (24 páginas) | 144 botões → `https://checkout.infinitepay.io/gabriel-vitorio-07/nXNv93EQOQ` |
| Fora das páginas de ênfase | 0 botões de compra. Na página inicial e no menu, “Adquirir” leva à escolha da escolaridade, para o candidato não pagar o link errado |
| Links de checkout fora do padrão | 0 (o teste falha se existir qualquer link para InfinitePay/checkout que não seja o botão padrão) |
| Botões de compra por página de ênfase | 6 (topo, lateral do conteúdo, meio do kit, oferta, chamada final, barra fixa no celular), mais o botão do menu mobile, testado à parte |
| Links internos verificados | 1.016, nenhum quebrado |
| Links externos | 7 (checkout, Instagram, busca do YouTube, 4 PDFs oficiais) |
| SEO por página | `<title>`, meta description, canonical correto, Open Graph, `lang="pt-BR"` e exatamente 1 `<h1>` em todas as páginas |
| Sitemap / robots | sitemap.xml com 48 URLs, todas existentes; robots.txt aponta para o sitemap |
| Conteúdo obrigatório (40 ênfases) | parcela (técnico 12x de R$ 35,92; superior 12x de R$ 51,31; valor cheio nunca exibido), conteúdo programático (blocos específicos + conhecimentos básicos), edital, banca, 5 itens do kit, Professor Gabriel, FAQ “O material é oficial da Petrobras?”, chamada final |
| Frases proibidas | nenhuma promessa de aprovação garantida ou de vínculo oficial |
| Navegador (Chromium) | 192 carregamentos (48 páginas × 4 larguras: 360, 390, 768 e 1366 px): HTTP 200, **sem rolagem horizontal**, botões de compra com pelo menos 40 px de altura, sem erros de JavaScript |
| Fluxo completo no celular (iPhone 13 emulado), nas duas escolaridades | Início → “Encontrar minha ênfase” → escolaridade → busca → página da ênfase (Manutenção – Elétrica / Engenharia de Equipamentos – Elétrica) → menu mobile → voltar/avançar → **clique real em cada um dos 6 botões de compra: todos abriram nova aba no link certo da escolaridade** |

## Problemas encontrados e corrigidos durante os testes

1. **Menu mobile abria com altura zero.** O efeito de desfoque (`backdrop-filter`) do cabeçalho fazia o menu fixo ficar preso dentro dele. O menu agora é renderizado fora do cabeçalho.
2. Requisitos muito longos ocupavam muita tela no celular: agora ficam recolhidos com “ver completo”.
3. Espaço vazio no primeiro card do kit no desktop: removido.
4. Fontes do Google não carregavam no build: as fontes (Inter e Sora) passaram a ser hospedadas junto com o site (mais rápido e sem enviar dados do visitante ao Google).

## Limitações dos testes

- O checkout da InfinitePay **não foi aberto de verdade** (o ambiente de teste não tem acesso a esse domínio). O teste confirma que cada clique abre uma nova aba exatamente no endereço oficial. Depois de publicar, faça uma compra-teste ou ao menos abra o link para conferir que o produto e o valor exibidos pela InfinitePay estão corretos.
- O site publicado ainda não existe; repita `npm run test:links` antes de cada publicação e confira o site no ar pelo celular.
