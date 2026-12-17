const FOOTER_LINKS = [
  { label: "Live Preview", href: "#top" },
  { label: "Personalize", href: "#personalizer" },
  { label: "What's Included", href: "#included" },
  { label: "Peek Inside", href: "#peek-inside" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "15-Day Guarantee", href: "#guarantee" },
  { label: "FAQ", href: "#faq" },
];

const PAYMENT_LABELS = [
  "Amex",
  "Apple Pay",
  "Discover",
  "Google Pay",
  "Mastercard",
  "PayPal",
  "Visa",
  "Whop Checkout",
];

export function OfferFooter() {
  return (
    <footer className="bg-[#1C4D34] border-t border-[#C49634]/35 text-[#FBF5E6] pt-10 pb-24 md:pb-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#F4CD6E] mb-3">
              Quick links
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#F4CD6E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-right space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#F4CD6E]">
              Digital PDF Delivery
            </h2>
            <p className="text-sm text-[#FBF5E6]/90 max-w-md md:ml-auto">
              Instant download via Whop checkout. Standard US Letter (8.5&times;11&quot;) PDFs
              ready to print at home or read on any tablet.
            </p>
          </div>
        </div>

        <hr className="border-t border-[#FBF5E6]/20" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FBF5E6]/85">
          <p>&copy; 2026 The Night Your Child Saved Christmas. Digital downloads only.</p>
          <div className="flex flex-wrap justify-center gap-1.5" aria-label="Accepted payment methods">
            {PAYMENT_LABELS.map((method) => (
              <span
                key={method}
                className="px-2 py-1 rounded border border-[#C49634]/40 bg-[#FBF5E6] text-[11px] font-bold text-[#1C4D34]"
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
