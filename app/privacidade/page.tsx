import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BRAND, SITE, SOCIAL } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Política de privacidade (LGPD)", description: "Como a Vitorio Concursos trata dados pessoais neste site, conforme a LGPD.", path: "/privacidade/" });

export default function Privacidade() {
  const analytics = Boolean(SITE.gaId || SITE.metaPixelId);
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ href: "/", label: "Início" }, { href: "/privacidade/", label: "Privacidade" }]} />
        <h1 className="mt-8 text-4xl font-extrabold">Política de privacidade</h1>
        <div className="mt-8 space-y-6 leading-relaxed text-ink-800">
          <p>Esta política explica como a {BRAND.name} trata dados pessoais neste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).</p>
          <div><h2 className="text-xl font-bold">Dados coletados neste site</h2><p className="mt-2">Este site não possui formulários e não coleta nome, e-mail, CPF ou dados de pagamento. A busca de ênfases funciona apenas no seu navegador.</p></div>
          <div><h2 className="text-xl font-bold">Pagamento</h2><p className="mt-2">Ao clicar em um botão de compra, você é direcionado(a) ao checkout da InfinitePay, que coleta e trata os dados necessários ao pagamento conforme a política de privacidade própria dessa plataforma. A {BRAND.name} recebe da InfinitePay apenas as informações necessárias para identificar a compra e entregar o material.</p></div>
          <div><h2 className="text-xl font-bold">Cookies e medição</h2><p className="mt-2">{analytics ? "Ferramentas de medição (Google Analytics e/ou Meta Pixel) só são carregadas se você aceitar no aviso de cookies. Você pode recusar sem prejuízo da navegação." : "No momento, este site não utiliza cookies de medição ou publicidade."}</p></div>
          <div><h2 className="text-xl font-bold">Seus direitos</h2><p className="mt-2">Você pode solicitar acesso, correção ou exclusão de seus dados pessoais tratados pela {BRAND.name}. Entre em contato pelo Instagram {SOCIAL.instagram.handle}.</p></div>
        </div>
      </div>
    </section>
  );
}
