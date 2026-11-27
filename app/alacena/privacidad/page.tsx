import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy / Política de Privacidad — Alacena | DEVRUBY LLC",
  description:
    "Privacy Policy for Alacena: Pantry & Expiry, developed by DEVRUBY LLC. 100% local and private pantry tracker.",
  alternates: {
    canonical: "https://devruby.org/alacena/privacidad",
  },
};

const sectionsEn = [
  {
    title: "1. Overview",
    body: (
      <p>
        <strong>Alacena: Pantry &amp; Expiry</strong> (&ldquo;Alacena&rdquo;) is
        a mobile application developed and published by{" "}
        <strong>DEVRUBY LLC</strong>. Alacena is designed with a
        privacy-first, offline-first architecture: we do not require user
        accounts, we do not operate cloud servers storing your pantry data, and
        we do not display third-party advertisements.
      </p>
    ),
  },
  {
    title: "2. Data Stored Locally on Your Device",
    body: (
      <>
        <p>
          All inventory items, expiry dates, shopping lists, consumption logs,
          nutrition records, preferences, and optional PIN hashes are stored
          exclusively in a local SQLite database on your device.
        </p>
        <ul>
          <li>
            <strong>No account required:</strong> We do not collect your name,
            email address, phone number, or physical address inside the app.
          </li>
          <li>
            <strong>Optional PIN:</strong> If you enable a PIN, it is hashed
            locally on your device using PBKDF2-HMAC-SHA256 with a random salt.
          </li>
          <li>
            <strong>Encrypted backups:</strong> When you export a backup, the
            file is encrypted locally on your device using AES-256-GCM with the
            password you choose. DEVRUBY LLC never receives your backup files or
            passwords.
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
          <strong>Camera:</strong> Used solely to scan product barcodes and
          capture nutrition labels for on-device OCR text recognition. Photos
          are processed locally and are not uploaded to DEVRUBY LLC servers.
        </li>
        <li>
          <strong>Photo Library:</strong> Used only when you explicitly choose
          an existing photo to extract nutrition facts.
        </li>
        <li>
          <strong>Notifications:</strong> Used exclusively for local expiry,
          low-stock, and backup reminders scheduled on your device.
        </li>
      </ul>
    ),
  },
  {
    title: "4. Third-Party Services",
    body: (
      <ul>
        <li>
          <strong>Open Food Facts:</strong> When you scan a barcode, Alacena
          queries the public Open Food Facts API using only the barcode number
          to retrieve product name and nutrition information. No personal
          identifiers are sent.
        </li>
        <li>
          <strong>In-App Purchases (Apple App Store / RevenueCat):</strong>{" "}
          Subscriptions and lifetime purchases for Alacena Premium are processed
          by Apple (or the platform store). We use RevenueCat in anonymous mode
          (without personal user accounts) solely to verify purchase receipts
          and unlock Premium entitlements across your devices.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Data Retention & Deletion",
    body: (
      <p>
        Because your pantry data lives only on your device, you have complete
        control over it at all times. You can delete individual items, clear
        history inside the app, or uninstall Alacena to remove all local data
        permanently.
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
        <strong>Alacena: Pantry &amp; Expiry</strong> (&ldquo;Alacena&rdquo;) es
        una aplicación móvil desarrollada y publicada por{" "}
        <strong>DEVRUBY LLC</strong>. Alacena funciona con una arquitectura
        privada y local: no requiere cuentas de usuario, no almacena tu despensa
        en servidores propios en la nube ni muestra anuncios de terceros.
      </p>
    ),
  },
  {
    title: "2. Datos almacenados localmente en tu dispositivo",
    body: (
      <>
        <p>
          Todos los productos, fechas de caducidad, listas de compra, historial
          de consumo, registros nutricionales y ajustes se guardan únicamente en
          una base de datos SQLite local en tu dispositivo.
        </p>
        <ul>
          <li>
            <strong>Sin cuenta:</strong> No recopilamos tu nombre, correo
            electrónico, teléfono ni dirección dentro de la aplicación.
          </li>
          <li>
            <strong>PIN opcional:</strong> Si activas el PIN, se guarda en tu
            dispositivo como hash PBKDF2-HMAC-SHA256 con sal aleatoria.
          </li>
          <li>
            <strong>Copias de seguridad cifradas:</strong> Los backups
            exportados se cifran localmente con AES-256-GCM usando tu
            contraseña. DEVRUBY LLC nunca accede a tus archivos ni contraseñas.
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
          <strong>Cámara:</strong> Se utiliza únicamente para escanear códigos
          de barras y leer tablas nutricionales mediante OCR en el propio
          dispositivo.
        </li>
        <li>
          <strong>Galería de fotos:</strong> Solo se accede cuando seleccionas
          manualmente una foto existente para leer una etiqueta nutricional.
        </li>
        <li>
          <strong>Notificaciones:</strong> Se utilizan exclusivamente para
          recordatorios locales de caducidad, stock bajo y copias de seguridad.
        </li>
      </ul>
    ),
  },
  {
    title: "4. Servicios de terceros",
    body: (
      <ul>
        <li>
          <strong>Open Food Facts:</strong> Al escanear un código de barras, la
          app consulta la API pública de Open Food Facts enviando únicamente el
          código del producto, sin datos personales.
        </li>
        <li>
          <strong>Compras dentro de la app (App Store / RevenueCat):</strong>{" "}
          Los pagos de Alacena Premium son gestionados por la tienda del
          dispositivo. Usamos RevenueCat en modo anónimo únicamente para validar
          recibos de compra y habilitar tus funciones Premium.
        </li>
      </ul>
    ),
  },
  {
    title: "5. Eliminación de datos y contacto",
    body: (
      <p>
        Al vivir tus datos exclusivamente en tu dispositivo, puedes eliminarlos
        en cualquier momento borrando los registros en la app o desinstalándola.
        Para cualquier consulta sobre privacidad, escríbenos a{" "}
        <a href="mailto:soporte@devruby.org">soporte@devruby.org</a> (DEVRUBY
        LLC, Albuquerque, NM 87113, USA).
      </p>
    ),
  },
];

export default function AlacenaPrivacidadPage() {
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
            href="/alacena/terminos"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson hover:underline"
          >
            Terms / Términos →
          </Link>
        </div>

        <div className="mb-10 border-b border-black/10 pb-8">
          <p className="mb-3 inline-flex rounded-full border border-crimson/20 bg-crimson/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-crimson-dark">
            Last updated / Última actualización: Nov 27, 2026
          </p>
          <h1 className="font-display text-4xl uppercase leading-tight text-ivory sm:text-5xl">
            Privacy Policy · Política de Privacidad
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ivory-dim">
            Official privacy policy for Alacena: Pantry &amp; Expiry, published
            by DEVRUBY LLC. Available below in English and Spanish.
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
