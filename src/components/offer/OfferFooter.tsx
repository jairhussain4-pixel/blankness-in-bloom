const FOOTER_LINKS = [
  { label: "About Us", href: "https://mynerdyteacher.com/pages/about-us" },
  { label: "Pinterest", href: "https://pinterest.com/alinavdesignr/" },
  { label: "How to Download", href: "https://mynerdyteacher.com/pages/how-to-download-1" },
  { label: "Privacy Policy", href: "https://mynerdyteacher.com/pages/privacy-policy" },
  { label: "Refunds & Returns", href: "https://mynerdyteacher.com/pages/refunds-returns" },
  { label: "Terms and Conditions", href: "https://mynerdyteacher.com/pages/terms-and-conditions" },
  { label: "Contact us", href: "https://mynerdyteacher.com/pages/contact-us" },
  { label: "Terms of Service", href: "https://mynerdyteacher.com/policies/terms-of-service" },
  { label: "Refund policy", href: "https://mynerdyteacher.com/policies/refund-policy" },
];

const PAYMENT_LABELS = [
  "Amex",
  "Apple Pay",
  "Diners Club",
  "Discover",
  "Google Pay",
  "Mastercard",
  "PayPal",
  "Shop Pay",
  "Visa",
];

export function OfferFooter() {
  return (
    <footer className="bg-[#f6f6f6] border-t border-black/10 text-[#3d4246] pt-10 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-3">
              Quick links
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#ff499b] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
              Follow us
            </h2>
            <div className="flex md:justify-end gap-4 text-sm font-medium">
              <a
                href="https://www.facebook.com/mynerdyteacher/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff499b]"
              >
                Facebook
              </a>
              <a
                href="https://www.pinterest.com/alinavdesignr/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff499b]"
              >
                Pinterest
              </a>
              <a
                href="https://www.instagram.com/mynerdyteacher/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff499b]"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <hr className="border-t border-black/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>&copy; 2026, My Nerdy Teacher. Digital downloads only.</p>
          <div className="flex flex-wrap justify-center gap-1.5" aria-label="Accepted payment methods">
            {PAYMENT_LABELS.map((method) => (
              <span
                key={method}
                className="px-2 py-1 rounded border border-black/10 bg-white text-[11px] font-semibold text-neutral-700"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
