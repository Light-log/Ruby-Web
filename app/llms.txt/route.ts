import { markdown } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
