import { describe, expect, it } from "vitest";
import { withCheckoutTracking } from "@/lib/checkout-tracking";
import { WHOP_CHECKOUT_URL } from "@/data/offer-data";

describe("Checkout attribution", () => {
  it("passes all five UTMs to Whop without forwarding personal page fields", () => {
    const url = new URL(withCheckoutTracking(WHOP_CHECKOUT_URL,
      "?utm_source=facebook&utm_medium=adset&utm_campaign=christmas&utm_content=ad1&utm_term=feed&email=private%40example.com"));
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "facebook", utm_medium: "adset", utm_campaign: "christmas",
      utm_content: "ad1", utm_term: "feed",
    });
    expect(url.pathname).toBe("/checkout/ch_nDcMjiIo1I7ObeT/");
  });

  it("retains tracking enriched by UTMify and uses current page UTMs without duplicates", () => {
    const url = new URL(withCheckoutTracking(`${WHOP_CHECKOUT_URL}?sck=utmify-id&utm_campaign=old`,
      "?utm_campaign=new&utm_content=ad%7C123&fbclid=click-123"));
    expect(url.searchParams.get("sck")).toBe("utmify-id");
    expect(url.searchParams.getAll("utm_campaign")).toEqual(["new"]);
    expect(url.searchParams.get("utm_content")).toBe("ad|123");
    expect(url.searchParams.get("fbclid")).toBe("click-123");
  });
});