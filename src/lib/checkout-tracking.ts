/** Merge only campaign identifiers, never arbitrary page parameters or personal details. */
export function withCheckoutTracking(checkoutHref: string, pageSearch: string): string {
  const checkout = new URL(checkoutHref);
  const incoming = new URLSearchParams(pageSearch);
  for (const [key, value] of incoming) {
    const permitted = /^utm_[a-z0-9_]+$/i.test(key)
      || ["src", "sck", "fbclid", "source", "trackingLinkId", "a"].includes(key);
    if (permitted && value.trim()) checkout.searchParams.set(key, value.slice(0, 512));
  }
  return checkout.toString();
}

/** Called at click time so an external tracker cannot remove the page's UTMs. */
export function preserveCheckoutTracking(link: HTMLAnchorElement): void {
  link.href = withCheckoutTracking(link.href, window.location.search);
}