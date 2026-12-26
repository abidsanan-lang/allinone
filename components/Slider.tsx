"use client";

import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const step = (track: HTMLElement) => {
  const [a, b] = track.children as unknown as HTMLElement[];
  return a && b ? b.offsetLeft - a.offsetLeft : 0;
};
const goTo = (track: HTMLElement | null, index: number) =>
  track?.scrollTo({ left: index * step(track), behavior: reducedMotion() ? "instant" : "smooth" });

/** Swipeable card slider with one dot per stop. It moves by itself until the visitor uses it, and rests under the pointer. */
export function Slider({ label, interval = 4000, children }: { label: string; interval?: number; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const resting = useRef(false);
  const [playing, setPlaying] = useState(true);
  const [stops, setStops] = useState(1);
  const [current, setCurrent] = useState(0);

  const pick = (index: number) => {
    setPlaying(false);
    goTo(track.current, (index + stops) % stops);
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const size = step(el);
      if (!size) return;
      setStops(Math.round((el.scrollWidth - el.clientWidth) / size) + 1);
      setCurrent(Math.round(el.scrollLeft / size));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  useEffect(() => {
    if (!playing || stops < 2 || reducedMotion()) return;
    const timer = setInterval(() => {
      if (!resting.current && !document.hidden) goTo(track.current, (current + 1) % stops);
    }, interval);
    return () => clearInterval(timer);
  }, [playing, stops, current, interval]);

  const arrow = "grid size-11 place-items-center rounded-full border-2 border-line bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onPointerEnter={() => { resting.current = true; }} onPointerLeave={() => { resting.current = false; }} onFocus={() => { resting.current = true; }} onBlur={() => { resting.current = false; }}>
      <ul ref={track} onTouchMove={() => setPlaying(false)} className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-5 [scrollbar-width:none] sm:-mx-3.5 sm:scroll-px-3.5 sm:px-3.5">
        {Children.map(children, (child) => (
          <li className="grid w-[72%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">{child}</li>
        ))}
      </ul>
      {stops > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous" onClick={() => pick(current - 1)} className={arrow}><ChevronLeft className="size-6" aria-hidden="true" /></button>
          <div className="flex items-center">
            {Array.from({ length: stops }, (_, i) => (
              <button key={i} type="button" aria-label={`Slide ${i + 1} of ${stops}`} aria-current={i === current || undefined} onClick={() => pick(i)} className="group/dot grid size-6 place-items-center">
                <span className={`rounded-full transition-all ${i === current ? "size-4 bg-navy" : "size-3 bg-navy/25 group-hover/dot:bg-navy/50"}`} />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Next" onClick={() => pick(current + 1)} className={arrow}><ChevronRight className="size-6" aria-hidden="true" /></button>
        </div>
      )}
    </div>
  );
}
