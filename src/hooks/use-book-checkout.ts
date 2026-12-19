import { useRef, useState } from "react";
import type { BookState } from "@/data/offer-data";
import { captureTrackingParams, extractTrackingParams } from "@/lib/checkout-tracking";

export function useBookCheckout(book: BookState) {
  const active = useRef(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function start(link: HTMLAnchorElement): Promise<void> {
    if (active.current) return;
    active.current = true;
    setPending(true);
    setError("");
    try {
      // Keep UTMify's enriched link, saved attribution, then current URL in precedence order.
      const tracking = {
        ...extractTrackingParams(new URL(link.href).search),
        ...captureTrackingParams(window.location.search),
      };
      const response = await fetch("/api/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: book.name, char: book.char, from: book.from, tracking }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw new Error("Checkout unavailable");
      const data: unknown = await response.json();
      if (!data || typeof data !== "object" || !("purchase_url" in data) || typeof data.purchase_url !== "string") {
        throw new Error("Invalid checkout");
      }
      const url = new URL(data.purchase_url);
      if (url.protocol !== "https:" || url.hostname !== "whop.com" || !url.pathname.startsWith("/checkout/")) throw new Error("Invalid destination");
      window.location.assign(url.toString());
    } catch {
      setError("We couldn't open checkout. Please try again.");
    } finally {
      active.current = false;
      setPending(false);
    }
  }
  return { start, pending, error };
}
