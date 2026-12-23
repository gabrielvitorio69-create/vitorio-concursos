import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "@/styles/globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { SITE, SOCIAL, BRAND } from "@/lib/config";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.defaultTitle, template: "%s | Vitorio Concursos" },
  description: SITE.defaultDescription,
  applicationName: "Vitorio Concursos",
  authors: [{ name: "Professor Gabriel — Vitorio Concursos" }],
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a3424", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: BRAND.name,
  url: SITE.url,
  description: "Preparação independente para concursos públicos, com foco em Petrobras e Transpetro.",
  sameAs: [SOCIAL.instagram.url, ...(SOCIAL.youtube.url ? [SOCIAL.youtube.url] : [])],
  founder: { "@type": "Person", name: "Gabriel Vitorio", jobTitle: "Professor" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen font-sans">
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <ConsentAnalytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
