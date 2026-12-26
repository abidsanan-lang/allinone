import type { Faq } from "@/data/faqs";
import { faqSchema } from "@/lib/schema";
import { Accordion } from "./Accordion";
import { JsonLd } from "./JsonLd";

export function FAQ({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map((f) => (
        <Accordion key={f.question} title={f.question}><p>{f.answer}</p></Accordion>
      ))}
      <JsonLd data={faqSchema(faqs)} />
    </div>
  );
}
