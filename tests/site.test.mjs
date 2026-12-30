import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

test("publishes DEVRUBY LLC public configuration", () => {
  const source = fs.readFileSync("lib/site.ts", "utf8");

  assert.match(source, /brand:\s*"DEVRUBY"/);
  assert.match(source, /legalName:\s*"DEVRUBY LLC"/);
  assert.match(source, /https:\/\/wa\.me\//);
});

test("booking configuration only accepts HTTPS URLs", () => {
  const source = fs.readFileSync("lib/site.ts", "utf8");

  assert.match(source, /url\.protocol === "https:"/);
  assert.match(source, /"https:\/\/cal\.com\/devruby\/30min"/);
  assert.match(source, /usBookingUrl: "https:\/\/cal\.com\/devruby\/discovery-call"/);
  assert.match(fs.readFileSync("components/sections/us-service-page.tsx", "utf8"), /href=\{`\/us\/contact\?origen=service-\$\{slug\}`\}/);
  assert.match(source, /return null/);
});

test("counter renders its final value before client animation", () => {
  const source = fs.readFileSync("components/animate/counter.tsx", "utf8");

  assert.match(source, /useState\(String\(value\)\)/);
});

test("agenda page provides booking and WhatsApp fallback", () => {
  const source = fs.readFileSync("app/agenda/page.tsx", "utf8");

  assert.match(source, /bookingUrl\(\)/);
  assert.match(source, /site\.whatsAppUrl/);
  assert.match(source, /data-track="booking"/);
  assert.match(source, /utm_campaign/);
  assert.match(source, /origen === "us"\) redirect\("\/us\/agenda"\)/);

  const us = fs.readFileSync("app/us/agenda/page.tsx", "utf8");
  assert.match(us, /site\.usBookingUrl\}\?utm_source=devruby\.org&utm_medium=organic&utm_campaign=us/);
  assert.match(us, /site\.usWhatsAppUrl/);
  assert.match(us, /data-track="booking"/);
  assert.match(us, /<Footer lang="en" \/>/);
});

test("primary CTAs link to the agenda route", () => {
  for (const file of ["navbar", "cta-section"]) {
    const source = fs.readFileSync(`components/sections/${file}.tsx`, "utf8");
    assert.match(source, /href(=|: )"\/agenda"/);
  }
});

test("Spain campaign publishes specific commercial routes", () => {
  const campaign = fs.readFileSync("lib/spain-campaign.ts", "utf8");
  const route = fs.readFileSync("app/espana/[service]/page.tsx", "utf8");
  const hub = fs.readFileSync("app/espana/page.tsx", "utf8");
  const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");

  for (const slug of [
    "desarrollo-software-a-medida",
    "automatizacion-de-procesos",
    "integracion-api-sistemas",
    "auditoria-seguridad-aplicaciones",
  ]) {
    assert.match(campaign, new RegExp(`"${slug}"`));
  }

  // El sitemap deriva las rutas de los catálogos en vez de repetir los slugs a
  // mano, así que el contrato que hay que sostener es la derivación: si se
  // añade un servicio al catálogo, entra en el sitemap sin tocar nada más.
  assert.match(sitemap, /spainServiceSlugs\.map\(\(slug\) => entry\(`\/espana\/\$\{slug\}`/);
  assert.match(sitemap, /usServiceSlugs\.map\(\(slug\) => entry\(`\/us\/\$\{slug\}`/);
  assert.match(sitemap, /serviceSlugs\.map\(\(slug\) => entry\(`\/servicios\/\$\{slug\}`/);
  assert.match(hub, /trabaja en remoto con empresas de España/);
  assert.match(route, /FAQPage/);
  assert.match(route, /areaServed/);
});

test("lead tracking runs only after analytics or advertising consent and records successful forms", () => {
  const banner = fs.readFileSync("components/ui/consent-banner.tsx", "utf8");
  const tracking = fs.readFileSync("components/analytics/conversion-events.tsx", "utf8");
  const contact = fs.readFileSync("components/sections/contact.tsx", "utf8");

  assert.match(banner, /\(granted\.analytics \|\| granted\.marketing\) && <ConversionEvents/);
  assert.match(banner, /granted\.marketing && <MetaPixel/);
  assert.match(tracking, /book_consultation/);
  assert.match(tracking, /contact_whatsapp/);
  assert.match(tracking, /generate_lead/);
  assert.match(contact, /LEAD_SUBMITTED_EVENT/);
});

test("Spain leads retain their campaign origin through booking and contact", () => {
  const agenda = fs.readFileSync("app/agenda/page.tsx", "utf8");
  const contact = fs.readFileSync("components/sections/contact.tsx", "utf8");
  const route = fs.readFileSync("app/api/contact/route.ts", "utf8");

  assert.match(agenda, /origen === "espana" \? "espana"/);
  assert.match(contact, /get\("origen"\)/);
  assert.match(route, /Nuevo contacto\$\{sourceLabel\}/);
  assert.match(route, /Origen:/);
});

test("U.S. campaign publishes English service pages and retains its origin", () => {
  const campaign = fs.readFileSync("lib/us-campaign.ts", "utf8");
  const hub = fs.readFileSync("app/us/page.tsx", "utf8");
  const route = fs.readFileSync("app/us/[service]/page.tsx", "utf8");
  const agenda = fs.readFileSync("app/agenda/page.tsx", "utf8");
  const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");
  const contactRoute = fs.readFileSync("app/api/contact/route.ts", "utf8");

  for (const slug of ["custom-internal-tools", "workflow-automation", "api-integration-services", "application-security-audit"]) {
    assert.match(campaign, new RegExp(`"${slug}"`));
  }
  // Cobertura en el sitemap por derivación desde el catálogo (ver el test de España).
  assert.match(sitemap, /usServiceSlugs\.map\(\(slug\) => entry\(`\/us\/\$\{slug\}`/);
  assert.match(hub, /U\.S\. company working remotely nationwide/);
  assert.match(route, /FAQPage/);
  assert.match(agenda, /"us"/);
  assert.match(contactRoute, /\[U\.S\.\]/);
});

test("contact emails do not retain visitor IP addresses", () => {
  const route = fs.readFileSync("app/api/contact/route.ts", "utf8");
  const privacy = fs.readFileSync("app/privacidad/page.tsx", "utf8");

  assert.doesNotMatch(route, /IP:\s*\$\{ip\}/);
  assert.match(privacy, /ni la incluimos en el correo de contacto/);
});

test("general sales pages avoid unsupported results and compliance claims", () => {
  const process = fs.readFileSync("app/proceso/page.tsx", "utf8");
  const services = fs.readFileSync("app/servicios/page.tsx", "utf8");
  const about = fs.readFileSync("app/nosotros/page.tsx", "utf8");

  assert.doesNotMatch(process, /Sin sorpresas ni retrasos|Calidad garantizada|4-8 semanas/);
  assert.doesNotMatch(services, /pentesting básico|Cumplimiento de normativas básicas/);
  assert.doesNotMatch(about, /hemos acompañado a startups/i);
});

test("service landing pages publish breadcrumb structured data", () => {
  const helper = fs.readFileSync("lib/structured-data.ts", "utf8");
  assert.match(helper, /"@type": "BreadcrumbList"/);

  for (const file of [
    "app/servicios/[slug]/page.tsx",
    "app/espana/[service]/page.tsx",
    "app/us/[service]/page.tsx",
  ]) {
    const source = fs.readFileSync(file, "utf8");
    assert.match(source, /breadcrumbList/);
  }
});

test("service landing pages expose matching visible breadcrumbs", () => {
  for (const file of [
    "components/sections/service-detail-page.tsx",
    "components/sections/spain-service-page.tsx",
    "components/sections/us-service-page.tsx",
  ]) {
    const source = fs.readFileSync(file, "utf8");
    assert.match(source, /aria-label="Breadcrumb"/);
  }
});

test("organization schema describes the focused commercial offer", () => {
  const layout = fs.readFileSync("app/layout.tsx", "utf8");

  assert.match(layout, /"Workflow Automation"/);
  assert.match(layout, /"API Integration Services"/);
  assert.doesNotMatch(layout, /"Inteligencia de Datos"/);
  assert.doesNotMatch(layout, /keywords:/);
});

test("U.S. routes expose English content language", () => {
  for (const file of ["app/us/page.tsx", "components/sections/us-service-page.tsx"]) {
    const source = fs.readFileSync(file, "utf8");
    assert.match(source, /lang="en-US"/);
  }
});

test("production assets use a path outside Hostinger's broken _next proxy rule", () => {
  const config = fs.readFileSync("next.config.mjs", "utf8");

  assert.match(config, /assetPrefix:\s*isDevelopment\s*\?\s*undefined\s*:\s*"\/devruby-assets"/);
});

test("slug guards reject prototype members instead of returning 500", () => {
  // `value in catalog` acierta sobre Object.prototype, así que /servicios/toString
  // pasaba el guard y reventaba el render con un 500 en lugar de devolver 404.
  for (const file of ["lib/services-catalog.ts", "lib/spain-campaign.ts", "lib/us-campaign.ts"]) {
    const source = fs.readFileSync(file, "utf8");
    assert.match(source, /Object\.hasOwn\(/);
    assert.doesNotMatch(source, /return value in \w+;/);
    assert.doesNotMatch(source, /=>\s*value in \w+;/);
  }
});

test("regional landing pages declare a reciprocal hreflang cluster", () => {
  const seo = fs.readFileSync("lib/seo.ts", "utf8");
  const espana = fs.readFileSync("app/espana/page.tsx", "utf8");
  const us = fs.readFileSync("app/us/page.tsx", "utf8");
  const espanaRoute = fs.readFileSync("app/espana/[service]/page.tsx", "utf8");
  const usRoute = fs.readFileSync("app/us/[service]/page.tsx", "utf8");

  assert.match(seo, /"es-ES":/);
  assert.match(seo, /"en-US":/);
  assert.match(seo, /"x-default":/);
  for (const source of [espana, espanaRoute]) assert.match(source, /spainAlternates\(/);
  for (const source of [us, usRoute]) assert.match(source, /usAlternates\(/);
});

test("social cards use a raster og:image, never SVG", () => {
  const seo = fs.readFileSync("lib/seo.ts", "utf8");
  assert.match(seo, /og-devruby\.jpg/);

  for (const file of [
    "app/contacto/page.tsx",
    "app/nosotros/page.tsx",
    "app/proceso/page.tsx",
    "app/proyectos/page.tsx",
    "app/servicios/page.tsx",
    "app/servicios/[slug]/page.tsx",
    "app/espana/page.tsx",
    "app/espana/[service]/page.tsx",
    "app/us/page.tsx",
    "app/us/[service]/page.tsx",
  ]) {
    const source = fs.readFileSync(file, "utf8");
    assert.match(source, /images: ogImages/);
    assert.doesNotMatch(source, /images: \[\{ url: "\/logo\.svg"/);
  }
});

test("sitemap lastmod tracks content, not build time", () => {
  const sitemap = fs.readFileSync("app/sitemap.ts", "utf8");

  assert.doesNotMatch(sitemap, /lastModified: new Date\(\)/);
  assert.match(sitemap, /CONTENT_UPDATED = new Date\("\d{4}-\d{2}-\d{2}"\)/);
  assert.match(sitemap, /entry\("\/privacidad"/);
});

test("blog posts have unique slugs, dates and links to real service pages", () => {
  const source = fs.readFileSync("lib/blog.ts", "utf8");
  const slugs = [...source.matchAll(/^\s{4}slug: "([a-z0-9-]+)",$/gm)].map((m) => m[1]);

  assert.ok(slugs.length >= 3, "at least three articles");
  assert.equal(new Set(slugs).size, slugs.length, "slugs are unique");
  assert.match(source, /publishedAt: "\d{4}-\d{2}-\d{2}"/);

  const hrefs = [...source.matchAll(/href: "(\/[^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href === "/agenda") continue;
    const [, area, slug] = href.split("/");
    if (area === "blog") {
      assert.ok(slugs.includes(slug), `${href} points to a real article`);
      continue;
    }
    const catalog = { espana: "lib/spain-campaign.ts", us: "lib/us-campaign.ts", servicios: "lib/services-catalog.ts" }[area];
    assert.ok(catalog, `unknown area in ${href}`);
    assert.match(fs.readFileSync(catalog, "utf8"), new RegExp(`"${slug}":`), `${href} points to a real page`);
  }
});

test("blog is reachable from navigation and sitemap", () => {
  assert.match(fs.readFileSync("components/sections/navbar.tsx", "utf8"), /href: "\/blog"/);
  assert.match(fs.readFileSync("components/sections/footer.tsx", "utf8"), /href: "\/blog"/);
  assert.match(fs.readFileSync("app/sitemap.ts", "utf8"), /\/blog\/\$\{post\.slug\}/);
});

test("www host redirects permanently to the canonical domain", () => {
  const source = fs.readFileSync("next.config.mjs", "utf8");
  assert.match(source, /type: "host", value: "www\.devruby\.org"/);
  assert.match(source, /destination: "https:\/\/devruby\.org\/:path\*"/);
  assert.match(source, /permanent: true/);
});

test("legal pages, form consent and keyboard-safe buttons", () => {
  const footer = fs.readFileSync("components/sections/footer.tsx", "utf8");
  const route = fs.readFileSync("app/api/contact/route.ts", "utf8");
  const legal = fs.readFileSync("app/aviso-legal/page.tsx", "utf8");

  for (const path of ["/privacidad", "/cookies", "/aviso-legal"]) {
    assert.match(footer, new RegExp(`href="${path}"`));
  }
  assert.match(legal, /id: "reembolsos"/);
  // El servidor exige el consentimiento y no filtra errores internos (nombres de variables SMTP).
  assert.match(route, /body\?\.consent !== true/);
  assert.doesNotMatch(route, /error: e\?\.message/);
  // Retirar el consentimiento desactiva GA y borra sus cookies (si no, gtag reescribe _ga_*).
  const banner = fs.readFileSync("components/ui/consent-banner.tsx", "utf8");
  assert.match(banner, /ga-disable-\$\{GA_ID\}/);
  assert.match(banner, /max-age=0; path=\/; domain=/);
  // Consentimiento previo en Europa (y si la zona es UTC o desconocida); fuera, analítica activa.
  const consentTz = eval(banner.match(/const CONSENT_TZ = (\/.+\/);/)[1]);
  for (const tz of ["Europe/Madrid", "Europe/London", "Atlantic/Canary", "Arctic/Longyearbyen", "Indian/Reunion", "UTC", "Etc/GMT"]) {
    assert.ok(consentTz.test(tz), tz);
  }
  for (const tz of ["America/New_York", "America/Caracas", "America/Mexico_City", "America/Bogota", "Asia/Tokyo"]) {
    assert.ok(!consentTz.test(tz), tz);
  }

  // Un <Button> dentro de un enlace debe renderizarse como span: nada de controles anidados.
  const files = fs.readdirSync("app", { recursive: true }).map((f) => `app/${f}`)
    .concat(fs.readdirSync("components", { recursive: true }).map((f) => `components/${f}`))
    .filter((f) => f.endsWith(".tsx"));
  for (const f of files) {
    assert.doesNotMatch(fs.readFileSync(f, "utf8"), /<(Link|a)\b[^>]*>\s*<Button(?! as="span")/, f);
  }
});

test("launch checklist: 404, favicon, HSTS, WhatsApp and light images", () => {
  assert.match(fs.readFileSync("app/not-found.tsx", "utf8"), /Esta página no existe/);
  for (const icon of ["app/favicon.ico", "app/icon.png", "app/apple-icon.png"]) assert.ok(fs.existsSync(icon), icon);
  assert.match(fs.readFileSync("next.config.mjs", "utf8"), /Strict-Transport-Security/);
  assert.match(fs.readFileSync("app/layout.tsx", "utf8"), /<WhatsAppButton \/>/);

  // Toda imagen de public/ referenciada desde el código debe existir y pesar menos de 300 KB.
  const sources = ["app", "components", "lib"].flatMap((dir) =>
    fs.readdirSync(dir, { recursive: true }).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(`${dir}/${f}`, "utf8")),
  ).join("\n");
  const images = new Set([...sources.matchAll(/"(\/[\w./-]+\.(?:png|jpe?g|webp|svg))"/g)].map((m) => m[1]));
  assert.ok(images.size > 5);
  for (const image of images) {
    const { size } = fs.statSync(`public${image}`);
    assert.ok(size < 300 * 1024, `${image} pesa ${Math.round(size / 1024)} KB`);
  }
});

test("SEO titles fit in Google's ~60-character limit with the « | DEVRUBY» suffix", () => {
  // Los catálogos usan `title` solo para <title>; el H1 sale de `headline`.
  for (const file of ["lib/us-campaign.ts", "lib/spain-campaign.ts", "lib/services-catalog.ts"]) {
    for (const [, title] of fs.readFileSync(file, "utf8").matchAll(/^\s{4}title: "([^"]+)"/gm)) {
      assert.ok(title.length <= 50, `${file}: "${title}" (${title.length})`);
    }
  }
  // En el blog `title` es el H1: si pasa de 50, el artículo necesita `seoTitle`.
  const blog = fs.readFileSync("lib/blog.ts", "utf8") + fs.readFileSync("lib/us-blog.ts", "utf8");
  for (const [, title, seo] of blog.matchAll(/^\s{4}title: "([^"]+)",\n(?:\s{4}seoTitle: "([^"]+)",)?/gm)) {
    assert.ok((seo ?? title).length <= 50, `blog: "${seo ?? title}"`);
  }
  for (const [, desc] of blog.matchAll(/description:\s*"([^"]+)"/g)) assert.ok(desc.length <= 160, desc);
  assert.match(fs.readFileSync("components/sections/blog-views.tsx", "utf8"), /post\.seoTitle \?\? post\.title/);
});

test("U.S. hub links the Rails and AI automation pages", () => {
  const hub = fs.readFileSync("app/us/page.tsx", "utf8");
  for (const slug of ["ruby-on-rails-consulting", "ai-workflow-automation"]) {
    assert.match(fs.readFileSync("lib/us-campaign.ts", "utf8"), new RegExp(`"${slug}":`));
    assert.match(hub, new RegExp(`"${slug}"`));
  }
});

test("home has no blocking intro and the cookie banner does not wait for one", () => {
  assert.doesNotMatch(fs.readFileSync("app/page.tsx", "utf8"), /ArcRevealHero/);
  // Antes el banner esperaba al evento de fin de la intro: sin intro no saldría nunca.
  const banner = fs.readFileSync("components/ui/consent-banner.tsx", "utf8");
  assert.doesNotMatch(banner, /HERO_INTRO|ruby-hero-intro/);
  assert.match(banner, /setTimeout\(\(\) => setVisible\(true\), INITIAL_BANNER_DELAY_MS\)/);
});

test("U.S. blog reuses the shared views, is in English and links to real pages", () => {
  const data = fs.readFileSync("lib/us-blog.ts", "utf8");
  assert.match(data, /basePath: "\/us\/blog"/);
  assert.match(data, /locale: "en-US"/);
  const campaign = fs.readFileSync("lib/us-campaign.ts", "utf8");
  for (const [, href] of data.matchAll(/href: "(\/us\/[a-z0-9-]+)"/g)) {
    const name = href.split("/")[2];
    // Página de servicio de la campaña o página propia (Expiry Check, fin de vida…).
    assert.ok(campaign.includes(`"${name}":`) || fs.existsSync(`app/us/${name}/page.tsx`), href);
  }
  assert.match(fs.readFileSync("app/sitemap.ts", "utf8"), /\/us\/blog\/\$\{post\.slug\}/);
  assert.match(fs.readFileSync("app/us/page.tsx", "utf8"), /href="\/us\/blog"/);
  for (const route of ["app/blog/page.tsx", "app/us/blog/page.tsx"]) {
    assert.match(fs.readFileSync(route, "utf8"), /BlogIndexView/);
  }
});

test("U.S. primary CTAs route to async written contact instead of live video calls", () => {
  assert.match(fs.readFileSync("components/sections/navbar.tsx", "utf8"), /href: "\/us\/contact"/);
  assert.match(fs.readFileSync("components/sections/footer.tsx", "utf8"), /href: "\/us\/contact"/);
  assert.match(fs.readFileSync("lib/us-blog.ts", "utf8"), /agendaHref: "\/us\/contact"/);
  assert.match(fs.readFileSync("lib/us-blog.ts", "utf8"), /href: `\/us\/contact\?origen=blog-\$\{post\.slug\}`/);
  assert.match(fs.readFileSync("app/us/page.tsx", "utf8"), /href="\/us\/contact"/);
  assert.match(fs.readFileSync("app/us/agenda/page.tsx", "utf8"), /href="\/us\/contact\?origen=agenda"/);
});

test("agent-ready: content signals, llms.txt, markdown negotiation and schema graph", () => {
  assert.match(fs.readFileSync("public/robots.txt", "utf8"), /^Content-Signal: search=yes, ai-input=yes, ai-train=no$/m);
  assert.match(fs.readFileSync("app/llms.txt/route.ts", "utf8"), /text\/markdown/);
  const middleware = fs.readFileSync("middleware.ts", "utf8");
  assert.match(middleware, /text\/markdown/);
  assert.match(middleware, /\/llms\.txt/);
  const config = fs.readFileSync("next.config.mjs", "utf8");
  assert.match(config, /rel="alternate"; type="text\/markdown"/);
  assert.match(middleware, /Vary", "Accept"/);
  const layout = fs.readFileSync("app/layout.tsx", "utf8");
  for (const type of ["Organization", "WebSite", "ProfessionalService", "OfferCatalog"]) {
    assert.match(layout, new RegExp(`"@type": "${type}"`));
  }
});

test("agent-ready: MCP server card points at a real read-only MCP endpoint", () => {
  const card = JSON.parse(fs.readFileSync("public/.well-known/mcp/server-card.json", "utf8"));
  assert.equal(card.serverInfo.name, "devruby");
  assert.ok(card.serverInfo.version);
  assert.equal(card.transport.endpoint, "https://devruby.org/mcp");
  assert.deepEqual(Object.keys(card.capabilities), ["tools"]);
  const route = fs.readFileSync("app/mcp/route.ts", "utf8");
  for (const method of ["initialize", "tools/list", "tools/call", "ping"]) assert.match(route, new RegExp(`"${method}"`));
  assert.match(fs.readFileSync("app/llms.txt/route.ts", "utf8"), /@\/lib\/llms/);
});

/** Textos de app, components y lib (fuente), para reglas que valen en todo el sitio. */
function sources() {
  return ["app", "components", "lib"].flatMap((dir) =>
    fs.readdirSync(dir, { recursive: true })
      .filter((f) => /\.tsx?$/.test(f))
      .map((f) => [`${dir}/${f}`, fs.readFileSync(`${dir}/${f}`, "utf8")])
  );
}

test("brand: one legal name, no angle quotes, no promises we cannot staff", () => {
  for (const [file, text] of sources()) {
    assert.doesNotMatch(text, /[«»]/, file);
    assert.doesNotMatch(text, /24\/7/, file);
    assert.doesNotMatch(text, /consultoraruby@/, file);
    // "Consultora Ruby" solo como nombre anterior de DEVRUBY LLC.
    assert.doesNotMatch(text.replaceAll("antes Consultora Ruby", ""), /Consultora\s+Ruby/, file);
  }
  const layout = fs.readFileSync("app/layout.tsx", "utf8");
  for (const url of ["linkedin.com/company/devruby", "clutch.co/profile/devruby", "instagram.com/devruby.llc"]) assert.ok(layout.includes(url), url);
});

test("every response carries the basic security headers", async () => {
  const { default: config } = await import("../next.config.mjs");
  const all = (await config.headers()).find((h) => h.source === "/:path*").headers;
  const value = (key) => all.find((h) => h.key === key)?.value;
  assert.equal(value("X-Content-Type-Options"), "nosniff");
  assert.equal(value("X-Frame-Options"), "SAMEORIGIN");
  assert.equal(value("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.match(value("Strict-Transport-Security"), /max-age=31536000/);
});

test("the inventory template page no longer advertises the closed download", () => {
  for (const file of ["app/recursos/plantilla-inventario/page.tsx", "components/tools/descarga-plantilla.tsx"]) {
    assert.doesNotMatch(fs.readFileSync(file, "utf8"), /25\/10|Descargar ahora|cuenta atrás/i, file);
  }
});

test("scrollable tables are reachable with the keyboard", () => {
  for (const [file, text] of sources()) {
    for (const [tag] of text.matchAll(/<\w+[^>]*overflow-x-auto[^>]*>/g)) assert.match(tag, /tabIndex=\{0\}/, `${file}: ${tag}`);
  }
});

test("cookie banner speaks English on the English pages", () => {
  const banner = fs.readFileSync("components/ui/consent-banner.tsx", "utf8");
  assert.match(banner, /usePathname/);
  for (const text of ["Your privacy matters", "Accept", "Reject"]) assert.ok(banner.includes(text), text);
});
