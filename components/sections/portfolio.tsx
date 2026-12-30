"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { ShineBorder } from "@/components/ui/shine-border";
import { FadeIn } from "@/components/animate/fade-in";
import { ExternalLink, Briefcase } from "lucide-react";

type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  imageFit?: "contain";
  ctaHref?: string;
  ctaLabel?: string;
  isNext?: boolean;
};

const projects: Project[] = [
  {
    title: "RDX",
    subtitle: "Sistema administrativo venezolano sobre Odoo 19",
    description:
      "Une facturación fiscal, retenciones, IGTF, tasa BCV, punto de venta e inventario en un solo sistema para empresas venezolanas, desde $10 al mes y con la migración incluida.",
    tags: ["Odoo 19", "ERP", "Venezuela"],
    image: "/RDX.webp",
    ctaHref: "https://rdx.devruby.org",
    ctaLabel: "Ver RDX",
  },
  {
    title: "RubyPass",
    subtitle: "Venta de entradas con QR y mensualidades",
    description:
      "Plataforma para eventos, academias y gimnasios en Venezuela: cobro con pago móvil a tasa BCV y divisas, confirmación de pagos, entradas con QR único y control de puerta.",
    tags: ["Eventos", "QR", "Pagos", "SaaS"],
    image: "/RubyPass.webp",
    imageFit: "contain",
    ctaHref: "https://pass.devruby.org",
    ctaLabel: "Ver RubyPass",
  },
  {
    title: "RubyQ",
    subtitle: "Bots de IA omnicanal para atención al cliente",
    description:
      "Plataforma SaaS que unifica WhatsApp, Telegram, Instagram, Messenger, TikTok y web en un solo panel, con un constructor visual de flujos de IA sin código y derivación a agentes humanos.",
    tags: ["SaaS", "IA", "Omnicanal", "No-Code"],
    image: "/RubyQ-refined.webp",
    ctaHref: "/contacto",
    ctaLabel: "Pedir información",
  },
  {
    title: "Ekono",
    subtitle: "Finanzas personales privacy-first",
    description:
      "App móvil de finanzas personales centrada en la privacidad: tus datos se guardan solo en el dispositivo, sin cuenta ni servidores. Presupuestos, metas de ahorro y conversión de divisas (Bs.S ↔ USD/EUR).",
    tags: ["Mobile", "Fintech", "Privacy-first"],
    image: "/ekono-icon.png",
    imageFit: "contain",
    ctaHref: "https://play.google.com/store/apps/details?id=com.ekono.app",
    ctaLabel: "Ver en Google Play",
  },
  {
    title: "Lazo",
    subtitle: "Aplicación móvil publicada para conexión en pareja",
    description:
      "Aplicación móvil publicada en Google Play y Apple App Store. Incluye cuentas vinculadas, actividades diarias, estados compartidos y notificaciones para acompañar la conexión entre parejas.",
    tags: ["Mobile", "iOS", "Android", "Producto digital"],
    image: "/lazo-icon.svg",
    imageFit: "contain",
    ctaHref: "https://play.google.com/store/apps/details?id=app.lazo.com",
    ctaLabel: "Ver en Google Play",
  },
  {
    title: "Obelium App",
    subtitle: "Marketplace de funerarias + comparación + chat",
    description:
      "Plataforma web donde las funerarias publican sus servicios y los clientes comparan opciones en tiempo real con filtros avanzados y mensajería directa.",
    tags: ["Web App", "Marketplace", "Filtros", "Chat"],
    image: "/Obelium.png",
    ctaHref: "/contacto",
    ctaLabel: "Consultar caso",
  },
  {
    title: "Altum Legal",
    subtitle: "Generación gratuita de documentos legales",
    description:
      "Web app para crear documentos legales de forma guiada y gratuita con formularios inteligentes, generación instantánea y exportación profesional.",
    tags: ["LegalTech", "Automatización", "UX"],
    image: "/Altum.webp",
    ctaHref: "https://app.altumiuris.com/",
    ctaLabel: "Ver proyecto",
  },
  {
    title: "Titan Fitness",
    subtitle: "IA visual para calorías + rutinas personalizadas",
    description:
      "App móvil que estima calorías desde fotos de alimentos usando IA y genera rutinas personalizadas con seguimiento de progreso.",
    tags: ["Mobile", "IA", "Fitness"],
    image: "/Titan.jpg",
    ctaHref: "https://titantraining.es/",
    ctaLabel: "Ver proyecto",
  },
  {
    title: "Maintenance Check",
    subtitle: "Software Windows + panel web para mantenimiento de equipos médicos",
    description:
      "Solución conectada para programar alertas nativas en equipos médicos, registrar acciones de mantenimiento y consultar equipos, escaneos QR, personal y actividad desde un panel web.",
    tags: ["Windows", "Web app", "Medical", "QR"],
    image: "/Check.png",
    ctaHref: "/contacto",
    ctaLabel: "Solicitar demo",
  },
  {
    title: "Tu próximo proyecto",
    subtitle: "",
    description: "",
    tags: [],
    image: "/Ganancias.jpg",
    ctaHref: "/contacto",
    ctaLabel: "",
    isNext: true,
  },
];

export function Portfolio() {
  return (
    <section id="portafolio" className="relative py-24">
      <div className="section-divider mx-auto mb-12 max-w-5xl md:mb-16" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 2xl:max-w-[88rem]">
        <FadeIn>
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-crimson/15 bg-crimson/5 px-4 py-2 text-xs text-crimson-dark mb-6">
              <Briefcase className="h-3.5 w-3.5" />
              Portafolio
            </div>

            <h2 className="font-display text-3xl tracking-tight text-ivory md:text-5xl">
              Proyectos con{" "}
              <span className="gradient-text">impacto real</span>
            </h2>
            <p className="mt-4 max-w-2xl text-ivory-dim">
              Productos y soluciones: IA aplicada, plataformas web, automatización
              y software a medida.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <FadeIn key={p.title} delay={idx * 0.08}>
              <Magnetic>
                <ShineBorder className="h-full rounded-2xl">
                  <article className="group relative flex h-[520px] flex-col overflow-hidden rounded-2xl border border-black/8 bg-white/80 backdrop-blur-xl shadow-card">
                    <div className="relative h-44 w-full overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className={`opacity-90 transition-all duration-500 group-hover:scale-[1.06] group-hover:opacity-100 ${p.imageFit ? "object-contain" : "object-cover"}`}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-crimson/70 via-crimson/15 to-transparent" />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      {p.isNext ? (
                        <div className="flex flex-1 flex-col">
                          <h3 className="font-display text-xl text-ivory mb-3">
                            Tu próximo proyecto
                          </h3>
                          <div className="flex flex-1 flex-col items-center justify-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-lavender/15 bg-lavender/5 text-4xl font-light text-lavender backdrop-blur-md transition-all duration-300 group-hover:bg-lavender/10 group-hover:border-lavender/25 group-hover:shadow-glow-lavender">
                              +
                            </div>
                            <p className="mt-4 text-center text-sm text-ivory-dim">
                              Tú puedes ser el próximo
                            </p>
                          </div>
                          <div className="flex justify-center">
                            <a href="/contacto">
                              <Button as="span" variant="lavender" size="sm">
                                Hablemos
                              </Button>
                            </a>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className="font-display text-xl text-ivory">{p.title}</h3>
                          <p className="text-sm text-ivory-muted mt-1">{p.subtitle}</p>
                          <p className="mt-4 text-sm leading-relaxed text-ivory-dim flex-1">
                            {p.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {p.tags.map((t) => (
                              <span key={t} className="rounded-full border border-black/8 bg-black/3 px-2.5 py-1 text-[10px] text-ivory-muted">
                                {t}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4">
                            <a href={p.ctaHref ?? "/contacto"}>
                              <Button as="span" variant="secondary" size="sm" className="gap-2">
                                {p.ctaLabel ?? "Ver más"} <ExternalLink className="h-3.5 w-3.5" />
                              </Button>
                            </a>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="pointer-events-none absolute -inset-24 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100">
                      <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(196,30,58,.06),transparent_55%)]" />
                    </div>
                  </article>
                </ShineBorder>
              </Magnetic>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
