import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const ipBuckets = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQ_PER_WINDOW = 20;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const prev = (ipBuckets.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (prev.length >= MAX_REQ_PER_WINDOW) {
    ipBuckets.set(ip, prev);
    return false;
  }
  prev.push(now);
  ipBuckets.set(ip, prev);
  return true;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (!checkRateLimit(clientIp)) {
    return new Response(
      JSON.stringify({ ok: false, error: "Rate limit exceeded." }),
      { status: 429, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
    );
  }
  const body = await req.json();
  const query = (body.query || "").trim();
  const geminiKey = Deno.env.get("GEMINI_API_KEY")?.trim();
  if (geminiKey && query) {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: `${body.ragContext || ""}\n\nFan Question: ${query}` }] }],
          generationConfig: { temperature: 0.35, maxOutputTokens: 320 },
        }),
      }
    );
    if (geminiRes.ok) {
      const data = await geminiRes.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) {
        return new Response(
          JSON.stringify({ ok: true, mode: "gemini-2.5-flash-edge", answer: text }),
          { headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
        );
      }
    }
  }
  return new Response(
    JSON.stringify({ ok: true, mode: "scorecer-edge-rag", answer: "Edge tactical fallback active." }),
    { headers: { ...CORS_HEADERS, "Content-Type": "application/json" } }
  );
});
