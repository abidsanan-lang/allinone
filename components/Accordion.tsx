import { Plus } from "lucide-react";

/** Native <details>: works without JavaScript and keeps the text in the HTML. */
export function Accordion({ title, children, open = false, meta }: { title: string; children: React.ReactNode; open?: boolean; meta?: string }) {
  return (
    <details open={open} className="accordion border-b border-line">
      <summary className="flex min-h-13 items-center justify-between gap-4 py-3">
        <span>
          {meta && <span className="mr-2.5 font-semibold text-green">{meta}</span>}
          <span className="font-semibold text-navy">{title}</span>
        </span>
        <Plus className="accordion-icon size-5 shrink-0 text-green transition-transform" aria-hidden="true" />
      </summary>
      <div className="max-w-[70ch] pb-4 leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}
