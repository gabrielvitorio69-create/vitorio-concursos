# Vitorio Concursos — Projeto Petrobras 60D

Site de vendas do **Projeto Petrobras 60D** (Vitorio Concursos · Professor Gabriel).
Next.js 15 + TypeScript + Tailwind CSS, exportado como **site estático**: depois do build, o site é só HTML, CSS e JS na pasta `out/`. Não tem servidor nem banco de dados, por isso pode ser hospedado de graça.

## Estrutura

```
app/                      Páginas (App Router)
  page.tsx                Página inicial
  petrobras/page.tsx      Etapa 1: escolha da escolaridade
  petrobras/[nivel]/      Etapa 2: lista de ênfases (busca + filtros)
  petrobras/[nivel]/[slug]/  Etapa 3: página de vendas de cada ênfase (40 páginas)
  professor-gabriel/, fontes/, aviso-legal/, privacidade/
  sitemap.ts, robots.ts   SEO
components/               Componentes reutilizáveis (BuyButton, Header, Footer, seções, conteúdo programático...)
data/
  enfases.ts              CADASTRO DAS 40 ÊNFASES (nome, número, área, requisito, conteúdo específico, status)
  editais.ts              Editais de referência (banca, ano, fontes, conhecimentos básicos, notas da pesquisa)
  kit.ts                  Os 5 materiais do kit e os diferenciais
lib/
  config.ts               CONFIGURAÇÃO CENTRAL: link de pagamento, preço, redes sociais, políticas, escassez, depoimentos
  data.ts, seo.ts, types.ts
public/                   favicon, og.png (imagem de compartilhamento), _headers (segurança)
scripts/
  test-site.mjs           Teste completo (links, TODOS os botões de compra, SEO, celular)
  report-fontes.mjs       Gera docs/RELATORIO-FONTES.md
  make-og.mjs             Gera public/og.png
  editais/                Scripts usados para extrair o conteúdo dos PDFs oficiais
docs/                     Relatórios de fontes e de testes
```

## Rodar no computador

Requisitos: Node.js 20 ou mais novo.

```bash
npm install
```

```bash
npm run dev
```

Abra http://localhost:3000.

Para gerar a versão final e testar tudo:

```bash
npm run build
```

```bash
npm run test:links
```

O teste usa o Chromium do Playwright. Se ele não estiver instalado na sua máquina, rode `npx playwright install chromium` uma vez.

## Como alterar

Tudo o que muda com frequência está em **`lib/config.ts`**:

| O que alterar | Onde |
|---|---|
| **Links de pagamento**: um para nível médio/técnico e outro para nível superior. Cada botão usa o link da escolaridade da página | `PAYMENT_URLS` |
| Preço (o site mostra só a parcela: técnico 12x de R$ 35,92, superior 12x de R$ 51,31) | `PRICES` (valores em centavos) |
| Banca do próximo concurso (exibida no site: “material no modelo da Cesgranrio”) | `EXAM_BOARD` |
| Instagram / YouTube | `SOCIAL` (o `youtube.url` está `null` até você confirmar o endereço do canal) |
| Foto do Professor Gabriel | coloque o arquivo em `public/images/professor-gabriel.jpg` e defina `BRAND.teacherPhoto = "/images/professor-gabriel.jpg"` |
| Prazo de entrega, garantia, reembolso, contato | `POLICIES` (enquanto for `null`, o site mostra um texto neutro, sem inventar prazos) |
| Escassez (“primeiros 100 candidatos”) | `SCARCITY.enabled = true`. Ative só se o limite for real e controlado por você |
| Depoimentos | `TESTIMONIALS`. Adicione só depoimentos reais com autorização por escrito |
| Textos do kit e diferenciais | `data/kit.ts` |
| Perguntas frequentes | função `buildFaq` em `components/sections.tsx` |

### Ênfases

Edite **`data/enfases.ts`**. Cada ênfase é um objeto com `slug` (fim da URL), `nome`, `escolaridade` (`"medio-tecnico"` ou `"superior"`), `numero`, `editalId`, `area` (usada no filtro), `descricao`, `requisito`, `conhecimentosEspecificos` (blocos com tópicos) e `status`.

- **Adicionar:** copie um objeto existente e altere os campos. A página é criada automaticamente no próximo build.
- **Esconder:** mude `status` para `"pendente"`.
- **Remover:** apague o objeto.
- **Novo edital:** adicione-o em `data/editais.ts`, com os conhecimentos básicos e as fontes, e aponte o `editalId` das ênfases para ele.

Depois de qualquer alteração: `npm run build && npm run test:links`, e então publique de novo.

## Publicação (hospedagem)

| Opção | Custo | Observação |
|---|---|---|
| **Cloudflare Pages** (recomendado) | Grátis | Permite uso comercial, banda ilimitada, HTTPS automático, aceita domínio próprio |
| **Netlify** (plano gratuito) | Grátis | Permite uso comercial dentro dos limites do plano gratuito. Dá para publicar arrastando a pasta `out/` |
| Vercel | Plano Hobby grátis **somente para uso não comercial**. Para venda, o plano Pro é pago (por usuário/mês) | Não recomendado para este caso |
| Domínio `.com.br` | Cerca de R$ 40 por ano no registro.br (confira o valor atual) | Opcional. Sem ele, o site fica em um endereço gratuito como `nome.pages.dev` ou `nome.netlify.app` |

### Configure antes de publicar

Defina a variável de ambiente **`NEXT_PUBLIC_SITE_URL`** com o endereço final, sem barra no final (ex.: `https://www.seudominio.com.br`). Ela é usada nos links canônicos, no sitemap e no Open Graph. Veja `.env.example`.

Opcionais: `NEXT_PUBLIC_GA_ID` (Google Analytics 4) e `NEXT_PUBLIC_META_PIXEL_ID` (Meta Pixel). Sem elas, nenhum script de rastreamento é carregado. Com elas, os scripts só carregam depois que o visitante aceita o aviso de cookies (LGPD).

### Cloudflare Pages (com GitHub)

1. Envie esta pasta para um repositório no GitHub.
2. Crie uma conta gratuita em Cloudflare. Vá em **Workers & Pages → Create → Pages → Connect to Git** e escolha o repositório.
3. Build command: `npm run build` · Build output directory: `out`.
4. Em **Environment variables**, adicione `NEXT_PUBLIC_SITE_URL` (e `NODE_VERSION` = `22`).
5. Clique em **Save and Deploy**. Cada novo envio ao GitHub republica o site automaticamente.
6. (Opcional) Em **Custom domains**, conecte o seu domínio.

### Netlify sem GitHub (mais simples)

1. No seu computador: crie `.env.local` com `NEXT_PUBLIC_SITE_URL=https://SEU-SITE.netlify.app`, depois rode `npm install` e `npm run build`.
2. Acesse app.netlify.com/drop e arraste a pasta **`out/`**.
3. Para atualizar, gere o build de novo e arraste a nova pasta `out/` em **Deploys** do mesmo site.

### Depois de publicar

- Abra o site pelo celular e clique em um botão de compra: deve abrir o checkout da InfinitePay com o produto e o valor corretos.
- Envie o sitemap (`https://SEU-DOMINIO/sitemap.xml`) no Google Search Console.

## O que depende de você

1. **Endereço do canal do YouTube:** não foi possível confirmar daqui. Enquanto isso, o site leva a uma busca no YouTube pelo nome “Gabriel Vitorio - Vitorio Concursos”. Quando confirmar, coloque o endereço em `SOCIAL.youtube.url`.
2. **Foto real** do Professor Gabriel (o espaço já está reservado).
3. **Prazo e forma de entrega, garantia e reembolso** (`POLICIES`). Para vendas pela internet, o Código de Defesa do Consumidor (art. 49) prevê direito de arrependimento de 7 dias. Confirme a sua política.
4. Confirmar na InfinitePay que cada link abre o produto certo: técnico (12x de R$ 35,92) e superior (12x de R$ 51,31).
5. Criar as contas de hospedagem (eu não criei nenhuma conta em seu nome).
6. Revisar o conteúdo programático das páginas antes de divulgar (ver `docs/RELATORIO-FONTES.md`).

## Avisos de conteúdo (já implementados)

- O site deixa claro que é um material **independente**, sem vínculo com a Petrobras ou com as bancas. Não usa o logotipo da Petrobras.
- Não promete aprovação, não inventa depoimentos, números, contadores ou notificações de compra.
- A banca contratada para o próximo concurso é a **Fundação Cesgranrio**, e o site informa que todo o material segue o modelo da Cesgranrio (página inicial, páginas de ênfase, oferta, kit e perguntas frequentes).
- O conteúdo programático vem dos editais oficiais citados em cada página. As ênfases são **históricas** e vêm de dois editais diferentes: técnico PSP RH 2023.2 e superior PSP RH 2021, ambos do Cebraspe. Um novo edital pode mudar tudo isso.
