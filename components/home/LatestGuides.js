import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { guides } from "@/data/guides";

export default function LatestGuides() {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guides"
          title="Buying advice & how-tos"
          description="Not sure which earbuds suit you? Start with our plain-language guides."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {guides.slice(0, 3).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-blue-300"
            >
              <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
                {guide.readingMinutes} min read
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
                {guide.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                {guide.excerpt}
              </p>
              <span className="mt-4 text-sm font-semibold text-blue-600">
                Read guide →
              </span>
            </Link>
          ))}
        </div>
        <div className="text-center">
          <Link href="/guides" className="text-sm font-semibold text-blue-600 hover:underline">
            View all guides
          </Link>
        </div>
      </div>
    </section>
  );
}
