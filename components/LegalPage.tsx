import { PageHero } from "./PageHero";

export type LegalSection = { heading: string; body: React.ReactNode };

export function LegalPage({ title, path, updated, intro, sections }: { title: string; path: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ name: title, href: path }]} />
      <div className="wrap py-10">
        <div className="max-w-[46rem]">
          <p className="text-ink-soft">Last updated {updated}</p>
          <p className="mt-3 text-lg leading-relaxed">{intro}</p>
          {sections.map((s) => (
            <section key={s.heading} className="mt-7">
              <h2 className="text-2xl">{s.heading}</h2>
              <div className="mt-2 grid gap-3 leading-relaxed">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
