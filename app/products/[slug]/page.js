import Link from "next/link";
import AdSense from "@/components/ads/AdSense";
import ProductDetail from "@/components/products/ProductDetail";
import { guides } from "@/data/guides";
import { getProductBySlug, getProductSlugs } from "@/data/products";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product",
      description: `Product details, price, and photos from ${siteConfig.name}.`,
    };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.image ? [product.image] : [],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  // Built-in products are rendered fully on the server so crawlers (and the
  // AdSense reviewer) see real content instead of a loading placeholder.
  // Products added later through the store dashboard still render on the
  // client via the catalog provider.
  const builtin = getProductBySlug(slug);
  const relatedGuides = guides.filter((guide) =>
    guide.relatedProducts?.includes(slug),
  );

  return (
    <>
      {builtin ? <AdSense /> : null}
      <ProductDetail slug={slug} />
      {builtin && relatedGuides.length > 0 ? (
        <section className="pb-14 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
                Helpful reading before you buy
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {relatedGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="block rounded-xl border border-zinc-200 p-4 transition-colors hover:border-blue-300"
                    >
                      <p className="font-medium text-zinc-900">{guide.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                        {guide.excerpt}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
