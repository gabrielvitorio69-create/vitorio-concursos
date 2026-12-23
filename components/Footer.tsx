import Link from "next/link";
import { Logo } from "./Logo";
import { InstagramIcon, YouTubeIcon } from "./Icon";
import { BRAND, DISCLAIMER, SOCIAL } from "@/lib/config";

export function Footer() {
  const yt = SOCIAL.youtube.url ?? SOCIAL.youtube.searchUrl;
  return (
    <footer className="bg-ink-950 text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            {BRAND.tagline}. Materiais desenvolvidos a partir da análise de editais, conteúdos programáticos e provas anteriores.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={SOCIAL.instagram.url} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 transition hover:text-gold-300" aria-label={`Instagram ${SOCIAL.instagram.handle}`}>
              <InstagramIcon />
            </a>
            <a href={yt} target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 transition hover:text-gold-300" aria-label={`YouTube ${SOCIAL.youtube.displayName}`}>
              <YouTubeIcon />
            </a>
          </div>
        </div>
        <nav aria-label="Rodapé — Petrobras" className="text-sm">
          <p className="font-semibold text-white">Projeto Petrobras 60D</p>
          <ul className="mt-3 space-y-2">
            <li><Link className="hover:text-gold-300" href="/petrobras/">Escolher escolaridade</Link></li>
            <li><Link className="hover:text-gold-300" href="/petrobras/medio-tecnico/">Ênfases de nível médio/técnico</Link></li>
            <li><Link className="hover:text-gold-300" href="/petrobras/superior/">Ênfases de nível superior</Link></li>
            <li><Link className="hover:text-gold-300" href="/fontes/">Fontes oficiais consultadas</Link></li>
          </ul>
        </nav>
        <nav aria-label="Rodapé — institucional" className="text-sm">
          <p className="font-semibold text-white">Institucional</p>
          <ul className="mt-3 space-y-2">
            <li><Link className="hover:text-gold-300" href="/professor-gabriel/">Professor Gabriel</Link></li>
            <li><Link className="hover:text-gold-300" href="/aviso-legal/">Aviso legal e termos</Link></li>
            <li><Link className="hover:text-gold-300" href="/privacidade/">Privacidade (LGPD)</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 text-xs leading-relaxed text-white/50">
          <p>{DISCLAIMER}</p>
          <p className="mt-2">© {new Date().getFullYear()} {BRAND.name}. Pagamentos processados pela InfinitePay.</p>
        </div>
      </div>
    </footer>
  );
}
