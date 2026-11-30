import AdFreeGuard from "@/components/ads/AdFreeGuard";
import ProseSection from "@/components/content/ProseSection";
import { formatDate } from "@/lib/utils";

// Simple long-form layout for policy and help pages.
export default function InfoPage({ eyebrow, title, intro, updated, sections, children }) {
  return (
    <section className="py-14 sm:py-16">
      <AdFreeGuard />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="space-y-4 border-b border-zinc-200 pb-8">
          {eyebrow ? (
            <p className="text-sm font-medium tracking-wide text-blue-600 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
            {title}
          </h1>
          {intro ? (
            <p className="text-lg leading-relaxed text-zinc-600">{intro}</p>
          ) : null}
          {updated ? (
            <p className="text-sm text-zinc-500">
              Last updated <time dateTime={updated}>{formatDate(updated)}</time>
            </p>
          ) : null}
        </header>
        <div className="mt-8 space-y-6">
          {sections?.map((section, index) => (
            <ProseSection key={section.heading || index} section={section} />
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}
