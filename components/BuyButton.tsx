import { paymentUrlFor, type EscolaridadeCheckout } from "@/lib/config";
import { Icon } from "./Icon";

/**
 * Botão de compra do site. Aponta para o link InfinitePay da escolaridade (PAYMENT_URLS).
 * O atributo data-buy="true" é usado no teste automatizado (scripts/test-site.mjs).
 */
export function BuyButton({
  children = "QUERO MEU PROJETO PETROBRAS 60D",
  size = "lg",
  className = "",
  location,
  full = false,
  escolaridade,
}: {
  escolaridade: EscolaridadeCheckout;
  children?: React.ReactNode;
  size?: "md" | "lg";
  className?: string;
  /** identificador da posição do botão (para analytics/testes) */
  location?: string;
  full?: boolean;
}) {
  const sizes = size === "lg" ? "px-7 py-4 text-base sm:text-lg" : "px-5 py-3 text-sm sm:text-base";
  return (
    <a
      href={paymentUrlFor(escolaridade)}
      target="_blank"
      rel="noopener noreferrer"
      data-buy="true"
      data-escolaridade={escolaridade}
      data-location={location}
      className={`btn-gold group ${sizes} ${full ? "w-full" : ""} ${className}`}
    >
      <Icon name="lock" className="h-5 w-5 shrink-0 opacity-80" />
      <span>{children}</span>
      <Icon name="arrow" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
      <span className="sr-only"> (abre o checkout seguro da InfinitePay em nova aba)</span>
    </a>
  );
}
