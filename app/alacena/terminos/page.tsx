import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms of Use / Términos de Uso — Alacena | DEVRUBY LLC",
  description:
    "Terms of Use and EULA for Alacena: Pantry & Expiry, developed by DEVRUBY LLC.",
  alternates: {
    canonical: "https://devruby.org/alacena/terminos",
  },
};

const sectionsEn = [
  {
    title: "1. Acceptance of Terms",
    body: (
      <p>
        By downloading or using <strong>Alacena: Pantry &amp; Expiry</strong>{" "}
        (&ldquo;Alacena&rdquo;), you agree to these Terms of Use, provided by{" "}
        <strong>DEVRUBY LLC</strong>. If you use Alacena on Apple devices,
        Apple&apos;s Standard End User License Agreement (EULA) also applies.
      </p>
    ),
  },
  {
    title: "2. Free Plan & Alacena Premium",
    body: (
      <>
        <p>
          Alacena offers a free tier (up to 40 products, 1 shopping list,
          barcode scanning, expiry alerts, nutrition log, and encrypted local
          backups) with no advertisements.
        </p>
        <ul>
          <li>
            <strong>Alacena Premium Subscriptions (Monthly / Annual):</strong>{" "}
            Unlock unlimited products, multiple shopping lists, offline recipes,
            advanced reports, and custom themes.
          </li>
          <li>
            <strong>Free Trial:</strong> Eligible new subscribers may receive an
            introductory free trial (such as 1 month on the Annual plan) as
            displayed on the purchase screen before confirmation.
          </li>
          <li>
            <strong>Auto-Renewal &amp; Cancellation:</strong> Subscriptions
            automatically renew unless canceled at least 24 hours before the end
            of the current period in your Apple ID / App Store account settings.
          </li>
          <li>
            <strong>Lifetime One-Time Purchase:</strong> Grants permanent access
            to Alacena Premium features without recurring charges.
          </li>
          <li>
            <strong>Billing &amp; Refunds:</strong> All payments and refund
            requests are handled directly by Apple (or the corresponding app
            store) under its refund policies.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Informational & Food Safety Disclaimer",
    body: (
      <p>
        Alacena is an organizational and informational tool. Expiry reminders,
        product details from Open Food Facts, OCR nutrition readings, and
        offline recipe suggestions are provided for convenience only and do not
        replace personal inspection of food safety or professional medical or
        dietary advice.
      </p>
    ),
  },
  {
    title: "4. Local Data & Backups",
    body: (
      <p>
        Because Alacena operates offline on your device without cloud sync, you
        are responsible for exporting and safeguarding your encrypted backups
        before uninstalling the app or changing devices.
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
        Al descargar o utilizar <strong>Alacena: Pantry &amp; Expiry</strong>{" "}
        (&ldquo;Alacena&rdquo;), aceptas estos Términos de Uso proporcionados
        por <strong>DEVRUBY LLC</strong>. En dispositivos Apple se aplica
        adicionalmente el Acuerdo de Licencia de Usuario Final (EULA) estándar
        de Apple.
      </p>
    ),
  },
  {
    title: "2. Plan gratuito y Alacena Premium",
    body: (
      <>
        <p>
          Alacena incluye un plan gratuito sin anuncios (hasta 40 productos, 1
          lista de compra, escáner, alertas de caducidad, registro nutricional y
          copias de seguridad locales cifradas).
        </p>
        <ul>
          <li>
            <strong>Suscripciones Alacena Premium (Mensual / Anual):</strong>{" "}
            Desbloquean productos ilimitados, múltiples listas de compra,
            recetario offline, reportes avanzados y temas personalizados.
          </li>
          <li>
            <strong>Prueba gratuita:</strong> Los nuevos suscriptores elegibles
            pueden disfrutar de un periodo de prueba gratuito (por ejemplo, 1
            mes en el plan Anual) según se muestra antes de confirmar el pago.
          </li>
          <li>
            <strong>Renovación automática y cancelación:</strong> Las
            suscripciones se renuevan automáticamente salvo que se cancelen al
            menos 24 horas antes del final del periodo vigente desde los ajustes
            de tu cuenta en la tienda.
          </li>
          <li>
            <strong>Compra única (De por vida):</strong> Otorga acceso
            permanente a Alacena Premium sin cobros recurrentes.
          </li>
          <li>
            <strong>Facturación y reembolsos:</strong> Todos los cobros y
            reembolsos son gestionados directamente por Apple (o la tienda
            correspondiente) según sus políticas vigentes.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Aviso sobre seguridad alimentaria y nutrición",
    body: (
      <p>
        Alacena es una herramienta de organización personal. Las alertas de
        caducidad, datos obtenidos de Open Food Facts, lecturas OCR de etiquetas
        nutricionales y recetas offline son meramente informativos y no
        sustituyen la inspección personal de los alimentos ni el consejo médico
        o nutricional profesional.
      </p>
    ),
  },
  {
    title: "4. Datos locales y copias de seguridad",
    body: (
      <p>
        Al funcionar de forma local sin sincronización en la nube, es
        responsabilidad del usuario exportar y conservar sus copias de seguridad
        cifradas antes de desinstalar la aplicación o cambiar de dispositivo.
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

export default function AlacenaTerminosPage() {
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
                Alacena: Pantry &amp; Expiry
              </p>
            </div>
          </div>
          <Link
            href="/alacena/privacidad"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson hover:underline"
          >
            Privacy / Privacidad →
          </Link>
        </div>

        <div className="mb-10 border-b border-black/10 pb-8">
          <p className="mb-3 inline-flex rounded-full border border-crimson/20 bg-crimson/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-dark">
            Last updated / Última actualización: Nov 27, 2026
          </p>
          <h1 className="font-display text-4xl uppercase leading-tight text-ivory sm:text-5xl">
            Terms of Use · Términos de Uso
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ivory-dim">
            Official Terms of Use for Alacena: Pantry &amp; Expiry, published by
            DEVRUBY LLC. Available below in English and Spanish.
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
