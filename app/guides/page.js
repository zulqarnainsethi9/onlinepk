import Link from "next/link";
import AdSense from "@/components/ads/AdSense";
import SectionHeading from "@/components/ui/SectionHeading";
import { guides } from "@/data/guides";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Guides",
  description:
    "Buying guides and how-tos for wireless earbuds: choosing the right pair, ANC vs ENC, pairing, care and battery tips.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <section className="py-14 sm:py-16">
      <AdSense />
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="left"
          eyebrow="Guides"
          title="Wireless earbud guides & how-tos"
          description="Plain-language advice to help you choose, set up and look after your earbuds, whether or not you buy from us."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-blue-300 sm:p-8"
            >
              <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                {formatDate(guide.updated)} · {guide.readingMinutes} min read
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-zinc-900">
                <Link href={`/guides/${guide.slug}`} className="hover:text-blue-600">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-zinc-600">
                {guide.excerpt}
              </p>
              <Link
                href={`/guides/${guide.slug}`}
                className="mt-5 text-sm font-semibold text-blue-600 hover:underline"
              >
                Read guide →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
