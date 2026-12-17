import { useEffect, useState } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { GIFT_TIERS, formatMoney } from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

export interface CartItem {
  id: number;
  title: string;
  priceCents: number;
  compareAtPriceCents: number;
  image: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const dialogRef = useModalDialog(open, onClose);
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (open) {
      setCheckedOut(false);
    }
  }, [open]);

  const subtotal = items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0);
  const tier30Unlocked = subtotal >= 3000;
  const tier45Unlocked = subtotal >= 4500;
  const progressPct = Math.min(100, Math.round((subtotal / 4500) * 100));

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="m-0 ml-auto h-screen max-h-screen w-full max-w-md bg-white text-neutral-900 shadow-2xl backdrop:bg-black/50 p-0"
      aria-label="Shopping cart"
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-black/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#ff499b]" />
            <h2 className="text-lg font-bold">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-1.5 rounded-full hover:bg-neutral-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Gift Progress Bar */}
        <div className="px-5 py-3 bg-[#266e0c]/[0.08] border-b border-[#266e0c]/15">
          <p className="text-xs font-semibold text-neutral-800 mb-1.5">
            {tier45Unlocked
              ? "All 4 FREE bonus gifts unlocked!"
              : tier30Unlocked
                ? `2 FREE gifts unlocked! Add ${formatMoney(4500 - subtotal)} more for 2 extra gifts.`
                : `Add ${formatMoney(Math.max(0, 3000 - subtotal))} more to unlock 2 FREE gifts ($30+)!`}
          </p>
          <div className="h-2 rounded-full bg-white overflow-hidden border border-[#266e0c]/20">
            <div
              className="h-full bg-[#17b31b] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {checkedOut ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#17b31b] mx-auto" />
              <h3 className="text-lg font-bold">Digital Order Confirmed!</h3>
              <p className="text-sm text-neutral-600">
                Your instant PDF download links for{" "}
                <strong>{items.reduce((s, i) => s + i.quantity, 0)} item(s)</strong> are ready.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClear();
                  onClose();
                }}
                className="mt-2 px-5 py-2.5 rounded-md bg-[#ff499b] text-white text-sm font-bold"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center space-y-2 text-neutral-500">
              <p className="text-sm font-medium">Your cart is currently empty.</p>
              <p className="text-xs">Add The Ultimate Alphabet Bundle to get started.</p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 pb-4 border-b border-black/10 items-start"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    width={72}
                    height={72}
                    className="w-[72px] h-[72px] rounded-md object-cover border border-black/10 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-neutral-900 leading-snug">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-sm font-bold text-[#d72575]">
                        {formatMoney(item.priceCents)}
                      </span>
                      {item.compareAtPriceCents > item.priceCents && (
                        <span className="text-xs text-neutral-400 line-through">
                          {formatMoney(item.compareAtPriceCents)}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-black/15 rounded">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="p-1.5 hover:bg-neutral-100"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="p-1.5 hover:bg-neutral-100"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1.5 text-neutral-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Unlocked Gifts Preview */}
              {(tier30Unlocked || tier45Unlocked) && (
                <div className="rounded-lg bg-[#e8f8e8] p-3 space-y-2">
                  <p className="text-xs font-bold uppercase text-[#266e0c]">
                    Included FREE Gifts
                  </p>
                  {GIFT_TIERS.filter((t) => subtotal >= t.threshold)
                    .flatMap((t) => t.items)
                    .map((g) => (
                      <div key={g.title} className="flex items-center gap-2 text-xs">
                        <img
                          src={g.image}
                          alt={g.title}
                          width={32}
                          height={32}
                          className="w-8 h-8 rounded object-cover"
                        />
                        <span className="flex-1 font-medium text-neutral-800">{g.title}</span>
                        <span className="font-bold text-[#266e0c]">FREE</span>
                      </div>
                    ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div className="p-5 border-t border-black/10 bg-neutral-50 space-y-3">
            <div className="flex items-center justify-between text-base font-bold">
              <span>Subtotal</span>
              <span>{formatMoney(subtotal)}</span>
            </div>
            <p className="text-xs text-neutral-500">
              Instant digital PDF download delivered by email right after checkout.
            </p>
            <button
              type="button"
              onClick={() => setCheckedOut(true)}
              className="w-full h-11 rounded-md bg-[#ff499b] hover:bg-[#e53586] text-white font-bold text-sm uppercase tracking-wide transition-colors cursor-pointer"
            >
              Proceed to Instant Download
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
