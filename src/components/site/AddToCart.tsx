import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import type { ShopifyProduct } from "@/lib/shopify";

type Variant = ShopifyProduct["node"]["variants"]["edges"][number]["node"];

export function AddToCart({ product, variant, className = "" }: { product: ShopifyProduct; variant?: Variant | undefined; className?: string }) {
  const addItem = useCartStore((s) => s.addItem);
  const isLoading = useCartStore((s) => s.isLoading);
  const v = variant ?? product.node.variants.edges[0]?.node;
  const disabled = isLoading || !v || !v.availableForSale;
  return (
    <button
      disabled={disabled}
      onClick={async () => {
        if (!v) return;
        await addItem({ product, variantId: v.id, variantTitle: v.title, price: v.price, quantity: 1, selectedOptions: v.selectedOptions });
        toast.success("Added to your bag", { description: product.node.title, position: "top-center" });
      }}
      className={`inline-flex items-center justify-center bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-50 ${className}`}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : v && !v.availableForSale ? "Sold out" : "Add to bag"}
    </button>
  );
}
