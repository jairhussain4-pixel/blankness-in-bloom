import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { receiveWhopWebhook, verifyWhopSignature } from "@/lib/whop-webhook.server";

// Synthetic fixture only: this is not a provider-issued credential.
const fixtureKey = "ws_synthetic_test_fixture";
function signedHeaders(body: string, timestamp: number): Headers {
  const signature = createHmac("sha256", fixtureKey).update(`msg_test.${timestamp}.${body}`).digest("base64");
  return new Headers({ "webhook-id": "msg_test", "webhook-timestamp": String(timestamp), "webhook-signature": `v1,${signature}` });
}
describe("Whop webhook safety", () => {
  it("accepts a signed body and rejects tampering or replays older than five minutes", () => {
    const body = '{"id":"msg_test","type":"payment.succeeded","data":{"id":"pay_test"}}';
    const headers = signedHeaders(body, 1_800_000_000);
    expect(verifyWhopSignature(body, headers, fixtureKey, 1_800_000_000)).toBe(true);
    expect(verifyWhopSignature(`${body} `, headers, fixtureKey, 1_800_000_000)).toBe(false);
    expect(verifyWhopSignature(body, headers, fixtureKey, 1_800_000_301)).toBe(false);
  });
  it("does not acknowledge a sale before delivery is configured", async () => {
    const body = '{"id":"msg_test","type":"payment.succeeded","data":{"id":"pay_test"}}';
    const headers = signedHeaders(body, Math.floor(Date.now() / 1000));
    const request = new Request("https://example.com/api/public/whop-webhook", { method: "POST", headers, body });
    expect((await receiveWhopWebhook(request, fixtureKey)).status).toBe(503);
  });
  it("rejects unsigned requests without acknowledging or storing a sale", async () => {
    const request = new Request("https://example.com/api/public/whop-webhook", { method: "POST", body: "{}" });
    expect((await receiveWhopWebhook(request, fixtureKey)).status).toBe(401);
  });
});