import { createHash, createHmac } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { TRACKED_PRODUCT_ID, type FetchLike } from "@/lib/sales-delivery.server";
import { receiveWhopWebhook, verifyWhopSignature, type WhopWebhookConfig } from "@/lib/whop-webhook.server";

// Synthetic fixtures only: none of these are provider-issued credentials.
const fixtureKey = "ws_synthetic_test_fixture";
const config: WhopWebhookConfig = {
  signingSecret: fixtureKey,
  utmifyToken: "utmify-fixture",
  metaPixelId: "1234567890",
  metaCapiToken: "meta-fixture",
};

function signedHeaders(body: string, timestamp: number): Headers {
  const signature = createHmac("sha256", fixtureKey).update(`msg_test.${timestamp}.${body}`).digest("base64");
  return new Headers({ "webhook-id": "msg_test", "webhook-timestamp": String(timestamp), "webhook-signature": `v1,${signature}` });
}

function saleRequest(productId: string): Request {
  const body = JSON.stringify({
    id: "msg_test",
    type: "payment.succeeded",
    data: {
      id: "pay_test",
      product_id: productId,
      variant_id: "plan_test",
      currency: "usd",
      total: { amount: "17.00", currency: "usd" },
      amount_after_fees: { amount: "15.50", currency: "usd" },
      customer_email: " Buyer@Example.com ",
      payment_method_type: "card",
      created_at: "2026-12-18T00:37:22.406Z",
      paid_at: "2026-12-18T00:37:23.073Z",
      metadata: { utm_source: "FB", utm_campaign: "BIDCAP", sck: "abc" },
    },
  });
  const headers = signedHeaders(body, Math.floor(Date.now() / 1000));
  return new Request("https://example.com/api/public/whop-webhook", { method: "POST", headers, body });
}

function fetchStub(status: number) {
  return vi.fn<FetchLike>(() => Promise.resolve(new Response("{}", { status })));
}

function sentBody(stub: ReturnType<typeof fetchStub>, urlPart: string): unknown {
  const call = stub.mock.calls.find(([url]) => url.includes(urlPart));
  const body = call?.[1].body;
  return typeof body === "string" ? JSON.parse(body) : undefined;
}

describe("Whop webhook safety", () => {
  it("accepts a signed body and rejects tampering or replays older than five minutes", () => {
    const body = '{"id":"msg_test","type":"payment.succeeded","data":{"id":"pay_test"}}';
    const headers = signedHeaders(body, 1_800_000_000);
    expect(verifyWhopSignature(body, headers, fixtureKey, 1_800_000_000)).toBe(true);
    expect(verifyWhopSignature(`${body} `, headers, fixtureKey, 1_800_000_000)).toBe(false);
    expect(verifyWhopSignature(body, headers, fixtureKey, 1_800_000_301)).toBe(false);
  });

  it("rejects unsigned requests without forwarding a sale", async () => {
    const stub = fetchStub(200);
    const request = new Request("https://example.com/api/public/whop-webhook", { method: "POST", body: "{}" });
    expect((await receiveWhopWebhook(request, config, stub)).status).toBe(401);
    expect(stub).not.toHaveBeenCalled();
  });

  it("acknowledges a sale of another offer without sending it anywhere", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(saleRequest("prod_other_offer"), config, stub);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ignored: true, reason: "untracked_product" });
    expect(stub).not.toHaveBeenCalled();
  });

  it("sends a book sale once to UTMify and Meta, keyed by the Whop payment id", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(saleRequest(TRACKED_PRODUCT_ID), config, stub);
    expect(response.status).toBe(200);
    expect(stub).toHaveBeenCalledTimes(2);
    expect(sentBody(stub, "utmify")).toMatchObject({
      orderId: "pay_test",
      status: "paid",
      approvedDate: "2026-12-18 00:37:23",
      trackingParameters: { utm_source: "FB", utm_campaign: "BIDCAP", sck: "abc", utm_medium: null },
      commission: { totalPriceInCents: 1700, gatewayFeeInCents: 150, userCommissionInCents: 1550, currency: "USD" },
    });
    expect(sentBody(stub, "graph.facebook.com/v21.0/1234567890/events")).toMatchObject({
      data: [
        {
          event_name: "Purchase",
          event_id: "pay_test",
          user_data: { em: [createHash("sha256").update("buyer@example.com").digest("hex")] },
          custom_data: { currency: "USD", value: 17 },
        },
      ],
    });
  });

  it("does not acknowledge a book sale when a destination refuses it", async () => {
    const response = await receiveWhopWebhook(saleRequest(TRACKED_PRODUCT_ID), config, fetchStub(500));
    expect(response.status).toBe(502);
  });

  it("does not acknowledge a book sale while a credential is missing", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(saleRequest(TRACKED_PRODUCT_ID), { ...config, utmifyToken: undefined }, stub);
    expect(response.status).toBe(503);
    expect(stub).not.toHaveBeenCalled();
  });
});
