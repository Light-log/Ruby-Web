# DEVRUBY LLC

La marca pública es DEVRUBY y la entidad legal es DEVRUBY LLC. El sitio se orienta a aplicaciones web, APIs, sistemas internos y auditorías técnicas para empresas.

## Conversión

- Cal.com (desde el 15/10/2026, sustituye a Calendly): `https://cal.com/devruby/30min` (ES, valor por defecto)
  y `https://cal.com/devruby/discovery-call` (EN, rutas `/us` y `/agenda?origen=us`), cuenta david@devruby.org
- Variable local: `NEXT_PUBLIC_BOOKING_URL`
- Ruta principal: `/agenda`
- Alternativa de contacto: WhatsApp y formulario.

## Confianza

No usar testimonios, calificaciones, número de clientes, porcentajes de ahorro o garantías hasta que exista evidencia verificable. Se mantiene el compromiso explícito de respuesta en menos de 24 horas hábiles y soporte 24/7 post-entrega.

## Visual

Paleta: azul noche `#1A1A2E`, marfil `#F5F1EC`, carmesí `#C41E3A` y lavanda `#7C5CBF`.

El hero mantiene su composición original con `GLSLHills`; se descartaron las
imágenes generadas en el hero y CTA porque reducían el contraste. Los assets
generados se conservan como alternativas no activas. Las siguientes mejoras
visuales deben concentrarse en las imágenes de casos de proyecto, sin alterar
logotipos ni interfaces de los productos.

La portada de RubyQ fue refinada de forma no destructiva como
`public/RubyQ-refined.png` y está activa en las dos vistas de portafolio. Se
retiraron contadores y métricas de proyectos sin evidencia verificable. El
servidor local se reinició tras regenerar la caché `.next` y responde en el
puerto 3000.

## Despliegue

El commit `67aac99` está enviado a `origin/main`: fija Calendly en el código,
elimina métricas internas obsoletas y añade `public/og-devruby.png` (1200×630)
para redes sociales. El dominio público seguía sirviendo la versión anterior
de Consultora Ruby tras el push; falta identificar o esperar su integración de
despliegue.

## Siguiente fase

La campaña SEO de España se estructura en `/espana` y cuatro páginas específicas: software a medida, automatización de procesos, integraciones API y auditoría de seguridad de aplicaciones. No usar redirecciones por IP ni simular una oficina española; DEVRUBY LLC presta el servicio en remoto.

Las CTA de la campaña llevan agenda/WhatsApp y los eventos de intención se miden solo tras consentimiento de analítica. Antes de anunciarse en la UE, revisar legalmente los proveedores reales y transferencias internacionales indicados en `docs/campana-espana-operacion.md`.

La campaña fue comprobada en producción: sus cinco rutas responden 200, aparecen en sitemap y exponen canonical, schema y CTA. El commit `6302b0b` añade atribución de origen para que los contactos españoles lleguen identificados al correo y Calendly conserve UTM de campaña.

La campaña de EE. UU. está activa: `/us` y sus cuatro rutas de servicio en inglés responden HTTP 200. Incluyen schema, sitemap, CTA y origen `us`.

La evidencia comercial autorizada incluye Lazo (publicada en Google Play y App Store) y Maintenance Check. Lazo se presenta como producto móvil con cuentas vinculadas, actividades diarias y notificaciones. Maintenance Check se describe con precisión como una aplicación Windows para alertas y registro de mantenimiento, conectada a un panel web para equipos, actividad QR, personal y empresa. No publicar capturas ni datos internos de clínicas, empleados, números de serie o actividad sin anonimización y autorización específica.

## Dependencias y seguridad — 2026-07-30

Se cerraron las 18 vulnerabilidades reportadas (1 crítica, 11 altas, 6
moderadas) más 2 que aparecieron durante la actualización. `npm audit` queda en
cero.

Next 14.2.35 estaba EOL para esos avisos: no había parche en la línea 14.x, así
que se subió a **Next 15.5.22**, el salto mínimo que cubre los 21 avisos de Next
(el más exigente pedía 15.5.21). Eso obliga a **React 19**, y a la API async de
`params`/`searchParams` en `app/espana/[service]`, `app/us/[service]` y
`app/agenda`. Se mantuvo `framer-motion@11`, que ya declara compatibilidad con
React 19; no se subió a Next 16 para conservar `next lint` y evitar la migración
a eslint 9 flat config.

`nodemailer` subió de 7 a **9.0.3** (major). El uso en `app/api/contact/route.ts`
es mínimo —`createTransport` + `sendMail`— y se verificó que sigue funcionando.
`@types/nodemailer` se quedó en 8.0.1 porque no existe la línea 9.x todavía.

Hay tres `overrides` en `package.json` y conviene no borrarlos sin revisar:

- `brace-expansion: ^5.0.8` — CVE-2026-14257 solo tiene parche en la 5.x; las
  líneas 1.x y 2.x que arrastra la cadena de eslint no lo reciben.
- `postcss: $postcss` — Next vendorizaba su propio postcss 8.4.31; el override
  lo fuerza al 8.5.25 de la dependencia directa.
- `sharp: ^0.35.3` — Next 15 pasa a depender de sharp (Next 14 no lo hacía) y la
  0.34.x hereda CVEs de libvips. El sitio usa `images: { unoptimized: true }`,
  así que sharp no se ejecuta, pero se fija igual.

El lockfile venía desincronizado del parcheo anterior (`npm ci` fallaba por
`nanoid`); se regeneró completo.

**Actualización 2026-08-19:** aparecieron 3 avisos altos nuevos
(`brace-expansion` 5.0.8, `js-yaml` 4.3.0, `nanoid` 3.3.16) y se cerraron sin
cambios mayores; el override de `brace-expansion` pasa a `^5.0.9`, se añade uno
para `js-yaml` en `^4.3.1` y `postcss` sube a `^8.5.26`. `npm audit` vuelve a
cero. Los overrides son ahora cuatro y conviene revisarlos, no borrarlos.

**Actualización 2026-09-14:** el build de Hostinger reportaba 4 avisos nuevos
(1 crítico, 3 altos), todos posteriores a la ronda del 19-ago:

| Paquete | Estaba | Aviso | Ahora |
| --- | --- | --- | --- |
| `next` | 15.5.22 | GHSA-p293-qw3h-jr36 y GHSA-2xp9-vwfh-vxw4, RCE sin autenticación (Windows y AVIF en Image Optimization) | 15.5.25 |
| `nodemailer` | 9.0.3 | GHSA-8m3c-c648-2xjj, GHSA-wmmp-3585-3rmp, GHSA-cc9r-2j5m-2m83, GHSA-2x7j-588g-ccc2: bypass de dominio de destino y DoS en `addressparser` | 9.1.1 |
| `sharp` (override) | 0.35.3 | GHSA-rgj7-g3m4-5g8c, libheif | 0.35.4 |
| `js-yaml` (override) | 4.3.1 | GHSA-2883-xcg3-v3hh, CPU sin límite con merge keys vacíos | 4.3.2 |

Se mantuvo la línea 15.x de Next (`eslint-config-next` acompaña a 15.5.25) y la
9.x de nodemailer; ninguno de los dos saltos de major era necesario. `npm audit`
vuelve a cero también con `--omit=dev`. Verificado con `tsc` limpio, 20/20
tests, `next build` con 33 rutas y `npm ci --dry-run`.

**30/12/2026:** el formulario envía por la Mail API de Hostinger (`lib/mail.ts`) con `MAIL_API_TOKEN` y `CONTACT_TO`; ya no usa
SMTP ni `nodemailer`, así que cambiar la clave de soporte@ no lo rompe. La API no admite Reply-To: se responde desde el enlace del aviso.
Se quitaron `eslint` y `eslint-config-next` (nunca tuvieron configuración y traían 13 avisos). `npm audit` completo: 0.

Verificación tras la actualización: `tsc --noEmit` limpio, `next build` genera
las 25 rutas, los 11 tests de `tests/site.test.mjs` pasan, y con el servidor de
producción las 10 rutas comprobadas responden 200, un slug inexistente da 404 y
`/agenda?origen=espana` conserva el `utm_campaign`.

## Search Console — 2026-07-28

El sitemap se reenvió correctamente. Google registraba 136 impresiones, 7 clics y posición media 25,6 en los últimos tres meses; la portada concentraba casi todo el tráfico. `/espana` y `/us` aparecen como “descubierta: actualmente sin indexar”, por lo que se enviaron solicitudes de indexación. Esperar el siguiente rastreo antes de evaluar cambios; no crear más páginas solo por este primer conjunto de datos.

## Espaciado inicial — 2026-08-03

Los heroes de las rutas comerciales comienzan con `pt-3` (12 px) bajo el `Navbar` sticky, conservando su padding inferior. La portada mantiene la misma regla y su chip inicial no usa `FadeIn`, porque la traslación inicial de 18 px de esa animación desplazaba visualmente el primer elemento hasta 30 px bajo la barra. La comprobación visual en escritorio, tablet y móvil confirmó el offset de 12 px, incluido con el menú móvil abierto y cerrado.

## SEO, copy y SEM — 2026-08-03

Se reforzaron las rutas de servicio globales, España y EE. UU. con breadcrumbs
visibles y JSON-LD `BreadcrumbList` compartido, manteniendo `Service` y
`FAQPage` alineados con el contenido visible. El schema de organización se
concentró en software a medida, automatización, integraciones API y auditorías
de seguridad; se retiró la lista `keywords` genérica. Las rutas de EE. UU.
ahora declaran su contenido `en-US` dentro de la página.

Los paquetes operativos de búsqueda de España y EE. UU. quedaron documentados
en `docs/campana-espana-operacion.md`, `docs/campana-us-operacion.md` y
`docs/sem-launch-checklist.md`: grupos por intención, keywords iniciales,
negativas, activos RSA y UTMs. No se creó ni activó ninguna campaña de Ads:
faltan acceso autorizado a la cuenta, titular de facturación, límite diario y
prueba de conversiones tras consentimiento.

El usuario confirmó que la adquisición de pago activa es **Google Ads Search**.
La estructura publicada debe respetar las campañas/grupos, negativas, URLs y
controles de medición documentados; no se verificó ni modificó la cuenta desde
este entorno.

Verificación local: `node --test tests/site.test.mjs`, `npx tsc --noEmit` y
`npm run build` completados correctamente. No se añadieron `hreflang` entre
España y EE. UU. porque no son equivalentes directos de idioma/mercado.

## Cumplimiento y accesibilidad — 2026-09-25

Checklist legal/UX aplicada (19 puntos): páginas `/privacidad` (reescrita, con
proveedores, transferencias y conservación), `/cookies` (tabla de cookies) y
`/aviso-legal` (titular, marcas de terceros, contratación, `#reembolsos` "según
contrato", soporte 24/7 según plan). Las tres usan `components/sections/legal-page.tsx`
y están en footer y sitemap. Los datos registrales viven en `site.registry`
(`lib/site.ts`), tomados de `~/Descargas/Docs/Empresa_LLC/Ficha_Identificacion_DEVRUBY_LLC.pdf`:
LLC de Nuevo México, NM SOS Business ID 0008118174. El EIN no se publica a propósito.

Contraste: `crimson.light` → `#D21F3D` y `lavender` → `#6E4FB0` (≥4,5:1), y los
placeholders sin opacidad. Teclado: `<Button as="span">` dentro de enlaces (había
37 controles anidados) y `:focus-visible` global. Formulario: campos opcionales
etiquetados, `maxLength`, consentimiento exigido también en servidor y registrado
en el correo, y error SMTP genérico (el detalle solo va al log).

Revisión legal 2026-09-25 (segunda pasada): la privacidad cubre ya el art. 13 RGPD
(obligatoriedad de datos, decisiones automatizadas, menores, tratamiento desde
EE. UU./Venezuela y Unsplash como tercero, que recibe la IP al servir fotos de
servicios). Al retirar el consentimiento, `consent-banner.tsx` activa
`ga-disable-<ID>` y borra `_ga*`; se comprobó en el navegador. El "soporte 24/7"
se matiza como "según plan contratado", porque el contrato real excluye el
mantenimiento posterior a la entrega salvo adenda.

## Checklist de lanzamiento (20 puntos) — 2026-10-03

Auditoría contra la lista "20 cosas antes de lanzar tu web". Cerrado en código:
404 propia en español (`app/not-found.tsx`); favicon por convención de Next
(`app/favicon.ico`, `icon.png`, `apple-icon.png`) en lugar de `logo.svg`, que
pesaba 290 KB por llevar un PNG en base64 (el logo visible usa ahora
`public/logo-mark.webp`, 28 KB); RubyQ y Altum en WebP; og-image en JPG (84 KB;
WhatsApp no muestra previews pesadas); botón flotante de WhatsApp
(`components/ui/whatsapp-button.tsx`, bajo el banner de cookies); HSTS sin
`includeSubDomains`; orden de encabezados del footer.

Velocidad: three.js sale del bundle inicial (`next/dynamic`, First Load de `/`
394 → 248 KB), el párrafo LCP del hero ya no anima desde opacity 0, el shader se
pausa fuera de pantalla y, sin WebGL, la página ya no revienta. Lighthouse
móvil local sin WebGL: 61 (antes 35 en producción). Con WebGL, Lighthouse en
esta máquina emula la GPU por CPU y no es representativo. El intro de saludos
(`ArcRevealHero`, ~7,7 s en la primera visita) y el loader del hero se
eliminaron el 03/10 por decisión de Dav; el banner de cookies ya no espera al
evento de fin de intro (test de regresión en `tests/site.test.mjs`).

Los PNG generados que no se usan siguen en `public/` a propósito (alternativas
no activas, ver "Visual"); no afectan a la carga. El test "launch checklist"
de `tests/site.test.mjs` falla si una imagen referenciada pasa de 300 KB.

## SEO: palabras clave y títulos — 2026-10-03

Fuente: Search Console (`sc-domain:devruby.org`, 16 meses: 395 impresiones, 20
clics, posición 24, 32 páginas indexadas) + autocompletado de Google es-ES,
es-VE, es-MX y en-US. La consulta con más impresiones es «ruby development
consulting» (40): Google asocia «DEVRUBY» con Ruby/Rails. Dav confirmó que se
ofrece Rails → `/us/ruby-on-rails-consulting` y «Ruby on Rails» en el stack de
la portada. Tendencia fuerte: «automatización de procesos con IA» →
`/us/ai-workflow-automation` y el artículo `/blog/automatizacion-de-procesos-con-ia`.

Títulos: los catálogos (`lib/*-campaign.ts`, `lib/services-catalog.ts`) usan
`title` solo para `<title>` (el H1 es `headline`); en el blog el H1 es `title`
y el `<title>` sale de `seoTitle`. Límite 50 car. + « | DEVRUBY», vigilado por
test. Dirección: solo remoto; el schema usa la ciudad de la LLC (Albuquerque,
NM) sin calle, coherente con el aviso legal y una ficha de Google de zona de
servicio.

Con poca demanda según autocompletado: «custom internal tools», «integración
de sistemas erp crm», «auditoría de seguridad de aplicaciones» (se prefirió
«auditoría de seguridad web»). «Traspaso gestoría» se busca para vehículos.

## Google Analytics 4 — 2026-10-03

La cuenta GA anterior (`G-SEZY0Q1JSN`) se perdió. Nueva propiedad **DEVRUBY Web**
(`p557276085`) en la cuenta DEVRUBY (`a410599147`, Google de Dav), flujo web
`https://devruby.org` (ID 16030031447), **ID de medición `G-8N39T9ZRQD`** en
`components/ui/consent-banner.tsx` y en la tabla de `/cookies`. Hora de Venezuela,
USD, retención de eventos y de usuario a 14 meses (lo que promete `/privacidad`),
medición mejorada activa y vinculada a Search Console (`sc-domain:devruby.org`).
La propiedad «RDX Web» de la misma cuenta es de `rdx.devruby.org`: no tocar.

## Diagnóstico de tráfico y blog — 2026-10-03

Por qué entra poca gente (Search Console): 9 enlaces externos de 3 sitios
(autoridad casi nula), páginas comerciales en posición 39–76, la marca rankea
bien pero se busca poco, y el blog ya posiciona mejor que los servicios
(posiciones 4,1 y 7,5). Estrategia: artículos long-tail con demanda comprobada
en el autocompletado + enlaces (Google Business, Clutch, GoodFirms, DesignRush,
LinkedIn, fichas de Lazo en las tiendas).

Blog: `components/sections/blog-views.tsx` es la plantilla común de `/blog`
(`lib/blog.ts`, es-ES) y `/us/blog` (`lib/us-blog.ts`, en-US); cada uno aporta
su `BlogCopy`. Publicados el 03/10: make-vs-n8n-vs-zapier, chatbot-ia-whatsapp-empresas,
automatizar-facturas-con-ia, automatizar-conciliacion-bancaria y, en inglés,
rails-7-to-8-upgrade-guide y ai-automation-for-small-businesses. Hechos
comprobados ese día: veto de Meta a chatbots de IA de propósito general en la
API de WhatsApp desde el 15/01/2026; Verifactu aplazado a 01/01/2027 (IS) y
01/07/2027 (resto) por el RDL 15/2025. Revisar si cambian. Ruby/Rails figura en
`/servicios/desarrollo-de-software` (FAQ y capacidades) y en `/nosotros`.

## Blog: tanda del 04/10 e indexación

Publicados `/blog/whatsapp-business-api-como-funciona`, `/blog/automatizacion-procesos-administrativos-ejemplos`
y `/us/blog/rails-8-0-to-8-1-upgrade` (hechos de Rails 8.1 tomados de sus release notes oficiales; tarifas
de WhatsApp sin cifras, solo el modelo por mensaje). El 03/10 se pidió indexación en Search Console de las
10 URLs nuevas anteriores (Rails, IA, /us/blog y los 6 artículos): todas «Se ha solicitado la indexación».
Ritmo objetivo: 1 artículo cada 2 semanas con demanda comprobada en autocompletado.

## Revisión de avances — 2026-10-07

- Search Console, últimos 7 días (datos hasta el 04/10): 60 impresiones, 0 clics, posición media 41.
  Las páginas nuevas ya salen para sus consultas objetivo: `/us/ruby-on-rails-consulting` (20 impr.,
  «ruby on rails consulting/company/consultant», pos. 50–87), `/blog/automatizar-facturas-con-ia`
  («automatizar facturas», pos. 50), guía Rails 7→8 («rails 8», pos. 15), WhatsApp API (pos. 16),
  conciliación (pos. 2,5 en «conciliación de pago»). 13/13 URLs nuevas con indexación solicitada.
- GA4: 2 sesiones en 28 días, ambas pruebas internas. Solo mide a quien acepta cookies; con este
  volumen la métrica útil es Search Console. Eventos clave: `book_consultation`, `contact_whatsapp`.
- Google Business sin verificar; Clutch y DesignRush en revisión; GoodFirms bloqueado.
- Herramienta global `gsc-indexar` (skill `herramientas`) para pedir indexación por lotes.

## Clúster de Ruby on Rails — 2026-10-07

Cuatro guías nuevas en `/us/blog` con demanda comprobada: rails-6-to-7-upgrade-guide,
solid-queue-vs-sidekiq, rails-n-plus-one-queries y rails-8-authentication-vs-devise (hechos de las
guías oficiales de Rails y del README de Solid Queue). Ya son 6 guías de Rails. Las páginas de servicio
de EE. UU. muestran «Related guides» derivadas de `related` de cada post (sin lista paralela).

## Marketing fuera del repo — 2026-10-08

Por decisión de Dav, todo lo de redes sociales, calendarios, fichas de directorios, textos de backlinks,
recursos de marca y plantillas de contenido vive en `~/Repos-Utilitarios/Ruby-Sociales-y-Marketing`
(repo git local propio). Este repo solo guarda la web. Los artículos del blog sí se publican aquí
(`lib/blog.ts`, `lib/us-blog.ts`): el de cada semana se prepara en una rama `contenido/semana-NN`
y se fusiona en `main` el lunes de publicación.
Contexto y próximos pasos de marketing: `PROJECT_CONTEXT.md` y `NEXT_STEPS.md` de esa carpeta.

## RDX en el portafolio — 2026-10-12

«ODAV (Odoo VE)» se sustituyó por **RDX** (primera tarjeta en la portada y en `/proyectos`, commit `407085d`): imagen `public/RDX.webp` (captura de la portada pública de rdx.devruby.org, sin datos de clientes), funciones vigentes de la 19.0.4.0.0 y enlace a `https://rdx.devruby.org`. Se retiró «Distribución homologada» e «Integración con bancos» (no verificables). Hostinger despliega solo tras el push (~3 min). `public/odoo.jpg` queda sin uso.
