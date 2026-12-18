import { createHash, createHmac } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { BREVO_EMAIL_SUBJECT } from "@/lib/brevo-delivery.server";
import { TRACKED_PLAN_ID, TRACKED_PRODUCT_ID, type FetchLike } from "@/lib/sales-delivery.server";
import {
  receiveWhopWebhook,
  verifyWhopSignature,
  type WhopWebhookConfig,
} from "@/lib/whop-webhook.server";

// Synthetic fixtures only: none of these are provider-issued credentials.
const fixtureKey = "ws_synthetic_test_fixture";
const config: WhopWebhookConfig = {
  signingSecret: fixtureKey,
  utmifyToken: "utmify-fixture",
  metaPixelId: "1234567890",
  metaCapiToken: "meta-fixture",
  brevoApiKey: "brevo-fixture-key",
  brevoSenderEmail: "santa@example.com",
};

function signedHeaders(body: string, timestamp: number): Headers {
  const signature = createHmac("sha256", fixtureKey)
    .update(`msg_test.${timestamp}.${body}`)
    .digest("base64");
  return new Headers({
    "webhook-id": "msg_test",
    "webhook-timestamp": String(timestamp),
    "webhook-signature": `v1,${signature}`,
  });
}

function saleRequest(
  productId: string | null,
  overrides: {
    planId?: string | null;
    customerEmail?: string | null;
    userEmail?: string | null;
    metadata?: Record<string, unknown>;
  } = {},
): Request {
  const data: Record<string, unknown> = {
    id: "pay_test",
    variant_id: overrides.planId ?? "plan_test",
    plan_id: overrides.planId ?? "plan_test",
    currency: "usd",
    total: { amount: "17.00", currency: "usd" },
    amount_after_fees: { amount: "15.50", currency: "usd" },
    customer_email:
      overrides.customerEmail === undefined ? " Buyer@Example.com " : overrides.customerEmail,
    user: overrides.userEmail ? { email: overrides.userEmail, name: "Buyer User" } : undefined,
    payment_method_type: "card",
    created_at: "2026-12-18T00:37:22.406Z",
    paid_at: "2026-12-18T00:37:23.073Z",
    metadata: {
      utm_source: "FB",
      utm_campaign: "BIDCAP",
      sck: "abc",
      ...overrides.metadata,
    },
  };
  if (productId !== null) data["product_id"] = productId;

  const body = JSON.stringify({
    id: "msg_test",
    type: "payment.succeeded",
    data,
  });
  const headers = signedHeaders(body, Math.floor(Date.now() / 1000));
  return new Request("https://example.com/api/public/whop-webhook", {
    method: "POST",
    headers,
    body,
  });
}

function fetchStub(status: number) {
  return vi.fn<FetchLike>(() => Promise.resolve(new Response("{}", { status })));
}

function findCall(stub: ReturnType<typeof fetchStub>, urlPart: string) {
  return stub.mock.calls.find(([url]) => url.includes(urlPart));
}

function sentBody(stub: ReturnType<typeof fetchStub>, urlPart: string): unknown {
  const call = findCall(stub, urlPart);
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
    const request = new Request("https://example.com/api/public/whop-webhook", {
      method: "POST",
      body: "{}",
    });
    expect((await receiveWhopWebhook(request, config, stub)).status).toBe(401);
    expect(stub).not.toHaveBeenCalled();
  });

  it("acknowledges a sale of another offer without sending UTMify, Meta, or Brevo", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(
      saleRequest("prod_other_offer", { planId: "plan_other_offer" }),
      config,
      stub,
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ignored: true, reason: "untracked_product" });
    expect(stub).not.toHaveBeenCalled();
  });

  it("sends a book sale to UTMify, Meta, and Brevo with personalized download link", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(
      saleRequest(TRACKED_PRODUCT_ID, {
        metadata: { name: "Sophia", char: "girl-4", from: "Love, Nana" },
      }),
      config,
      stub,
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ received: true });
    expect(stub).toHaveBeenCalledTimes(3);

    expect(sentBody(stub, "utmify")).toMatchObject({
      orderId: "pay_test",
      status: "paid",
      approvedDate: "2026-12-18 00:37:23",
      trackingParameters: { utm_source: "FB", utm_campaign: "BIDCAP", sck: "abc", utm_medium: null },
      commission: {
        totalPriceInCents: 1700,
        gatewayFeeInCents: 150,
        userCommissionInCents: 1550,
        currency: "USD",
      },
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

    const brevoCall = findCall(stub, "api.brevo.com/v3/smtp/email");
    expect(brevoCall).toBeDefined();
    expect(brevoCall?.[1].headers).toMatchObject({
      "api-key": "brevo-fixture-key",
      "content-type": "application/json",
    });
    const brevoPayload = sentBody(stub, "api.brevo.com/v3/smtp/email");
    expect(brevoPayload).toMatchObject({
      sender: { name: "Christmas Storybook", email: "santa@example.com" },
      to: [{ email: "buyer@example.com" }],
      subject: BREVO_EMAIL_SUBJECT,
    });
    const htmlContent =
      typeof brevoPayload === "object" &&
      brevoPayload !== null &&
      "htmlContent" in brevoPayload &&
      typeof brevoPayload.htmlContent === "string"
        ? brevoPayload.htmlContent
        : "";
    expect(htmlContent).toContain(
      "https://blankness-in-bloom.lovable.app/download.html?name=Sophia&amp;char=girl-4&amp;from=Love%2C+Nana",
    );
    expect(htmlContent).toContain("Full-Color Personalized Storybook (9 Pages, PDF)");
    expect(htmlContent).toContain("Coloring Book (8 Pages, PDF)");
    expect(htmlContent).toContain("Santa's Helper Certificate (1 Page, PDF)");
  });

  it("matches tracked plan_id and falls back to user.email for Brevo", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(
      saleRequest(null, {
        planId: TRACKED_PLAN_ID,
        customerEmail: null,
        userEmail: "Parent@Example.com",
      }),
      config,
      stub,
    );
    expect(response.status).toBe(200);
    expect(stub).toHaveBeenCalledTimes(3);
    const brevoPayload = sentBody(stub, "api.brevo.com/v3/smtp/email");
    expect(brevoPayload).toMatchObject({
      to: [{ email: "parent@example.com", name: "Buyer User" }],
      subject: BREVO_EMAIL_SUBJECT,
    });
    const htmlContent =
      typeof brevoPayload === "object" &&
      brevoPayload !== null &&
      "htmlContent" in brevoPayload &&
      typeof brevoPayload.htmlContent === "string"
        ? brevoPayload.htmlContent
        : "";
    expect(htmlContent).toContain("https://blankness-in-bloom.lovable.app/download.html");
  });

  it("returns 200 OK and still delivers UTMify/Meta when Brevo fails or throws", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const stub = vi.fn<FetchLike>((url) => {
      if (url.includes("api.brevo.com")) {
        return Promise.reject(new Error("Brevo timeout"));
      }
      return Promise.resolve(new Response("{}", { status: 200 }));
    });

    const response = await receiveWhopWebhook(saleRequest(TRACKED_PRODUCT_ID), config, stub);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ received: true });
    expect(findCall(stub, "utmify")).toBeDefined();
    expect(findCall(stub, "graph.facebook.com")).toBeDefined();
    expect(errorSpy).toHaveBeenCalledWith(
      expect.stringContaining("[brevo-delivery] Brevo request failed"),
    );
    errorSpy.mockRestore();
  });

  it("returns 200 OK when Brevo credentials are absent without breaking sales delivery", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(
      saleRequest(TRACKED_PRODUCT_ID),
      { ...config, brevoApiKey: undefined, brevoSenderEmail: undefined },
      stub,
    );
    expect(response.status).toBe(200);
    expect(stub).toHaveBeenCalledTimes(2);
    errorSpy.mockRestore();
  });

  it("does not acknowledge a book sale when a sales tracking destination refuses it", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const response = await receiveWhopWebhook(
      saleRequest(TRACKED_PRODUCT_ID),
      config,
      fetchStub(500),
    );
    expect(response.status).toBe(502);
    errorSpy.mockRestore();
  });

  it("does not acknowledge a book sale while a sales delivery credential is missing", async () => {
    const stub = fetchStub(200);
    const response = await receiveWhopWebhook(
      saleRequest(TRACKED_PRODUCT_ID),
      { ...config, utmifyToken: undefined },
      stub,
    );
    expect(response.status).toBe(503);
    expect(stub).not.toHaveBeenCalled();
  });
});
