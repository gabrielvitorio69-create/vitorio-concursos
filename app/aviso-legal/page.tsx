import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DISCLAIMER, BRAND, PAYMENT_URL, POLICIES } from "@/lib/config";
import { deliveryText, supportText } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Aviso legal e termos de uso", description: "Aviso legal, natureza independente do material e condições de compra do Projeto Petrobras 60D.", path: "/aviso-legal/" });

export default function AvisoLegal() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ href: "/", label: "Início" }, { href: "/aviso-legal/", label: "Aviso legal" }]} />
        <h1 className="mt-8 text-4xl font-extrabold">Aviso legal e termos de uso</h1>
        <div className="mt-8 space-y-6 leading-relaxed text-ink-800">
          <div><h2 className="text-xl font-bold">Material independente</h2><p className="mt-2">{DISCLAIMER}</p></div>
          <div><h2 className="text-xl font-bold">Sem garantia de aprovação</h2><p className="mt-2">O Projeto Petrobras 60D é um material de estudo. Nenhum material garante aprovação em concurso público. A apostila resumida “O Néctar da Petrobras” é baseada na análise de provas anteriores e não constitui previsão da próxima prova.</p></div>
          <div><h2 className="text-xl font-bold">Editais e conteúdos</h2><p className="mt-2">Os conteúdos programáticos exibidos referem-se aos editais indicados em cada página, que podem ser diferentes do próximo edital. O candidato deve sempre consultar o edital vigente publicado pela empresa e pela banca organizadora.</p></div>
          <div><h2 className="text-xl font-bold">Compra e entrega</h2><p className="mt-2">O pagamento é realizado no checkout externo da InfinitePay ({new URL(PAYMENT_URL).hostname}). {deliveryText()} {supportText()}</p>
            {POLICIES.guarantee && <p className="mt-2">{POLICIES.guarantee}</p>}
            {POLICIES.refundPolicy && <p className="mt-2">{POLICIES.refundPolicy}</p>}
          </div>
          <div><h2 className="text-xl font-bold">Direitos autorais</h2><p className="mt-2">Os materiais do Projeto Petrobras 60D são de uso individual do comprador. É proibida a reprodução, revenda ou compartilhamento sem autorização da {BRAND.name}.</p></div>
        </div>
      </div>
    </section>
  );
}
