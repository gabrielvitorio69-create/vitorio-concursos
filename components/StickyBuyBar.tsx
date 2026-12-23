import { paymentUrlFor, installmentText, type EscolaridadeCheckout } from "@/lib/config";

/** Barra fixa de compra no celular (páginas de vendas). */
export function StickyBuyBar({ escolaridade }: { escolaridade: EscolaridadeCheckout }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-900/10 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,.25)] backdrop-blur-md md:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
      <div className="flex items-center gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs text-ink-700">Projeto Petrobras 60D</p>
          <p className="font-display text-lg font-extrabold leading-none text-ink-950">{installmentText(escolaridade)}</p>
        </div>
        <a href={paymentUrlFor(escolaridade)} target="_blank" rel="noopener noreferrer" data-buy="true" data-escolaridade={escolaridade} data-location="barra-fixa-mobile" className="btn-gold ml-auto flex-1 px-4 py-3 text-sm">
          Comprar agora
        </a>
      </div>
    </div>
  );
}
