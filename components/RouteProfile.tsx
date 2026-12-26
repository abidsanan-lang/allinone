import type { ItineraryDay } from "@/data/packages";

const W = 640;

function points(days: ItineraryDay[], h: number, top: number, bottom: number, pad: number) {
  const lo = 1400;
  const hi = 3400;
  return days.map((d, i) => ({
    x: pad + (i * (W - pad * 2)) / (days.length - 1),
    y: top + (1 - (Math.min(hi, d.altitude) - lo) / (hi - lo)) * (h - top - bottom),
  }));
}

/** Day-by-day height of the route: shows at a glance how far you climb and where you rest. */
export function RouteProfile({ days }: { days: ItineraryDay[] }) {
  const h = 150;
  const p = points(days, h, 34, 12, W / days.length / 2);
  const line = p.map((q) => `${q.x},${q.y}`).join(" ");
  const summary = days.map((d, i) => `Day ${i + 1}, ${d.place}, ${d.altitude} metres`).join("; ");
  return (
    <figure className="rounded-lg border border-line bg-ivory p-4 sm:p-5">
      <figcaption className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="font-semibold text-navy">Your route by height</span>
        <span className="text-sm text-ink-soft">Main stop each day, approximate metres above sea level</span>
      </figcaption>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Route height chart, scrollable on small screens">
        <div className="min-w-[34rem]">
          <svg viewBox={`0 0 ${W} ${h}`} className="h-auto w-full" role="img" aria-label={summary}>
            <polygon points={`${p[0].x},${h} ${line} ${p[p.length - 1].x},${h}`} className="fill-leaf-tint" />
            <polyline points={line} fill="none" className="stroke-green" strokeWidth="2.5" strokeLinejoin="round" />
            {p.map((q, i) => (
              <g key={i}>
                <circle cx={q.x} cy={q.y} r="5" className="fill-white stroke-green" strokeWidth="2.5" />
                <text x={q.x} y={q.y - 13} textAnchor="middle" className="fill-navy stroke-ivory text-[13px] font-semibold" strokeWidth="5" paintOrder="stroke">{days[i].altitude.toLocaleString("en-IN")} m</text>
              </g>
            ))}
          </svg>
          <ol className="grid text-center text-sm" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }} aria-hidden="true">
            {days.map((d, i) => (
              <li key={i} className="px-0.5 pt-2 leading-tight">
                <span className="block text-ink-soft">Day {i + 1}</span>
                <span className="font-semibold text-navy">{d.place}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}
