import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageShell } from "@/components/site/Layout";
import { AddToCart } from "@/components/site/AddToCart";
import { fetchProduct, formatPrice } from "@/lib/shopify";

const productQuery = (handle: string) => queryOptions({ queryKey: ["shopify", "product", handle], queryFn: () => fetchProduct(handle) });

export const Route = createFileRoute("/product/$handle")({
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(productQuery(params.handle));
    if (!p) throw notFound();
    return { title: p.node.title, description: p.node.description, image: p.node.images.edges[0]?.node.url };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.title} — Ayari Shop` : "Product — Ayari Shop";
    const d = loaderData?.description?.slice(0, 155) || "Ayari merch.";
    return { meta: [
      { title: t }, { name: "description", content: d },
      { property: "og:title", content: t }, { property: "og:description", content: d },
      { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData?.image ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }] : []),
    ] };
  },
  component: Product,
  notFoundComponent: () => <PageShell><div className="px-5 pb-28 pt-48 text-center md:px-10"><h1 className="text-6xl">Not found</h1><Link to="/shop" className="mt-6 inline-block underline">Back to shop</Link></div></PageShell>,
});

function Product() {
  const { handle } = Route.useParams();
  const { data: p } = useSuspenseQuery(productQuery(handle));
  const [vi, setVi] = useState(0);
  const [ii, setIi] = useState(0);
  if (!p) return null;
  const variants = p.node.variants.edges.map((e) => e.node);
  const v = variants[vi];
  const images = p.node.images.edges.map((e) => e.node);
  return (
    <PageShell>
      <section className="px-5 pb-28 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <div className="aspect-[4/5] overflow-hidden bg-muted">{images[ii] && <img src={images[ii].url} alt={images[ii].altText ?? p.node.title} className="h-full w-full object-cover" />}</div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2">
                {images.map((im, i) => <button key={im.url} onClick={() => setIi(i)} aria-label={`Image ${i + 1}`} className={`h-20 w-16 overflow-hidden border-2 ${i === ii ? "border-primary" : "border-transparent"}`}><img src={im.url} alt="" className="h-full w-full object-cover" /></button>)}
              </div>
            )}
          </div>
          <div>
            <Link to="/shop" className="eyebrow text-primary">← Shop</Link>
            <h1 className="mt-6 text-5xl md:text-7xl">{p.node.title}</h1>
            <p className="mt-4 text-2xl font-bold">{v ? formatPrice(v.price) : formatPrice(p.node.priceRange.minVariantPrice)}</p>
            {variants.length > 1 && (
              <div role="group" aria-label="Options" className="mt-8 flex flex-wrap gap-2">
                {variants.map((x, i) => (
                  <button key={x.id} aria-pressed={i === vi} onClick={() => setVi(i)} disabled={!x.availableForSale}
                    className={`border px-4 py-2 text-sm font-bold disabled:opacity-40 ${i === vi ? "border-primary bg-primary text-primary-foreground" : ""}`}>{x.title}</button>
                ))}
              </div>
            )}
            <AddToCart product={p} variant={v} className="mt-8 w-full md:w-auto" />
            <p className="mt-10 whitespace-pre-line text-muted-foreground">{p.node.description}</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
