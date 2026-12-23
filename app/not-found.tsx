import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <p className="font-display text-6xl font-extrabold text-brand-700">404</p>
        <h1 className="mt-4 text-3xl font-bold">Página não encontrada</h1>
        <p className="lead mt-3">O endereço pode ter mudado. Encontre a sua ênfase a partir da escolha da escolaridade.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/petrobras/" className="btn-primary">Encontrar minha ênfase</Link>
          <Link href="/" className="btn-ghost">Voltar ao início</Link>
        </div>
      </div>
    </section>
  );
}
