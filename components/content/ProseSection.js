// Renders a structured content section: { heading?, paragraphs?, list?, steps? }
export default function ProseSection({ section }) {
  return (
    <section className="space-y-4">
      {section.heading ? (
        <h2 className="pt-4 text-2xl font-semibold tracking-tight text-zinc-900">
          {section.heading}
        </h2>
      ) : null}
      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="leading-relaxed text-zinc-700">
          {paragraph}
        </p>
      ))}
      {section.list?.length ? (
        <ul className="list-disc space-y-2 pl-6 leading-relaxed text-zinc-700 marker:text-blue-600">
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.steps?.length ? (
        <ol className="list-decimal space-y-2 pl-6 leading-relaxed text-zinc-700 marker:font-semibold marker:text-blue-600">
          {section.steps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}
