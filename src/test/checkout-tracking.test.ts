import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import { WHOP_CHECKOUT_URL } from "@/data/offer-data";
import {
  UTM_STORAGE_KEY,
  captureTrackingParams,
  loadStoredTrackingParams,
  preserveCheckoutTracking,
  withCheckoutTracking,
} from "@/lib/checkout-tracking";

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      return store.get(key) ?? null;
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key) {
      store.delete(key);
    },
    setItem(key, value) {
      store.set(key, value);
    },
  };
}

describe("Checkout attribution", () => {
  beforeEach(() => {
    Object.defineProperty(window, "sessionStorage", {
      configurable: true,
      value: createMemoryStorage(),
    });
    Object.defineProperty(window, "localStorage", {
      configurable: true,
      value: createMemoryStorage(),
    });
    window.history.replaceState({}, "", "/");
  });

  it("passes all five UTMs to Whop without forwarding personal page fields", () => {
    const url = new URL(
      withCheckoutTracking(
        WHOP_CHECKOUT_URL,
        "?utm_source=facebook&utm_medium=adset&utm_campaign=christmas&utm_content=ad1&utm_term=feed&email=private%40example.com",
      ),
    );
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "facebook",
      utm_medium: "adset",
      utm_campaign: "christmas",
      utm_content: "ad1",
      utm_term: "feed",
    });
    expect(url.pathname).toBe("/checkout/ch_nDcMjiIo1I7ObeT/");
  });

  it("retains tracking enriched by UTMify and uses current page UTMs without duplicates", () => {
    const url = new URL(
      withCheckoutTracking(
        `${WHOP_CHECKOUT_URL}?sck=utmify-id&utm_campaign=old`,
        "?utm_campaign=new&utm_content=ad%7C123&fbclid=click-123",
      ),
    );
    expect(url.searchParams.get("sck")).toBe("utmify-id");
    expect(url.searchParams.getAll("utm_campaign")).toEqual(["new"]);
    expect(url.searchParams.get("utm_content")).toBe("ad|123");
    expect(url.searchParams.get("fbclid")).toBe("click-123");
  });

  it("captures campaign and UTM parameters into both sessionStorage and localStorage", () => {
    const saved = captureTrackingParams(
      "?utm_source=fb&utm_medium=cpc&utm_campaign=xmas&utm_content=vid1&utm_term=parents&utm_custom=alpha&src=meta&sck=sck-1&fbclid=fb-99&source=ig&trackingLinkId=tl-7&a=aff-3&email=secret%40example.com&name=Noah",
    );

    const expected = {
      utm_source: "fb",
      utm_medium: "cpc",
      utm_campaign: "xmas",
      utm_content: "vid1",
      utm_term: "parents",
      utm_custom: "alpha",
      src: "meta",
      sck: "sck-1",
      fbclid: "fb-99",
      source: "ig",
      trackingLinkId: "tl-7",
      a: "aff-3",
    };

    expect(saved).toEqual(expected);
    expect(JSON.parse(window.sessionStorage.getItem(UTM_STORAGE_KEY) || "{}")).toEqual(expected);
    expect(JSON.parse(window.localStorage.getItem(UTM_STORAGE_KEY) || "{}")).toEqual(expected);
  });

  it("inherits persisted UTMs on checkout links even when window.location.search is empty", () => {
    captureTrackingParams("?utm_source=facebook&utm_campaign=story26&fbclid=click-77&sck=sck-44");
    expect(window.location.search).toBe("");

    // Even if a user opens a new tab (sessionStorage empty), localStorage keeps UTMs alive.
    window.sessionStorage.clear();
    expect(loadStoredTrackingParams()).toEqual({
      utm_source: "facebook",
      utm_campaign: "story26",
      fbclid: "click-77",
      sck: "sck-44",
    });

    const enrichedUrl = new URL(withCheckoutTracking(WHOP_CHECKOUT_URL, ""));
    expect(Object.fromEntries(enrichedUrl.searchParams)).toEqual({
      utm_source: "facebook",
      utm_campaign: "story26",
      fbclid: "click-77",
      sck: "sck-44",
    });

    const link = document.createElement("a");
    link.href = WHOP_CHECKOUT_URL;
    preserveCheckoutTracking(link);
    const preserved = new URL(link.href);
    expect(preserved.searchParams.get("utm_source")).toBe("facebook");
    expect(preserved.searchParams.get("utm_campaign")).toBe("story26");
    expect(preserved.searchParams.get("fbclid")).toBe("click-77");
    expect(preserved.searchParams.get("sck")).toBe("sck-44");
  });

  it("includes official UTMify script and xmas_utms persistence in public/download.html", () => {
    const downloadHtml = fs.readFileSync(
      path.resolve(process.cwd(), "public/download.html"),
      "utf8",
    );
    expect(downloadHtml).toContain(
      '<script src="https://cdn.utmify.com.br/scripts/utms/latest.js" data-utmify-prevent-xcod-sck="" data-utmify-prevent-subids="" async defer></script>',
    );
    expect(downloadHtml).toContain("xmas_utms");
  });
});
