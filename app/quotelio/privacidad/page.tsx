import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy / Política de Privacidad — Quotelio | DEVRUBY LLC",
  description:
    "Privacy Policy for Quotelio: Estimate & Invoice Maker, developed by DEVRUBY LLC. 100% local, offline-first contractor quoting app.",
  alternates: {
    canonical: "https://devruby.org/quotelio/privacidad",
  },
};

const sectionsEn = [
  {
    title: "1. Overview",
    body: (
      <p>
        <strong>Quotelio</strong> (&ldquo;Estimate Maker: Quote, Invoice&rdquo;)
        is a mobile application developed and published by{" "}
        <strong>DEVRUBY LLC</strong>. Quotelio is built with a privacy-first,
        offline-first architecture: we do not require user accounts, we do not
        store your estimates, invoices, receipts, or client lists on our
        servers, and we do not display third-party advertisements.
      </p>
    ),
  },
  {
    title: "2. Data Stored Locally on Your Device",
    body: (
      <>
        <p>
          All business profile details, logos, client records, estimates,
          invoices, receipts, payment logs, client signatures, tax rates, and
          catalog items are stored exclusively in a local SQLite database on
          your device.
        </p>
        <ul>
          <li>
            <strong>No account required:</strong> You can use Quotelio without
            creating an account or providing personal credentials to DEVRUBY
            LLC.
          </li>
          <li>
            <strong>Exports &amp; backups:</strong> When you export a PDF, CSV,
            or full backup file (<code>.quotelio.json</code>), the file is
            generated locally on your device and shared only through the system
            share sheet to the destination you choose (such as email, WhatsApp,
            iCloud Drive, or Google Drive). DEVRUBY LLC never receives your
            documents or backups.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Device Permissions",
    body: (
      <ul>
        <li>
          <strong>Photo Library:</strong> Used only when you explicitly pick
          your business logo to display on your PDFs. The image stays locally on
          your device.
        </li>
        <li>
          <strong>Contacts (Optional):</strong> Used only if you choose to
          import a client&apos;s contact information into your local Quotelio
          client list. Contacts are never uploaded to DEVRUBY LLC servers.
        </li>
      </ul>
    ),
  },
  {
    title: "4. Third-Party Services",
    body: (
      <ul>
        <li>
          <strong>In-App Purchases (Apple App Store / Google Play / RevenueCat):</strong>{" "}
          Quotelio Pro subscriptions are processed directly by Apple (or Google
          Play). We may use RevenueCat in anonymous mode (without personal user
          accounts) solely to verify purchase receipts and unlock Pro
          entitlements on your device.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Data Retention & Deletion",
    body: (
      <p>
        Because your business and client data lives exclusively on your device,
        you have complete control over it at all times. You can edit or delete
        any client or document inside the app, export everything whenever you
        want, or uninstall Quotelio to permanently remove all local data. If you
        cancel Quotelio Pro, you retain full access to view, export, and share
        every document you created.
      </p>
    ),
  },
  {
    title: "6. Contact",
    body: (
      <ul>
        <li>
          <strong>Company:</strong> DEVRUBY LLC
        </li>
        <li>
          <strong>Address:</strong> 8206 Louisiana Blvd NE, Ste A, Albuquerque,
          NM 87113, USA
        </li>
        <li>
          <strong>Support Email:</strong>{" "}
          <a href="mailto:soporte@devruby.org">soporte@devruby.org</a>
        </li>
      </ul>
    ),
  },
];

const sectionsEs = [
  {
    title: "1. Información general",
    body: (
      <p>
        <strong>Quotelio</strong> es una aplicación móvil desarrollada y
        publicada por <strong>DEVRUBY LLC</strong>. Quotelio funciona con una
        arquitectura privada y 100 % local: no requiere cuentas de usuario, no
        almacena tus presupuestos, facturas, recibos ni clientes en servidores
        propios ni muestra anuncios de terceros.
      </p>
    ),
  },
  {
    title: "2. Datos almacenados localmente en tu dispositivo",
    body: (
      <>
        <p>
          Los datos de tu negocio, logo, clientes, presupuestos, facturas,
          recibos, pagos, firmas, impuestos y catálogo de partidas se guardan
          únicamente en una base de datos SQLite local en tu dispositivo.
        </p>
        <ul>
          <li>
            <strong>Sin cuenta obligatoria:</strong> Puedes usar Quotelio sin
            registrarte ni enviarnos credenciales personales.
          </li>
          <li>
            <strong>Exportaciones y copias de seguridad:</strong> Los archivos
            PDF, CSV y copias completas (<code>.quotelio.json</code>) se generan
            en tu dispositivo y se comparten solo a través del menú nativo del
            sistema hacia el destino que tú elijas. DEVRUBY LLC nunca accede a
            tus documentos ni copias.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Permisos del dispositivo",
    body: (
      <ul>
        <li>
          <strong>Galería de fotos:</strong> Se utiliza únicamente cuando
          seleccionas manualmente el logo de tu negocio para tus PDF. La imagen
          permanece en tu dispositivo.
        </li>
        <li>
          <strong>Contactos (opcional):</strong> Solo se accede si decides
          importar los datos de un cliente a tu lista local de Quotelio. Nunca
          se envían a servidores de DEVRUBY LLC.
        </li>
      </ul>
    ),
  },
  {
    title: "4. Servicios de terceros",
    body: (
      <ul>
        <li>
          <strong>Compras dentro de la app (App Store / Google Play / RevenueCat):</strong>{" "}
          Las suscripciones de Quotelio Pro son procesadas por Apple (o Google
          Play). Podemos utilizar RevenueCat en modo anónimo únicamente para
          validar recibos de compra y habilitar tus funciones Pro.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Conservación, eliminación y contacto",
    body: (
      <p>
        Tus datos son tuyos y viven en tu teléfono: puedes eliminarlos en
        cualquier momento dentro de la app o desinstalándola. Si cancelas Pro,
        sigues viendo, exportando y compartiendo todo lo que creaste. Para
        consultas sobre privacidad o soporte, escríbenos a{" "}
        <a href="mailto:soporte@devruby.org">soporte@devruby.org</a> (DEVRUBY
        LLC, 8206 Louisiana Blvd NE, Ste A, Albuquerque, NM 87113, USA).
      </p>
    ),
  },
];

export default function QuotelioPrivacidadPage() {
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
            href="/quotelio/terminos"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson hover:underline"
          >
            Terms / Términos →
          </Link>
        </div>

        <div className="mb-10 border-b border-black/10 pb-8">
          <p className="mb-3 inline-flex rounded-full border border-crimson/20 bg-crimson/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-dark">
            Last updated / Última actualización: Dec 5, 2026
          </p>
          <h1 className="font-display text-4xl uppercase leading-tight text-ivory sm:text-5xl">
            Privacy Policy · Política de Privacidad
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ivory-dim">
            Official privacy policy for Quotelio, published by DEVRUBY LLC.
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
