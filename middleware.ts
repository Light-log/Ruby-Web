import { NextResponse, type NextRequest } from "next/server";

/**
 * Agentes que piden `Accept: text/markdown` en la portada reciben /llms.txt
 * (Markdown) en vez del HTML. `private, no-store` para que el CDN de Hostinger
 * nunca guarde esta variante y se la sirva a un navegador.
 */
export function middleware(request: NextRequest) {
  if (!request.headers.get("accept")?.includes("text/markdown")) return NextResponse.next();

  const response = NextResponse.rewrite(new URL("/llms.txt", request.url));
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = { matcher: "/" };
