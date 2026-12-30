"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { Cookie, ShieldCheck, BarChart3, Megaphone, Check } from "lucide-react";
import { ConversionEvents } from "@/components/analytics/conversion-events";
import { MetaPixel } from "@/components/analytics/meta-pixel";

const GA_ID = "G-8N39T9ZRQD";
const STORAGE_KEY = "ruby-cookie-consent";
/** Versión de la política. Si cambia, se vuelve a pedir el consentimiento. */
const POLICY_VERSION = "2026-10-19";
/** Evento global para reabrir el panel (p. ej. desde el footer). */
export const COOKIE_SETTINGS_EVENT = "cookie:open";
const INITIAL_BANNER_DELAY_MS = 900;

type Prefs = { analytics: boolean; marketing: boolean };

type StoredConsent = Prefs & {
  version: string;
  ts: number;
};

const NONE: Prefs = { analytics: false, marketing: false };
const ALL: Prefs = { analytics: true, marketing: true };

/** Rutas en inglés; las políticas enlazadas solo existen en español. */
const ENGLISH_PATH = /^\/(us|quotelio)(\/|$)/;

const COPY = {
  es: {
    title: "Tu privacidad nos importa",
    intro:
      "Usamos almacenamiento técnico para que el sitio funcione y, si aceptas, cookies de analítica (Google Analytics) para medirlo y mejorarlo y de publicidad (píxel de Meta) para mostrar nuestros anuncios a quien ya nos visitó. Consulta la",
    privacy: "Política de privacidad",
    and: "y la",
    cookies: "Política de cookies",
    necessary: ["Necesarias", "Imprescindibles para el funcionamiento del sitio. Siempre activas."],
    analytics: ["Analítica", "Estadísticas de uso del sitio (Google Analytics)."],
    marketing: ["Publicidad", "Medir y mostrar nuestros anuncios en Facebook e Instagram (píxel de Meta)."],
    active: "Activas",
    toggle: "Activar cookies de",
    preferences: "Preferencias",
    reject: "Rechazar",
    save: "Guardar",
    accept: "Aceptar",
  },
  en: {
    title: "Your privacy matters to us",
    intro:
      "We use technical storage to make the site work and, if you accept, analytics cookies (Google Analytics) to measure and improve it and advertising cookies (Meta Pixel) to show our ads to past visitors. See our",
    privacy: "Privacy Policy (in Spanish)",
    and: "and",
    cookies: "Cookie Policy (in Spanish)",
    necessary: ["Necessary", "Required for the site to work. Always active."],
    analytics: ["Analytics", "Site usage statistics (Google Analytics)."],
    marketing: ["Advertising", "Measure and show our ads on Facebook and Instagram (Meta Pixel)."],
    active: "Active",
    toggle: "Allow cookies for",
    preferences: "Preferences",
    reject: "Reject",
    save: "Save",
    accept: "Accept",
  },
} as const;

/**
 * El RGPD exige consentimiento previo en el EEE, Reino Unido y Suiza; fuera, la analítica
 * se activa y se puede desactivar. Sin geolocalización en el servidor se deduce por la zona
 * horaria; si es europea, UTC (navegadores anti-huella) o desconocida, se pide igual.
 */
const CONSENT_TZ = /^(Europe|Atlantic|Arctic)\/|^(UTC|GMT|Etc\/.*)$|^America\/(Guadeloupe|Martinique|Cayenne|St_Barthelemy|Marigot)$|^Indian\/(Reunion|Mayotte)$/;

function needsPriorConsent() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return !tz || CONSENT_TZ.test(tz);
  } catch {
    return true;
  }
}

function readConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed.version !== POLICY_VERSION) return null; // política nueva → re-pedir
    return { ...parsed, marketing: parsed.marketing === true };
  } catch {
    return null;
  }
}

export function ConsentBanner() {
  const t = COPY[ENGLISH_PATH.test(usePathname() ?? "") ? "en" : "es"];
  const [mounted, setMounted] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [showPrefs, setShowPrefs] = React.useState(false);
  const [prefs, setPrefs] = React.useState<Prefs>(NONE);
  const [granted, setGranted] = React.useState<Prefs>(NONE);

  React.useEffect(() => {
    const stored = readConsent();
    let initialBannerTimer: ReturnType<typeof setTimeout> | undefined;
    if (stored) {
      setPrefs(stored);
      setGranted(stored);
    } else if (!needsPriorConsent()) {
      // Fuera de Europa: analítica y publicidad activas sin banner; se desactivan desde "Configurar cookies".
      setPrefs(ALL);
      setGranted(ALL);
    } else {
      initialBannerTimer = setTimeout(() => setVisible(true), INITIAL_BANNER_DELAY_MS);
    }
    setMounted(true);

    const open = () => {
      const current = readConsent();
      setPrefs(current ?? (needsPriorConsent() ? NONE : ALL));
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, open);
    return () => {
      if (initialBannerTimer) clearTimeout(initialBannerTimer);
      window.removeEventListener(COOKIE_SETTINGS_EVENT, open);
    };
  }, []);

  function persist(next: Prefs) {
    const was = granted;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...next,
          version: POLICY_VERSION,
          ts: Date.now(),
        } satisfies StoredConsent)
      );
    } catch {
      /* sin almacenamiento: la elección no se recordará */
    }
    setVisible(false);
    setShowPrefs(false);

    // Si se retira un consentimiento ya activo, borramos sus cookies y recargamos
    // para detener el script (GA y Meta las fijan en el dominio raíz).
    const dropAnalytics = was.analytics && !next.analytics;
    const dropMarketing = was.marketing && !next.marketing;
    if (dropAnalytics || dropMarketing) {
      // Flag oficial de opt-out: sin él, gtag reescribe _ga_* antes de recargar.
      if (dropAnalytics) (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
      const root = window.location.hostname.replace(/^www\./, "");
      for (const name of document.cookie.split("; ").map((c) => c.split("=")[0])) {
        const isGa = name.startsWith("_ga");
        const isMeta = name === "_fbp" || name === "_fbc";
        if (!((dropAnalytics && isGa) || (dropMarketing && isMeta))) continue;
        document.cookie = `${name}=; max-age=0; path=/`;
        document.cookie = `${name}=; max-age=0; path=/; domain=.${root}`;
      }
      window.location.reload();
      return;
    }
    setGranted(next);
  }

  return (
    <>
      {granted.marketing && <MetaPixel />}
      {(granted.analytics || granted.marketing) && <ConversionEvents />}
      {granted.analytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-gtag" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {mounted && visible && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-desc"
          className="fixed inset-x-4 bottom-4 z-[1000] mx-auto w-auto max-w-md animate-slide-up sm:inset-x-auto sm:right-6 sm:bottom-6"
        >
          <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-card-hover">
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-crimson/8 text-crimson ring-1 ring-crimson/15 sm:h-10 sm:w-10">
                  <Cookie className="h-5 w-5" />
                </span>
                <h2
                  id="cookie-title"
                  className="font-display text-lg font-semibold text-ivory"
                >
                  {t.title}
                </h2>
              </div>

              <p
                id="cookie-desc"
                className="mt-2 text-xs leading-5 text-ivory-dim sm:mt-4 sm:text-sm sm:leading-relaxed"
              >
                {t.intro}{" "}
                <Link
                  href="/privacidad"
                  className="font-semibold text-crimson underline underline-offset-2 transition-colors hover:text-crimson-dark"
                >
                  {t.privacy}
                </Link>{" "}
                {t.and}{" "}
                <Link
                  href="/cookies"
                  className="font-semibold text-crimson underline underline-offset-2 transition-colors hover:text-crimson-dark"
                >
                  {t.cookies}
                </Link>
                .
              </p>

              {showPrefs && (
                <div className="mt-5 grid gap-3">
                  <CategoryRow
                    icon={<ShieldCheck className="h-4 w-4" />}
                    title={t.necessary[0]}
                    desc={t.necessary[1]}
                    locked={t.active}
                  />
                  <CategoryRow
                    icon={<BarChart3 className="h-4 w-4" />}
                    title={t.analytics[0]}
                    desc={t.analytics[1]}
                    toggleLabel={t.toggle}
                    checked={prefs.analytics}
                    onToggle={() => setPrefs((p) => ({ ...p, analytics: !p.analytics }))}
                  />
                  <CategoryRow
                    icon={<Megaphone className="h-4 w-4" />}
                    title={t.marketing[0]}
                    desc={t.marketing[1]}
                    toggleLabel={t.toggle}
                    checked={prefs.marketing}
                    onToggle={() => setPrefs((p) => ({ ...p, marketing: !p.marketing }))}
                  />
                </div>
              )}

              <div className="mt-3 flex items-center justify-between gap-3 sm:mt-6">
                {!showPrefs ? (
                  <button
                    type="button"
                    onClick={() => setShowPrefs(true)}
                    className="touch-manipulation py-2.5 text-sm font-semibold text-ivory-muted underline-offset-2 transition-colors hover:text-crimson hover:underline focus:outline-none focus:ring-2 focus:ring-crimson/30"
                  >
                    {t.preferences}
                  </button>
                ) : (
                  <span className="hidden sm:block" />
                )}

                <div className="flex flex-1 items-center gap-2 sm:flex-none sm:gap-3">
                  <button
                    type="button"
                    onClick={() => persist(NONE)}
                    className="touch-manipulation flex-1 rounded-xl border border-black/12 px-3 py-2.5 sm:px-5 text-sm font-semibold text-ivory transition-colors hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-crimson/30 sm:flex-none"
                  >
                    {t.reject}
                  </button>
                  {showPrefs ? (
                    <button
                      type="button"
                      onClick={() => persist(prefs)}
                      className="touch-manipulation flex-1 rounded-xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-crimson-light focus:outline-none focus:ring-2 focus:ring-crimson/40 sm:flex-none"
                    >
                      {t.save}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => persist(ALL)}
                      className="touch-manipulation flex-1 rounded-xl bg-crimson px-3 py-2.5 sm:px-6 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-crimson-light focus:outline-none focus:ring-2 focus:ring-crimson/40 sm:flex-none"
                    >
                      {t.accept}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CategoryRow({
  icon,
  title,
  desc,
  checked,
  locked,
  toggleLabel,
  onToggle,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  checked?: boolean;
  /** Texto de la etiqueta fija; si está, la categoría no se puede desactivar. */
  locked?: string;
  toggleLabel?: string;
  onToggle?: () => void;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-black/8 bg-dark-200/60 px-4 py-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-crimson/8 text-crimson">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-ivory">{title}</div>
        <div className="text-xs leading-relaxed text-ivory-muted">{desc}</div>
      </div>
      {locked ? (
        <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
          <Check className="h-3 w-3" /> {locked}
        </span>
      ) : (
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={`${toggleLabel} ${title}`}
          onClick={onToggle}
          className={`relative mt-1 inline-flex h-6 w-11 shrink-0 touch-manipulation items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-crimson/30 ${
            checked ? "bg-crimson" : "bg-black/15"
          }`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
              checked ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
      )}
    </div>
  );
}
