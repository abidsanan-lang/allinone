"use client";

import { useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { Heart, Search } from "lucide-react";
import { useSaved } from "@/lib/saved";

export type ExplorerItem = { key: string; text: string; destinations: string[]; days: number; card: React.ReactNode };
type Option = { value: string; label: string };

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
const setSearch = (search: string) => {
  window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  listeners.forEach((listener) => listener());
};

/** Filters live in the URL, so a filtered list can be shared and the hero search can link to one. */
export function PackageExplorer({ items, destinations, durations }: { items: ExplorerItem[]; destinations: Option[]; durations: Option[] }) {
  // Next.js applies URL changes with a delay, which drops letters while typing. So the filters are read straight
  // from the address bar, and useSearchParams only re-renders this list when a link changes the URL.
  useSearchParams();
  const params = new URLSearchParams(useSyncExternalStore(subscribe, () => window.location.search, () => ""));
  const q = params.get("q") ?? "";
  const destination = params.get("destination") ?? "";
  const days = params.get("days") ?? "";
  const onlySaved = params.get("saved") === "1";
  const saved = useSaved();

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearch(next.toString());
  };
  const clear = () => setSearch("");

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter(
    (i) => (!destination || i.destinations.includes(destination)) && (!days || i.days === Number(days)) && words.every((w) => i.text.includes(w)) && (!onlySaved || saved.includes(i.key)),
  );
  const filtered = Boolean(q || destination || days || onlySaved);

  return (
    <>
      <div role="search" className="grid gap-3 rounded-lg border border-line bg-ivory p-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <label htmlFor="pkg-q" className="mb-1 block text-sm font-semibold text-navy">Search packages</label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input id="pkg-q" type="search" value={q} onChange={(e) => update("q", e.target.value)} placeholder="Try honeymoon, snow or houseboat" className="field !pl-9" />
          </div>
        </div>
        <div>
          <label htmlFor="pkg-d" className="mb-1 block text-sm font-semibold text-navy">Destination</label>
          <select id="pkg-d" value={destination} onChange={(e) => update("destination", e.target.value)} className="field">
            <option value="">All destinations</option>
            {destinations.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="pkg-t" className="mb-1 block text-sm font-semibold text-navy">Duration</label>
          <select id="pkg-t" value={days} onChange={(e) => update("days", e.target.value)} className="field">
            <option value="">Any duration</option>
            {durations.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-4 flex min-h-8 items-center justify-between gap-4">
        <p role="status" className="text-ink-soft">{shown.length} of {items.length} packages</p>
        <div className="flex items-center gap-4">
          {(saved.length > 0 || onlySaved) && (
            <button type="button" aria-pressed={onlySaved} onClick={() => update("saved", onlySaved ? "" : "1")} className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold transition-colors ${onlySaved ? "border-navy bg-navy text-white" : "border-line text-navy hover:border-navy"}`}>
              <Heart className="size-4" aria-hidden="true" />Saved ({saved.length})
            </button>
          )}
          {filtered && <button type="button" onClick={clear} className="link py-1">Clear filters</button>}
        </div>
      </div>
      {/* Cards are hidden, not removed, so filters stay quick on slow phones. */}
      <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => <div key={i.key} hidden={!shown.includes(i)}>{i.card}</div>)}
      </div>
      {shown.length === 0 && (
        <div className="mt-3 rounded-lg border border-line p-8 text-center">
          <p className="text-lg font-semibold text-navy">No package matches those filters</p>
          <p className="mt-1 text-ink-soft">Clear a filter, or ask us to build a trip around your dates.</p>
          <button type="button" onClick={clear} className="btn btn-navy mt-4">Show all packages</button>
        </div>
      )}
    </>
  );
}
