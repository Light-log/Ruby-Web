import { servicesCatalog, serviceSlugs } from "@/lib/services-catalog";
import { spainServices, spainServiceSlugs } from "@/lib/spain-campaign";
import { usServices, usServiceSlugs } from "@/lib/us-campaign";
import { blogPosts } from "@/lib/blog";
import { usBlogPosts } from "@/lib/us-blog";
import { SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const link = (path: string, title: string, description: string) =>
  `- [${title}](${SITE_URL}${path}): ${description}`;

/**
 * llms.txt (llmstxt.org) y versión Markdown de la portada: el middleware sirve
 * esto en `/` cuando un agente pide `Accept: text/markdown`. Se genera desde los
 * catálogos para no quedarse desfasado al añadir servicios o artículos.
 */
const markdown = `# ${site.legalName}

> Consultoría de desarrollo de software en remoto: software a medida, automatización de procesos, integraciones API y auditorías técnicas de seguridad para empresas de España, EE. UU. y Latinoamérica. Atendemos en español e inglés.

DEVRUBY LLC es una LLC de New Mexico (EE. UU.) que trabaja 100 % en remoto. Contacto: ${site.email} · agenda: ${SITE_URL}/agenda · WhatsApp: ${site.phone}.

## Servicios

${serviceSlugs.map((slug) => link(`/servicios/${slug}`, servicesCatalog[slug].title, servicesCatalog[slug].description)).join("\n")}

## España

${spainServiceSlugs.map((slug) => link(`/espana/${slug}`, spainServices[slug].title, spainServices[slug].description)).join("\n")}

## United States (English)

${usServiceSlugs.map((slug) => link(`/us/${slug}`, usServices[slug].title, usServices[slug].description)).join("\n")}

## Blog

${blogPosts.map((post) => link(`/blog/${post.slug}`, post.title, post.description)).join("\n")}
${usBlogPosts.map((post) => link(`/us/blog/${post.slug}`, post.title, post.description)).join("\n")}

## Empresa

${link("/proyectos", "Proyectos", "casos y productos publicados.")}
${link("/proceso", "Proceso", "cómo trabajamos, de la llamada inicial a la entrega.")}
${link("/nosotros", "Nosotros", "quiénes somos.")}
${link("/contacto", "Contacto", "formulario, correo y WhatsApp.")}

## Optional

${link("/sitemap.xml", "Sitemap", "todas las URL públicas.")}
${link("/aviso-legal", "Aviso legal y términos", "datos legales de DEVRUBY LLC.")}
${link("/privacidad", "Privacidad", "política de privacidad.")}
`;

export function GET() {
  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
