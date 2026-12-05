import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms of Use / Términos de Uso — Quotelio | DEVRUBY LLC",
  description:
    "Terms of Use and EULA for Quotelio: Estimate & Invoice Maker, developed by DEVRUBY LLC.",
  alternates: {
    canonical: "https://devruby.org/quotelio/terminos",
  },
};

const sectionsEn = [
  {
    title: "1. Acceptance of Terms",
    body: (
      <p>
        By downloading or using <strong>Quotelio</strong>, you agree to these
        Terms of Use, provided by <strong>DEVRUBY LLC</strong>. If you use
        Quotelio on Apple devices, Apple&apos;s Standard End User License
        Agreement (EULA) also applies.
      </p>
    ),
  },
  {
    title: "2. Free Plan & Quotelio Pro",
    body: (
      <>
        <p>
          Quotelio offers a free tier with no advertisements: up to 3 estimates,
          3 invoices, and 3 receipts lifetime, unlimited clients, local PDF
          sharing, and full JSON/CSV export.
        </p>
        <ul>
          <li>
            <strong>Quotelio Pro Subscriptions (Monthly / Yearly):</strong>{" "}
            Unlock unlimited estimates, invoices, and receipts, watermark
            removal, one-tap estimate-to-invoice conversion, on-screen client
            signatures, all trade catalogs, and all PDF templates and accent
            colors.
          </li>
          <li>
            <strong>Free Trial:</strong> Eligible new subscribers may receive a
            7-day free trial on the Yearly plan, as displayed on the purchase
            screen before confirmation.
          </li>
          <li>
            <strong>Auto-Renewal &amp; Cancellation:</strong> Subscriptions
            automatically renew unless canceled at least 24 hours before the end
            of the current period in your Apple ID / App Store (or Google Play)
            account settings. If you cancel Pro, you retain access to view,
            export, and share all documents you previously created.
          </li>
          <li>
            <strong>Billing &amp; Refunds:</strong> All payments and refund
            requests are handled directly by Apple (or Google Play) under its
            policies.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Tax & Legal Document Disclaimer",
    body: (
      <p>
        Quotelio is a document creation tool, not accounting, tax, or legal
        software. You are solely responsible for verifying applicable sales tax,
        VAT/GST, labor taxability, and local fiscal or e-invoicing regulations
        (such as CFDI, VeriFactu, or NF-e) in your jurisdiction.
      </p>
    ),
  },
  {
    title: "4. Local Data & Backups",
    body: (
      <p>
        Because Quotelio operates offline on your device without cloud servers,
        you are responsible for exporting and safeguarding your backup files
        before uninstalling the app or switching devices.
      </p>
    ),
  },
  {
    title: "5. Contact",
    body: (
      <p>
        Questions about these terms or your subscription? Contact{" "}
        <strong>DEVRUBY LLC</strong> at{" "}
        <a href="mailto:soporte@devruby.org">soporte@devruby.org</a>.
      </p>
    ),
  },
];

const sectionsEs = [
  {
    title: "1. Aceptación de los términos",
    body: (
      <p>
        Al descargar o utilizar <strong>Quotelio</strong>, aceptas estos
        Términos de Uso proporcionados por <strong>DEVRUBY LLC</strong>. En
        dispositivos Apple se aplica adicionalmente el Acuerdo de Licencia de
        Usuario Final (EULA) estándar de Apple.
      </p>
    ),
  },
  {
    title: "2. Plan gratuito y Quotelio Pro",
    body: (
      <>
        <p>
          Quotelio incluye un plan gratuito sin anuncios: hasta 3 presupuestos,
          3 facturas y 3 recibos de por vida, clientes ilimitados, generación de
          PDF local y exportación completa JSON/CSV.
        </p>
        <ul>
          <li>
            <strong>Suscripciones Quotelio Pro (Mensual / Anual):</strong>{" "}
            Desbloquean documentos ilimitados, eliminación de la marca de agua,
            conversión de presupuesto a factura en un toque, firma del cliente
            en pantalla, todos los catálogos de oficios y todas las plantillas y
            colores de PDF.
          </li>
          <li>
            <strong>Prueba gratuita:</strong> Los nuevos suscriptores elegibles
            pueden acceder a una prueba gratuita de 7 días en el plan Anual, tal
            como se muestra antes de confirmar el pago.
          </li>
          <li>
            <strong>Renovación automática y cancelación:</strong> Las
            suscripciones se renuevan automáticamente salvo que se cancelen al
            menos 24 horas antes del fin del periodo actual desde los ajustes de
            tu cuenta en la tienda. Si cancelas Pro, conservas el acceso para
            ver, exportar y compartir todos los documentos que ya creaste.
          </li>
          <li>
            <strong>Facturación y reembolsos:</strong> Todos los cobros y
            reembolsos son gestionados directamente por Apple (o Google Play)
            según sus políticas vigentes.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Aviso fiscal y contable",
    body: (
      <p>
        Quotelio es una herramienta de creación de documentos, no un software
        contable ni de facturación fiscal electrónica. El usuario es responsable
        de verificar las reglas locales de impuestos y facturación fiscal
        (CFDI, VeriFactu, NF-e u otras normativas aplicables).
      </p>
    ),
  },
  {
    title: "4. Datos locales y copias de seguridad",
    body: (
      <p>
        Al funcionar de forma local sin servidores propios en la nube, es
        responsabilidad del usuario exportar y resguardar sus copias de
        seguridad antes de desinstalar la app o cambiar de dispositivo.
      </p>
    ),
  },
  {
    title: "5. Contacto",
    body: (
      <p>
        Para soporte o consultas legales, escríbenos a{" "}
        <a href="mailto:soporte@devruby.org">soporte@devruby.org</a> (DEVRUBY
        LLC, 8206 Louisiana Blvd NE, Ste A, Albuquerque, NM 87113, USA).
      </p>
    ),
  },
];

export default function QuotelioTerminosPage() {
  return (
    <main className="min-h-screen bg-dark px-5 py-10 text-ivory sm:px-6 lg:py-16">
      <section className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-mark.webp"
              alt="DEVRUBY LLC"
              width={56}
              height={56}
              priority
              className="rounded-2xl shadow-glow"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-crimson">
                DEVRUBY LLC
              </p>
              <p className="mt-1 text-sm text-ivory-muted">
                Quotelio · Estimate &amp; Invoice Maker
              </p>
            </div>
          </div>
          <Link
            href="/quotelio/privacidad"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson hover:underline"
          >
            Privacy / Privacidad →
          </Link>
        </div>

        <div className="mb-10 border-b border-black/10 pb-8">
          <p className="mb-3 inline-flex rounded-full border border-crimson/20 bg-crimson/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-dark">
            Last updated / Última actualización: Dec 5, 2026
          </p>
          <h1 className="font-display text-4xl uppercase leading-tight text-ivory sm:text-5xl">
            Terms of Use · Términos de Uso
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ivory-dim">
            Official Terms of Use for Quotelio, published by DEVRUBY LLC.
            Available below in English and Spanish.
          </p>
        </div>

        <div className="space-y-8">
          <Card className="rounded-2xl p-6 sm:p-8">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-crimson">
              English
            </p>
            <div className="space-y-8 text-sm leading-7 text-ivory-dim sm:text-base">
              {sectionsEn.map((section) => (
                <section
                  key={section.title}
                  className="border-b border-black/8 pb-6 last:border-b-0 last:pb-0 [&_a]:font-semibold [&_a]:text-crimson [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:mb-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                >
                  <h2 className="mb-3 font-display text-xl uppercase text-ivory">
                    {section.title}
                  </h2>
                  {section.body}
                </section>
              ))}
            </div>
          </Card>

          <Card className="rounded-2xl p-6 sm:p-8">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-crimson">
              Español
            </p>
            <div className="space-y-8 text-sm leading-7 text-ivory-dim sm:text-base">
              {sectionsEs.map((section) => (
                <section
                  key={section.title}
                  className="border-b border-black/8 pb-6 last:border-b-0 last:pb-0 [&_a]:font-semibold [&_a]:text-crimson [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:mb-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                >
                  <h2 className="mb-3 font-display text-xl uppercase text-ivory">
                    {section.title}
                  </h2>
                  {section.body}
                </section>
              ))}
            </div>
          </Card>
        </div>

        <footer className="py-8 text-center text-xs text-ivory-muted">
          © 2026 DEVRUBY LLC. All rights reserved.
        </footer>
      </section>
    </main>
  );
}
