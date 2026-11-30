import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Minus, Plus, Trash2, Loader2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/shopify";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { items, isLoading, isSyncing, updateQuantity, removeItem, getCheckoutUrl, syncCart } = useCartStore();
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + parseFloat(i.price.amount) * i.quantity, 0);
  useEffect(() => { if (open) syncCart(); }, [open, syncCart]);

  const checkout = () => {
    const url = getCheckoutUrl();
    if (url) { window.open(url, "_blank"); setOpen(false); }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`} className="relative inline-flex items-center gap-1.5 text-sm font-bold">
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[0.65rem] text-primary-foreground">{count}</span>}
        </button>
      </SheetTrigger>
      <SheetContent className="flex h-full w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-3xl font-extrabold">Your bag</SheetTitle>
          <SheetDescription>{count === 0 ? "Your bag is empty" : `${count} item${count === 1 ? "" : "s"}`}</SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-muted-foreground">Nothing here yet.</div>
        ) : (
          <>
            <ul className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 pt-4">
              {items.map((it) => {
                const img = it.product.node.images.edges[0]?.node;
                return (
                  <li key={it.variantId} className="flex gap-4">
                    <div className="h-20 w-16 shrink-0 overflow-hidden bg-muted">{img && <img src={img.url} alt={img.altText ?? it.product.node.title} className="h-full w-full object-cover" />}</div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold">{it.product.node.title}</p>
                      <p className="text-xs text-muted-foreground">{it.selectedOptions.map((o) => o.value).join(" · ")}</p>
                      <p className="mt-1 text-sm">{formatPrice(it.price)}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button aria-label="Remove" onClick={() => removeItem(it.variantId)}><Trash2 className="h-4 w-4" /></button>
                      <div className="flex items-center gap-2 border px-1">
                        <button aria-label="Decrease" onClick={() => updateQuantity(it.variantId, it.quantity - 1)}><Minus className="h-3 w-3" /></button>
                        <span className="w-5 text-center text-sm">{it.quantity}</span>
                        <button aria-label="Increase" onClick={() => updateQuantity(it.variantId, it.quantity + 1)}><Plus className="h-3 w-3" /></button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-4 border-t p-4">
              <div className="flex justify-between font-bold"><span>Total</span><span>{formatPrice({ amount: String(total), currencyCode: items[0]?.price.currencyCode ?? "NGN" })}</span></div>
              <button onClick={checkout} disabled={isLoading || isSyncing} className="flex w-full items-center justify-center bg-primary px-6 py-4 text-sm font-bold text-primary-foreground disabled:opacity-60">
                {isLoading || isSyncing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Checkout"}
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
