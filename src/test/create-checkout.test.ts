import { describe, expect, it, vi } from "vitest";
import { receiveCreateCheckout } from "@/lib/create-checkout.server";
import { buildSale, TRACKED_PLAN_ID, TRACKED_PRODUCT_ID, type FetchLike } from "@/lib/sales-delivery.server";

const input = { name: "Sophia", char: "girl-4", from: "Love, Nana", tracking: { utm_source: "facebook", utm_campaign: "bidcap", sck: "click-1", email: "private@example.com" } };
function request(body: unknown = input, origin = "https://example.com") {
  return new Request("https://example.com/api/create-checkout", { method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body) });
}
describe("Dynamic offer checkout", () => {
  it("fixes the offer and copies attribution and personalization into metadata and redirect", async () => {
    const stub = vi.fn<FetchLike>(() => Promise.resolve(Response.json({ purchase_url: "https://whop.com/checkout/ch_fixture/" })));
    const response = await receiveCreateCheckout(request(), "fixture-key", stub);
    expect(response.status).toBe(200);
    const body = stub.mock.calls[0]?.[1].body;
    if (typeof body !== "string") throw new Error("Missing Whop request");
    const sent = JSON.parse(body);
    expect(sent.variant_id).toBe(TRACKED_PLAN_ID);
    expect(sent.metadata).toEqual({ offer: "livro-natal-us", name: "Sophia", char: "girl-4", from: "Love, Nana", utm_source: "facebook", utm_campaign: "bidcap", sck: "click-1" });
    expect(new URL(sent.redirect_url).searchParams.get("utm_campaign")).toBe("bidcap");
    expect(await response.json()).toEqual({ purchase_url: "https://whop.com/checkout/ch_fixture/?utm_source=facebook&utm_campaign=bidcap&sck=click-1" });
    const sale = buildSale({ id: "pay_fixture", product_id: TRACKED_PRODUCT_ID, customer_email: "buyer@example.com", total: 17, metadata: sent.metadata }, "https://example.com", new Date("2026-12-19"));
    expect(sale).toMatchObject({ utmify: { trackingParameters: { utm_source: "facebook", utm_campaign: "bidcap", sck: "click-1" } } });
  });
  it("rejects cross-origin requests, invalid characters and attempts to select another offer", async () => {
    const stub = vi.fn<FetchLike>();
    expect((await receiveCreateCheckout(request(input, "https://evil.example"), "fixture", stub)).status).toBe(403);
    expect((await receiveCreateCheckout(request({ ...input, char: "girl-99" }), "fixture", stub)).status).toBe(400);
    expect((await receiveCreateCheckout(request({ ...input, variant_id: "plan_other" }), "fixture", stub)).status).toBe(400);
    expect(stub).not.toHaveBeenCalled();
  });
  it("does not silently lose attribution when credentials, provider or response fail", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect((await receiveCreateCheckout(request(), undefined)).status).toBe(503);
    for (const response of [new Response("", { status: 403 }), Response.json({ purchase_url: "https://evil.example/checkout/" }), Response.json({})]) {
      expect((await receiveCreateCheckout(request(), "fixture", () => Promise.resolve(response))).status).toBe(502);
    }
    expect((await receiveCreateCheckout(request(), "fixture", () => Promise.reject(new Error("timeout")))).status).toBe(502);
    error.mockRestore();
  });
});
