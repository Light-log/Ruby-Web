import { markdown } from "@/lib/llms";

/**
 * Servidor MCP mínimo (transporte Streamable HTTP, sin estado ni autenticación)
 * anunciado en /.well-known/mcp/server-card.json. Solo lectura: una herramienta
 * que devuelve el mismo Markdown que /llms.txt. Sin SDK: JSON-RPC a mano.
 * ponytail: sin lotes JSON-RPC ni SSE; añadirlos si un cliente real los necesita.
 */
const SUPPORTED = ["2025-11-25", "2025-06-18", "2025-03-26"];

const tool = {
  name: "get_site_overview",
  title: "Resumen de DEVRUBY",
  description: "Devuelve en Markdown el resumen de DEVRUBY: servicios, páginas clave, artículos y contacto.",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  annotations: { readOnlyHint: true, openWorldHint: false },
};

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: unknown; params?: Record<string, unknown> };

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const error = (id: Rpc["id"], code: number, message: string) =>
  json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

function result(method: string, params: Rpc["params"]) {
  switch (method) {
    case "initialize": {
      const asked = params?.protocolVersion;
      return {
        protocolVersion: typeof asked === "string" && SUPPORTED.includes(asked) ? asked : SUPPORTED[1],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "devruby", title: "DEVRUBY", version: "1.0.0" },
      };
    }
    case "ping":
      return {};
    case "tools/list":
      return { tools: [tool] };
    case "tools/call":
      if (params?.name !== tool.name) return undefined;
      return { content: [{ type: "text", text: markdown }], isError: false };
  }
  return null;
}

export async function POST(request: Request) {
  let rpc: Rpc;
  try {
    rpc = await request.json();
  } catch {
    return error(null, -32700, "Parse error");
  }
  if (!rpc || typeof rpc !== "object" || Array.isArray(rpc) || typeof rpc.method !== "string") {
    return error(rpc?.id, -32600, "Invalid Request");
  }
  // Notificaciones (sin id), p. ej. notifications/initialized: se aceptan sin respuesta.
  if (rpc.id === undefined) return new Response(null, { status: 202 });

  const out = result(rpc.method, rpc.params);
  if (out === null) return error(rpc.id, -32601, `Method not found: ${rpc.method}`);
  if (out === undefined) return error(rpc.id, -32602, `Unknown tool: ${String(rpc.params?.name)}`);
  return json({ jsonrpc: "2.0", id: rpc.id, result: out });
}

// Sin flujo SSE iniciado por el servidor: la especificación pide 405 en GET.
export function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
