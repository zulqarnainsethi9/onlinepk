import Link from "next/link";
import { notFound } from "next/navigation";
import AdSense from "@/components/ads/AdSense";
import ProseSection from "@/components/content/ProseSection";
import { getGuideBySlug, guides } from "@/data/guides";
import { getProductBySlug } from "@/data/products";
import { siteConfig } from "@/data/site";
import { formatDate, formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const products = (guide.relatedProducts || [])
    .map(getProductBySlug)
    .filter(Boolean);
  const moreGuides = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <article className="py-10 sm:py-14">
      <AdSense />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-zinc-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/guides" className="hover:text-blue-600">
                Guides
              </Link>
            </li>
          </ol>
        </nav>

        <header className="space-y-4 border-b border-zinc-200 pb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            {guide.title}
          </h1>
          <p className="text-lg leading-relaxed text-zinc-600">{guide.excerpt}</p>
          <p className="text-sm text-zinc-500">
            By the {siteConfig.name} team · Updated{" "}
            <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> ·{" "}
            {guide.readingMinutes} min read
          </p>
        </header>

        <div className="mt-8 space-y-6">
          {guide.sections.map((section, index) => (
            <ProseSection key={section.heading || index} section={section} />
          ))}
        </div>

        {products.length > 0 ? (
          <aside className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-zinc-900">
              Earbuds mentioned in this guide
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="block rounded-xl border border-zinc-200 p-4 transition-colors hover:border-blue-300"
                  >
                    <p className="font-medium text-zinc-900">{product.name}</p>
                    <p className="mt-1 text-sm text-blue-600">
                      {formatPrice(product.price)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        {moreGuides.length > 0 ? (
          <section className="mt-12 border-t border-zinc-200 pt-8">
            <h2 className="text-lg font-semibold text-zinc-900">More guides</h2>
            <ul className="mt-4 space-y-3">
              {moreGuides.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/guides/${item.slug}`}
                    className="font-medium text-blue-600 hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
