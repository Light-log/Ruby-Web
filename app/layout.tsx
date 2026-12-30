import "./globals.css";
import "animate.css";

import type { Metadata, Viewport } from "next";
import { Open_Sans, Oswald } from "next/font/google";
import { cn } from "@/lib/utils";
import { servicesCatalog, serviceSlugs } from "@/lib/services-catalog";
import { Spotlight } from "@/components/ui/spotlight";
import { ConsentBanner } from "@/components/ui/consent-banner";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#C41E3A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://devruby.org"),
  title: {
    default: "Desarrollo de software a medida para empresas | DEVRUBY",
    template: "%s | DEVRUBY",
  },
  description:
    "Consultoría de desarrollo de software para empresas: aplicaciones web, APIs, sistemas internos, automatización y auditorías técnicas. DEVRUBY LLC, en remoto.",
  authors: [{ name: "DEVRUBY LLC", url: "https://devruby.org" }],
  creator: "DEVRUBY LLC",
  publisher: "DEVRUBY LLC",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://devruby.org",
    siteName: "DEVRUBY",
    title: "DEVRUBY LLC | Consultoría de software para empresas",
    description:
      "Consultoría de desarrollo de software: aplicaciones web, APIs, sistemas internos, automatización y auditorías técnicas.",
    images: [
      {
        url: "/og-devruby.jpg",
        width: 1200,
        height: 630,
        alt: "DEVRUBY — ingeniería de software para empresas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DEVRUBY LLC | Consultoría de software para empresas",
    description:
      "Consultoría de desarrollo de software: aplicaciones web, APIs, sistemas internos y auditorías técnicas.",
    images: ["/og-devruby.jpg"],
  },
  alternates: {
    canonical: "https://devruby.org",
  },
  category: "technology",
};

function JsonLd() {
  // `@id` estables: el bloque se repite en todas las páginas, y sin un
  // identificador Google trata cada copia como una entidad distinta.
  const org = { "@id": "https://devruby.org/#organization" };
  const contact = {
    email: "soporte@devruby.org",
    telephone: "+584164118747",
    address: {
      "@type": "PostalAddress",
      // Sin calle a propósito: servicio 100 % remoto. Ciudad de registro de la LLC
      // (coherente con el aviso legal y con una ficha de Google de zona de servicio).
      addressLocality: "Albuquerque",
      addressRegion: "NM",
      addressCountry: "US",
    },
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...org,
        name: "DEVRUBY",
        legalName: "DEVRUBY LLC",
        url: "https://devruby.org",
        logo: "https://devruby.org/logo.png",
        foundingDate: "2026-07-21",
        ...contact,
        sameAs: [
          "https://www.linkedin.com/company/devruby",
          "https://clutch.co/profile/devruby",
          "https://www.instagram.com/devruby.llc/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://devruby.org/#website",
        url: "https://devruby.org",
        name: "DEVRUBY",
        inLanguage: ["es", "en"],
        publisher: org,
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://devruby.org/#business",
        name: "DEVRUBY LLC",
        url: "https://devruby.org",
        image: "https://devruby.org/og-devruby.jpg",
        description:
          "Software a medida, automatización de procesos, integraciones API y auditorías técnicas de seguridad para empresas.",
        ...contact,
        parentOrganization: org,
        areaServed: ["ES", "US", "VE", "Latinoamérica"],
        knowsLanguage: ["es", "en"],
        serviceType: [
          "Custom Software Development",
          "Workflow Automation",
          "API Integration Services",
          "Application Security Audits",
        ],
        priceRange: "$$",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios de DEVRUBY",
          itemListElement: serviceSlugs.map((slug) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: servicesCatalog[slug].title,
              description: servicesCatalog[slug].description,
              url: `https://devruby.org/servicios/${slug}`,
              provider: org,
            },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={cn(oswald.variable, openSans.variable)}>
      <head>
        <JsonLd />
      </head>
      <body className="relative min-h-screen bg-dark font-body antialiased">
        <div className="pointer-events-none fixed inset-0 z-[20]">
          <Spotlight
            fullscreen
            className="opacity-20"
            fill="rgba(124,92,191,.05)"
            size={800}
            follow={0.15}
            softness={0.7}
          />
        </div>
        <div className="noise pointer-events-none fixed inset-0 z-[21]" />
        <div className="relative z-[30]">{children}</div>
        <WhatsAppButton />
        <ConsentBanner />
      </body>
    </html>
  );
}
