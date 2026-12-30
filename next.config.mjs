const isDevelopment = process.env.NODE_ENV === "development";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger currently intercepts `/_next/*` and returns 404 before the
  // Next.js runtime can serve the compiled assets. Next 15 serves this prefix
  // itself, while the outer `/devruby-assets` route reaches the Node app.
  assetPrefix: isDevelopment ? undefined : "/devruby-assets",
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // Search Console indexaba duplicados bajo `www.devruby.org/...` porque el
        // host `www` (CNAME al CDN de Hostinger) servía la misma app sin
        // redirigir. Una 301 al dominio canónico consolida las señales.
        source: "/:path*",
        has: [{ type: "host", value: "www.devruby.org" }],
        destination: "https://devruby.org/:path*",
        permanent: true,
      },
      {
        // Los términos viven en /aviso-legal ("Aviso legal y términos"); las rutas
        // habituales que prueban verificadores (Apple, pasarelas) no deben dar 404.
        source: "/:slug(terminos|terminos-y-condiciones|terms|terms-of-service|tos)",
        destination: "/aviso-legal",
        permanent: true,
      },
      {
        // Enlaces antiguos de la campaña de EE. UU.: el contacto en inglés vive en /us/contact.
        source: "/contacto",
        has: [{ type: "query", key: "origen", value: "us" }],
        destination: "/us/contact",
        permanent: false,
      },
      {
        // El artículo conjunto Rails + Linux del 5/11 se partió en dos.
        source: "/blog/parche-rails-active-storage-y-linux-tcp-noviembre-2026",
        destination: "/blog/rails-active-storage-imagemagick-ghsa-f3w6-w445-fwh9",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Next 15 envía `s-maxage=31536000` en las páginas prerenderizadas y el
        // CDN de Hostinger lo respeta durante un año: tras cada despliegue el
        // HTML cacheado sigue apuntando a hashes de chunks que ya no existen y
        // el navegador revienta con ChunkLoadError. Los assets con hash
        // (`/devruby-assets/_next/static/*`) sí pueden seguir siendo inmutables.
        source: "/((?!_next/|devruby-assets/).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // RFC 8288: anuncia a los agentes la versión Markdown (llms.txt) de la portada.
        source: "/",
        headers: [
          { key: "Link", value: '</llms.txt>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/markdown"' },
        ],
      },
      {
        // Sin MIME sniffing, sin incrustar en otras webs y sin filtrar rutas al salir.
        // HSTS solo para el dominio raíz: `includeSubDomains` obligaría a HTTPS
        // en subdominios de Hostinger que no controlamos desde aquí.
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
