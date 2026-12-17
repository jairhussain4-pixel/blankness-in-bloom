import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { FBT_ITEMS, formatMoney, formatMoneyCompact, type FbtBundleItem } from "@/data/offer-data";

interface FbtSectionProps {
  onAddBundles: (items: FbtBundleItem[]) => void;
}

const BUNDLE_DISCOUNT = 0.15;

export function FbtSection({ onAddBundles }: FbtSectionProps) {
  const [selectedIds, setSelectedIds] = useState<number[]>(() => [FBT_ITEMS[0]?.id ?? 0]);

  const toggleItem = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const checkedItems = FBT_ITEMS.filter((item) => selectedIds.includes(item.id));
  const allThreeSelected = checkedItems.length === FBT_ITEMS.length;

  const effectivePrice = (item: FbtBundleItem) =>
    allThreeSelected ? Math.round(item.priceCents * (1 - BUNDLE_DISCOUNT)) : item.priceCents;

  const totalSale = checkedItems.reduce((sum, item) => sum + effectivePrice(item), 0);
  const totalCompare = checkedItems.reduce((sum, item) => sum + item.compareAtPriceCents, 0);
  const totalSaved = totalCompare - totalSale;
  const savedPct = totalCompare > 0 ? Math.round((totalSaved / totalCompare) * 100) : 0;

  return (
    <section
      id="fbt"
      className="my-6 rounded-[10px] border border-black/10 bg-[#f5f5f5] p-4 sm:p-5 flex flex-col gap-4"
      aria-label="Frequently Bought Together"
    >
      <span className="inline-block w-max rounded border border-[#ff499b] bg-white px-3 py-1.5 text-xs font-medium text-[#ff499b]">
        Most teachers frequently buy all {FBT_ITEMS.length} together
      </span>

      <div>
        <h2 className="text-xl sm:text-2xl font-semibold leading-tight text-neutral-900">
          Your selection: {checkedItems.length}{" "}
          {checkedItems.length === 1 ? "bundle" : "bundles"} for {formatMoney(totalSale)}
        </h2>
        {totalSaved > 0 && (
          <p className="mt-1 text-base sm:text-lg font-medium text-[#17b31b]">
            <s className="text-[#808080] mr-1.5">{formatMoney(totalCompare)}</s>
            Save {formatMoney(totalSaved)} ({savedPct}% OFF)
            {allThreeSelected && " • Extra 15% Bundle Discount Applied!"}
          </p>
        )}
      </div>

      {/* Thumbnails Row */}
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 offer-scrollbar-hide">
        {FBT_ITEMS.map((item, idx) => {
          const isChecked = selectedIds.includes(item.id);
          return (
            <div key={item.id} className="flex items-center gap-2 sm:gap-3 shrink-0">
              {idx > 0 && <Plus className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />}
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-label={`Toggle ${item.title}`}
                aria-pressed={isChecked}
                className={`relative w-[96px] h-[96px] sm:w-[120px] sm:h-[120px] rounded-lg overflow-hidden border-2 transition-all bg-white ${
                  isChecked ? "border-[#ff499b]" : "border-transparent opacity-65 grayscale"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  width={130}
                  height={130}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 right-1.5 w-4 h-4 rounded-[3px] border flex items-center justify-center ${
                    isChecked
                      ? "bg-[#ff499b] border-[#d72575] text-white"
                      : "bg-white border-black text-transparent"
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <hr className="border-t border-[#e5e5e5]" />

      {/* Product Checkbox List */}
      <div className="flex flex-col gap-3">
        {FBT_ITEMS.map((item) => {
          const isChecked = selectedIds.includes(item.id);
          const itemPrice = effectivePrice(item);
          return (
            <label key={item.id} className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleItem(item.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`mt-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors ${
                  isChecked
                    ? "bg-[#ff499b] border-[#d72575] text-white"
                    : "bg-white border-[#ff499b] text-transparent"
                }`}
              >
                <Check className="w-4 h-4 stroke-[3]" />
              </span>
              <span className="flex-1">
                <span className="block text-sm sm:text-base font-medium text-neutral-900 leading-snug">
                  {item.title}
                </span>
                <span className="mt-0.5 flex items-center gap-2">
                  <span className="text-sm sm:text-base font-semibold text-[#d72575]">
                    {formatMoney(itemPrice)}
                  </span>
                  {item.compareAtPriceCents > itemPrice && (
                    <span className="text-xs text-[#626262] line-through">
                      {formatMoney(item.compareAtPriceCents)}
                    </span>
                  )}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      {/* Bundle Total Card */}
      <div className="rounded-lg border border-[#dcdcdc] bg-white overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between gap-4">
          <span className="text-base font-bold text-black">Bundle total</span>
          <div className="text-right">
            {totalSaved > 0 && (
              <span className="block text-xs text-[#626262] line-through">
                {formatMoneyCompact(totalCompare)}
              </span>
            )}
            <span className="block text-base font-bold text-black">
              {formatMoney(totalSale)}
            </span>
          </div>
        </div>
        {totalSaved > 0 && (
          <div className="px-5 py-2.5 bg-[#e8f8e8] border-t border-[#cfe8d0] flex items-center justify-center gap-2 text-sm text-[#17b31b]">
            <img
              src="/images/brand/savings-tag.png"
              alt=""
              width={12}
              height={12}
              className="w-3 h-3 object-contain"
            />
            <span>
              You Save{" "}
              <strong>
                {formatMoneyCompact(totalSaved)} ({savedPct}% off)
              </strong>
            </span>
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={checkedItems.length === 0}
        onClick={() => onAddBundles(checkedItems)}
        className="w-full rounded-lg bg-[#ff499b] hover:bg-[#e83688] disabled:bg-neutral-300 disabled:cursor-not-allowed text-white text-sm font-bold py-4 uppercase tracking-wide transition-colors cursor-pointer"
      >
        {checkedItems.length === 0
          ? "SELECT AT LEAST 1 ITEM"
          : `ADD ${checkedItems.length} ${checkedItems.length === 1 ? "BUNDLE" : "BUNDLES"} TO CART - ${formatMoney(totalSale)}`}
      </button>
    </section>
  );
}
