import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { extractBrevoEmailPayload, sendBrevoDeliveryEmail } from "./brevo-delivery.server";
import { buildSale, deliverSale, isTrackedProduct, type FetchLike } from "./sales-delivery.server";

export interface WhopWebhookConfig {
  signingSecret: string | undefined;
  utmifyToken: string | undefined;
  metaPixelId: string | undefined;
  metaCapiToken: string | undefined;
  brevoApiKey?: string | undefined;
  brevoSenderEmail?: string | undefined;
}

const envelopeSchema = z.object({
  id: z.string().min(1).max(200),
  type: z.string().min(1).max(100),
  data: z.object({ id: z.string().min(1).max(200) }).passthrough(),
});

/** Whop uses UTF-8 bytes of its entire ws_ secret, not a decoded base64 key. */
export function verifyWhopSignature(
  body: string,
  headers: Headers,
  secret: string,
  nowSeconds: number,
): boolean {
  const id = headers.get("webhook-id");
  const timestamp = headers.get("webhook-timestamp");
  const signatures = headers.get("webhook-signature");
  if (!secret || !id || !timestamp || !signatures || !/^\d{1,12}$/.test(timestamp)) return false;
  if (Math.abs(nowSeconds - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${id}.${timestamp}.${body}`).digest();
  return signatures.split(/\s+/).some((entry) => {
    if (!entry.startsWith("v1,")) return false;
    const candidate = Buffer.from(entry.slice(3), "base64");
    return candidate.length === expected.length && timingSafeEqual(candidate, expected);
  });
}

export async function receiveWhopWebhook(
  request: Request,
  config: WhopWebhookConfig,
  fetchImpl: FetchLike = (input, init) => fetch(input, init),
): Promise<Response> {
  const secret = config.signingSecret;
  // Fail closed until the signing secret is installed. Never acknowledge an unprocessed sale.
  if (!secret) return Response.json({ error: "Webhook not configured" }, { status: 503 });
  if (Number(request.headers.get("content-length")) > 1_048_576) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }
  const body = await request.text();
  if (new TextEncoder().encode(body).byteLength > 1_048_576) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }
  if (!verifyWhopSignature(body, request.headers, secret, Math.floor(Date.now() / 1000))) {
    return Response.json({ error: "Invalid signature" }, { status: 401 });
  }
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const result = envelopeSchema.safeParse(input);
  if (!result.success || result.data.id !== request.headers.get("webhook-id")) {
    return Response.json({ error: "Invalid event" }, { status: 400 });
  }
  if (result.data.type !== "payment.succeeded") return Response.json({ ignored: true });
  // Other offers in the same Whop account stop here: acknowledged, never forwarded anywhere.
  if (!isTrackedProduct(result.data.data)) {
    return Response.json({ ignored: true, reason: "untracked_product" });
  }
  const { utmifyToken, metaPixelId, metaCapiToken } = config;
  if (!utmifyToken || !metaPixelId || !metaCapiToken) {
    return Response.json({ error: "Sales delivery not configured" }, { status: 503 });
  }
  const sale = buildSale(result.data.data, `${new URL(request.url).origin}/`, new Date());
  if ("error" in sale) {
    console.error(`[whop-webhook] ${sale.error} for ${result.data.data.id}`);
    return Response.json({ error: sale.error }, { status: 422 });
  }
  // Acknowledge when UTMify & Meta accepted the sale; Brevo runs in parallel with isolated error handling.
  const [delivered] = await Promise.all([
    deliverSale(sale, { utmifyToken, metaPixelId, metaCapiToken }, fetchImpl),
    sendBrevoDeliveryEmail(
      extractBrevoEmailPayload(result.data.data, {
        apiKey: config.brevoApiKey,
        senderEmail: config.brevoSenderEmail,
      }),
      fetchImpl,
    ),
  ]);
  if (!delivered) return Response.json({ error: "Sales delivery failed" }, { status: 502 });
  return Response.json({ received: true });
}