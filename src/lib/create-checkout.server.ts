import { z } from "zod";
import { extractTrackingParams } from "./checkout-tracking";
import { TRACKED_PLAN_ID, type FetchLike } from "./sales-delivery.server";

const inputSchema = z.object({
  name: z.string().trim().max(18).default(""),
  char: z.string().regex(/^(boy|girl)-[1-6]$/),
  from: z.string().trim().max(60).default(""),
  tracking: z.record(z.string(), z.string().max(512)).default({}),
}).strict();
const outputSchema = z.object({ purchase_url: z.string().url() });
const DOWNLOAD_URL = "https://blankness-in-bloom.lovable.app/download.html";

/** Public shopping action: same-origin only, fixed offer, bounded inputs, no private response. */
export async function receiveCreateCheckout(
  request: Request,
  apiKey: string | undefined,
  fetchImpl: FetchLike = (url, init) => fetch(url, init),
): Promise<Response> {
  const headers = { "Cache-Control": "no-store" };
  const reply = (body: unknown, status: number) => Response.json(body, { status, headers });
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return reply({ error: "Invalid origin" }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ error: "Expected JSON" }, 415);
  }
  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > 16_384) return reply({ error: "Request too large" }, 413);
  let input: unknown;
  try { input = JSON.parse(raw); } catch { return reply({ error: "Invalid JSON" }, 400); }
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) return reply({ error: "Invalid checkout details" }, 400);
  if (!apiKey?.trim()) return reply({ error: "Checkout temporarily unavailable" }, 503);
  const { name, char, from, tracking } = parsed.data;
  if (Object.keys(tracking).length > 25) return reply({ error: "Too many tracking fields" }, 400);
  const campaign = extractTrackingParams(new URLSearchParams(tracking).toString());
  const redirect = new URL(DOWNLOAD_URL);
  for (const [key, value] of Object.entries({ ...campaign, name, char, from })) {
    if (value) redirect.searchParams.set(key, value);
  }
  try {
    const response = await fetchImpl("https://api.whop.com/api/v1/checkout_configurations", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        account_id: "biz_SJDYoxO5vbhris",
        variant_id: TRACKED_PLAN_ID,
        mode: "payment",
        redirect_url: redirect.toString(),
        metadata: { ...campaign, offer: "livro-natal-us", name, char, from },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`[create-checkout] Whop rejected checkout: ${response.status}`);
      return reply({ error: "Checkout temporarily unavailable" }, 502);
    }
    const output = outputSchema.safeParse(await response.json());
    if (!output.success) return reply({ error: "Invalid checkout response" }, 502);
    const url = new URL(output.data.purchase_url);
    if (url.protocol !== "https:" || url.hostname !== "whop.com" || !url.pathname.startsWith("/checkout/") || url.username || url.password) {
      return reply({ error: "Invalid checkout destination" }, 502);
    }
    for (const [key, value] of Object.entries(campaign)) url.searchParams.set(key, value);
    return reply({ purchase_url: url.toString() }, 200);
  } catch {
    console.error("[create-checkout] Whop unavailable");
    // Never silently fall back to the static checkout: that would lose attribution again.
    return reply({ error: "Checkout temporarily unavailable" }, 502);
  }
}
