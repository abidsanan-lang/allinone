import { TriangleAlert } from "lucide-react";

export function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="flex gap-3 rounded-2xl border border-notice-line bg-notice p-4">
      <TriangleAlert className="mt-0.5 size-5 shrink-0 text-navy" aria-hidden="true" />
      <div><p className="font-semibold text-navy">{title}</p><p className="mt-0.5">{children}</p></div>
    </aside>
  );
}
