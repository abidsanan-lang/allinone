import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const hasSamples = testimonials.some((t) => t.sample);
  return (
    <section className="later section" aria-labelledby="reviews">
      <div className="wrap">
        <h2 id="reviews" className="h2">What our guests say</h2>
        {hasSamples && <p className="mt-2 text-ink-soft">These are sample layouts. Real guest reviews will appear here once we have permission to publish them.</p>}
        <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col border-t-2 border-green pt-4">
              {t.sample && <p className="mb-2 self-start rounded bg-notice px-2 py-0.5 text-sm font-semibold text-ink">Sample review</p>}
              <blockquote className="font-display text-lg leading-relaxed text-navy">{t.quote}</blockquote>
              <figcaption className="mt-3 text-[0.9375rem] text-ink-soft"><span className="font-semibold text-ink">{t.name}</span>, {t.trip}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
