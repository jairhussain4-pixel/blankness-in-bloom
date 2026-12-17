import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FbtSection } from "@/components/offer/FbtSection";
import {
  FBT_ITEMS,
  GALLERY_IMAGES,
  PRODUCT_FEATURES,
  UGC_VIDEOS,
} from "@/data/offer-data";

describe("Cloned offer assets and FBT widget", () => {
  it("has all 51 gallery images and 4 UGC videos recovered in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    expect(GALLERY_IMAGES).toHaveLength(51);
    expect(UGC_VIDEOS).toHaveLength(4);
    expect(PRODUCT_FEATURES).toHaveLength(6);

    for (const img of GALLERY_IMAGES) {
      expect(fs.existsSync(path.join(publicDir, img.src))).toBe(true);
    }

    for (const vid of UGC_VIDEOS) {
      expect(fs.existsSync(path.join(publicDir, vid.src))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, vid.thumbnail))).toBe(true);
    }
  });

  it("calculates bundle totals and 15% discount when all 3 FBT bundles are selected", () => {
    const onAddBundles = vi.fn();
    render(<FbtSection onAddBundles={onAddBundles} />);

    expect(screen.getByText(/Your selection: 1 bundle for \$19\.00/i)).toBeInTheDocument();

    for (const item of FBT_ITEMS.slice(1)) {
      fireEvent.click(screen.getByLabelText(`Toggle ${item.title}`));
    }

    expect(screen.getByText(/Your selection: 3 bundles for \$49\.26/i)).toBeInTheDocument();
    expect(screen.getByText(/Extra 15% Bundle Discount Applied!/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /ADD 3 BUNDLES TO CART/i }));
    expect(onAddBundles).toHaveBeenCalledTimes(1);
    expect(onAddBundles.mock.calls[0]?.[0]).toHaveLength(3);
  });
});
