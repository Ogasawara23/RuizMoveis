import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ruiz Móveis | Mobiliário de Luxo Sob Medida",
  description: "Fabricação artesanal de móveis sob medida de alto padrão em Santa Catarina. Transformamos ambientes com sofisticação, precisão 3D e instalação com atendimento ultra exclusivo.",
  keywords: [
    "móveis sob medida",
    "mobiliário de luxo",
    "móveis de alto padrão",
    "móveis planejados Santa Catarina",
    "arquitetura de luxo",
    "design de interiores premium",
    "Ruiz Móveis"
  ],
  authors: [{ name: "Ruiz Móveis", url: "https://ruizmoveis.com.br" }],
  openGraph: {
    title: "Ruiz Móveis | Mobiliário de Luxo Sob Medida",
    description: "Design internacional e engenharia milimétrica de móveis planejados de alto padrão em Santa Catarina.",
    url: "https://ruizmoveis.com.br",
    siteName: "Ruiz Móveis",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema markup injection for local business trust
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Ruiz Móveis Premium",
    "image": "https://ruizmoveis.com.br/assets/og-hero.jpg",
    "description": "Fabricação artesanal de móveis sob medida de alto padrão em Santa Catarina.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Balneário Camboriú",
      "addressRegion": "SC",
      "addressCountry": "BR"
    },
    "priceRange": "$$$$",
    "telephone": "+55-47-99999-9999",
    "url": "https://ruizmoveis.com.br"
  };

  return (
    <html
      lang="pt-BR"
      className={`${cinzel.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-brand-dark text-foreground selection:bg-brand-gold/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
