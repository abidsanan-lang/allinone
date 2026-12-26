import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | All In One Holidays" };

export default function NotFound() {
  return (
    <section className="lattice">
      <div className="wrap flex min-h-[26rem] flex-col items-start justify-center py-12">
        <h1 className="text-4xl text-white sm:text-5xl">This page is off the map</h1>
        <p className="mt-3 text-lg text-white/85">The link may be old or mistyped. These will get you back on route.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/kashmir-packages" className="btn btn-navy">Explore Packages</Link>
          <Link href="/" className="btn btn-light">Go to homepage</Link>
        </div>
      </div>
    </section>
  );
}
