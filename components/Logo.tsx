import Link from "next/link";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Vitorio Concursos — página inicial">
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 shadow-card ring-1 ring-gold-400/40">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path d="M4 5l8 14 8-14" fill="none" stroke="#f0c75a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="5.5" r="1.6" fill="#fff" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.05rem] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink-950"}`}>
          Vitorio<span className="text-gold-500"> Concursos</span>
        </span>
        <span className={`mt-0.5 block text-[0.65rem] font-medium uppercase tracking-[0.18em] ${dark ? "text-white/60" : "text-ink-700/70"}`}>
          Professor Gabriel
        </span>
      </span>
    </Link>
  );
}
