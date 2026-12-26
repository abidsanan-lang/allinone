import { Fragment } from "react";

/** Short words separated by round dots. */
export function DotList({ items, className = "" }: { items: (string | undefined)[]; className?: string }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-1.5 ${className}`}>
      {items.map((t, i) => (
        <Fragment key={t}>
          {i > 0 && <span className="size-1 shrink-0 rounded-full bg-current" />}
          <span>{t}</span>
        </Fragment>
      ))}
    </span>
  );
}
