import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { PageShell, PageIntro } from "@/components/site/Layout";
import { AddToCart } from "@/components/site/AddToCart";
import { fetchProducts, formatPrice } from "@/lib/shopify";

export const productsQuery = queryOptions({ queryKey: ["shopify", "products"], queryFn: () => fetchProducts(50) });

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [
    { title: "Shop Ayari merch" },
    { name: "description", content: "Ayari merch and limited releases, made to keep after the doors close." },
    { property: "og:title", content: "Ayari — Shop" },
    { property: "og:description", content: "Ayari merch and limited releases." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery),
  component: Shop,
  errorComponent: () => <PageShell><PageIntro eyebrow="Shop" title="Merch is" italic="resting." ><p>We couldn't load the shop right now. Please try again shortly.</p></PageIntro></PageShell>,
});

function Shop() {
  const { data: products } = useSuspenseQuery(productsQuery);
  return (
    <PageShell>
      <PageIntro eyebrow="Shop" title="Ayari" italic="merch.">
        <p>Pieces made to keep — so a moment lives on after the doors close.</p>
      </PageIntro>
      <section className="px-5 pb-28 md:px-10">
        <div className="mx-auto max-w-7xl">
          {products.length === 0 ? (
            <p className="border-t pt-10 text-xl text-muted-foreground">There are no Ayari pieces available right now. Check back for future releases.</p>
          ) : (
            <div className="grid gap-x-8 gap-y-16 border-t pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => {
                const img = p.node.images.edges[0]?.node;
                return (
                  <article key={p.node.id} className="group">
                    <Link to="/product/$handle" params={{ handle: p.node.handle }} className="block">
                      <div className="aspect-[4/5] overflow-hidden bg-muted">
                        {img && <img src={img.url} alt={img.altText ?? p.node.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h2 className="text-2xl transition group-hover:text-primary">{p.node.title}</h2>
                        <span className="font-bold">{formatPrice(p.node.priceRange.minVariantPrice)}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.node.description}</p>
                    </Link>
                    <AddToCart product={p} className="mt-4" />
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
