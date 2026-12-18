import { createHash } from "node:crypto";
import { z } from "zod";

/** Only this offer is forwarded. Every other product in the Whop account is left untouched. */
export const TRACKED_PRODUCT_ID = "prod_Jn5OVhNUk3DDI";
export const TRACKED_PLAN_ID = "plan_JY2NbE9Rqcfos";

const UTMIFY_ORDERS_URL = "https://api.utmify.com.br/api-credentials/orders";
const META_GRAPH_URL = "https://graph.facebook.com/v21.0";
const DELIVERY_TIMEOUT_MS = 10_000;

export interface SalesDeliveryConfig {
  utmifyToken: string;
  metaPixelId: string;
  metaCapiToken: string;
}

export type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

const text = z.string().nullish();
const money = z.union([z.number(), z.object({ amount: z.string(), currency: text })]).nullish();
const moment = z.union([z.string(), z.number()]).nullish();

/** Lenient on purpose: the product check must work for any payment the account receives. */
const productRefSchema = z.object({
  product_id: text,
  product: z.object({ id: text }).nullish(),
  plan_id: text,
  plan: z.object({ id: text }).nullish(),
  line_items: z.array(z.object({ product_id: text, plan_id: text })).nullish(),
});

const paymentSchema = z.object({
  id: z.string().min(1).max(200),
  product: z.object({ title: text }).nullish(),
  variant_id: text,
  plan_id: text,
  plan: z.object({ id: text }).nullish(),
  line_items: z
    .array(z.object({ product_id: text, product_title: text, variant_title: text, quantity: z.number().nullish() }))
    .nullish(),
  currency: text,
  total: money,
  amount_after_fees: money,
  customer_email: text,
  customer_phone: text,
  user: z.object({ email: text, name: text, username: text }).nullish(),
  billing_address: z.object({ name: text, country: text }).nullish(),
  ip_address: text,
  user_agent: text,
  payment_method_type: text,
  metadata: z.record(z.string(), z.unknown()).nullish(),
  created_at: moment,
  paid_at: moment,
});

type Payment = z.infer<typeof paymentSchema>;

/** True only when the payment is for the tracked offer. Unknown shapes count as "not ours". */
export function isTrackedProduct(data: unknown): boolean {
  const parsed = productRefSchema.safeParse(data);
  if (!parsed.success) return false;
  const productIds = [
    parsed.data.product_id,
    parsed.data.product?.id,
    ...(parsed.data.line_items ?? []).map((item) => item.product_id),
  ];
  const planIds = [
    parsed.data.plan_id,
    parsed.data.plan?.id,
    ...(parsed.data.line_items ?? []).map((item) => item.plan_id),
  ];
  return productIds.includes(TRACKED_PRODUCT_ID) || planIds.includes(TRACKED_PLAN_ID);
}

function toCents(value: Payment["total"]): number | null {
  if (value === null || value === undefined) return null;
  const amount = typeof value === "number" ? value : Number(value.amount);
  return Number.isFinite(amount) && amount >= 0 ? Math.round(amount * 100) : null;
}

function toDate(value: Payment["paid_at"]): Date | null {
  if (value === null || value === undefined) return null;
  // Older Whop payloads send Unix seconds; newer ones send ISO 8601 text.
  const date = new Date(typeof value === "number" && value < 1e12 ? value * 1000 : value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** UTMify expects "YYYY-MM-DD HH:MM:SS" in UTC. */
function utmifyDate(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function metaText(metadata: Payment["metadata"], key: string): string | null {
  const value = metadata?.[key];
  return typeof value === "string" && value.trim() ? value.trim().slice(0, 1024) : null;
}

const PAYMENT_METHODS: Record<string, string> = { paypal: "paypal", pix: "pix", boleto: "boleto" };

interface Sale {
  utmify: Record<string, unknown>;
  meta: Record<string, unknown>;
}

/** Turns a Whop payment into the two outgoing messages, or explains why it cannot. */
export function buildSale(data: unknown, siteUrl: string, now: Date): Sale | { error: string } {
  const parsed = paymentSchema.safeParse(data);
  if (!parsed.success) return { error: "Unreadable payment" };
  const payment = parsed.data;
  const totalCents = toCents(payment.total);
  if (totalCents === null) return { error: "Missing payment total" };
  const email = (payment.customer_email ?? payment.user?.email ?? "").trim().toLowerCase();
  if (!email) return { error: "Missing buyer email" };

  const netCents = toCents(payment.amount_after_fees) ?? totalCents;
  const totalCurrency = typeof payment.total === "object" && payment.total ? payment.total.currency : null;
  const currency = (payment.currency ?? totalCurrency ?? "usd").toUpperCase();
  const createdAt = toDate(payment.created_at) ?? now;
  const paidAt = toDate(payment.paid_at) ?? createdAt;
  const item = payment.line_items?.find((line) => line.product_id === TRACKED_PRODUCT_ID);
  const planId = payment.variant_id ?? payment.plan_id ?? payment.plan?.id ?? null;
  const metadata = payment.metadata;
  const clientIp = metaText(metadata, "client_ip") ?? payment.ip_address ?? null;
  const userAgent = metaText(metadata, "client_user_agent") ?? payment.user_agent ?? null;
  const fbclid = metaText(metadata, "fbclid");
  const fbc = metaText(metadata, "fbc") ?? (fbclid ? `fb.1.${paidAt.getTime()}.${fbclid}` : null);
  const fbp = metaText(metadata, "fbp");
  const phoneDigits = (payment.customer_phone ?? "").replace(/\D/g, "");
  const country = payment.billing_address?.country?.trim().toLowerCase() ?? "";

  const utmify = {
    orderId: payment.id,
    platform: "Whop",
    paymentMethod: PAYMENT_METHODS[payment.payment_method_type ?? ""] ?? "credit_card",
    status: "paid",
    createdAt: utmifyDate(createdAt),
    approvedDate: utmifyDate(paidAt),
    refundedAt: null,
    customer: {
      name: payment.billing_address?.name ?? payment.user?.name ?? payment.user?.username ?? email,
      email,
      phone: phoneDigits || null,
      document: null,
      country: country ? country.toUpperCase() : null,
      ip: clientIp,
    },
    products: [
      {
        id: TRACKED_PRODUCT_ID,
        name: item?.product_title ?? payment.product?.title ?? "Personalized Storybook Bundle",
        planId,
        planName: item?.variant_title ?? null,
        quantity: item?.quantity ?? 1,
        priceInCents: totalCents,
      },
    ],
    trackingParameters: {
      src: metaText(metadata, "src"),
      sck: metaText(metadata, "sck"),
      utm_source: metaText(metadata, "utm_source"),
      utm_campaign: metaText(metadata, "utm_campaign"),
      utm_medium: metaText(metadata, "utm_medium"),
      utm_content: metaText(metadata, "utm_content"),
      utm_term: metaText(metadata, "utm_term"),
    },
    commission: {
      totalPriceInCents: totalCents,
      gatewayFeeInCents: Math.max(totalCents - netCents, 0),
      userCommissionInCents: netCents,
      currency,
    },
    isTest: false,
  };

  const userData: Record<string, unknown> = { em: [sha256(email)] };
  if (phoneDigits) userData["ph"] = [sha256(phoneDigits)];
  if (country) userData["country"] = [sha256(country)];
  if (clientIp) userData["client_ip_address"] = clientIp;
  if (userAgent) userData["client_user_agent"] = userAgent;
  if (fbp) userData["fbp"] = fbp;
  if (fbc) userData["fbc"] = fbc;

  const meta = {
    event_name: "Purchase",
    event_time: Math.floor(paidAt.getTime() / 1000),
    // The Whop payment id is the single identity of this sale, so repeats collapse into one event.
    event_id: payment.id,
    // Meta only accepts "website" events that carry the buyer's browser signature.
    action_source: userAgent ? "website" : "other",
    event_source_url: siteUrl,
    user_data: userData,
    custom_data: {
      currency,
      value: totalCents / 100,
      order_id: payment.id,
      content_type: "product",
      content_ids: [TRACKED_PRODUCT_ID],
    },
  };

  return { utmify, meta };
}

async function post(fetchImpl: FetchLike, name: string, url: string, headers: Record<string, string>, body: unknown): Promise<boolean> {
  try {
    const response = await fetchImpl(url, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    });
    if (response.ok) return true;
    // Status only: provider replies and buyer details stay out of the logs.
    console.error(`[sales-delivery] ${name} rejected the sale with status ${response.status}`);
    return false;
  } catch (error) {
    console.error(`[sales-delivery] ${name} could not be reached: ${error instanceof Error ? error.name : "unknown"}`);
    return false;
  }
}

/**
 * Sends one sale to UTMify and Meta. Both use the Whop payment id as identity, so a repeated
 * delivery updates the same order and the same event instead of creating a second one.
 */
export async function deliverSale(sale: Sale, config: SalesDeliveryConfig, fetchImpl: FetchLike): Promise<boolean> {
  const [utmify, meta] = await Promise.all([
    post(fetchImpl, "UTMify", UTMIFY_ORDERS_URL, { "x-api-token": config.utmifyToken }, sale.utmify),
    post(fetchImpl, "Meta", `${META_GRAPH_URL}/${encodeURIComponent(config.metaPixelId)}/events`, {}, {
      data: [sale.meta],
      access_token: config.metaCapiToken,
    }),
  ]);
  return utmify && meta;
}
