import { BadgeCheck, CarFront, Headset, IndianRupee, MapPinned, Route, UserRoundCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";

const reasons = [
  { icon: MapPinned, title: "Local Kashmir travel experts", text: "Our office is in Baramulla. We plan with first-hand knowledge of the valley." },
  { icon: Route, title: "Customized tour packages", text: "Change the route, hotels or pace of any tour before you confirm." },
  { icon: UserRoundCheck, title: "Personalized travel assistance", text: "Help with gondola tickets, meals, special occasions and older guests." },
  { icon: CarFront, title: "Comfortable transportation", text: "A private vehicle sized to your group, with a driver for the route." },
  { icon: IndianRupee, title: "Transparent pricing", text: "Your quote lists what is included and what you pay on the spot." },
  { icon: Headset, title: "Dedicated customer support", text: "Reach us by phone or WhatsApp before and during your trip." },
];

export function TrustSection() {
  return (
    <section className="section bg-ivory" aria-labelledby="why">
      <div className="wrap grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
        <div className="lattice flex flex-col justify-between rounded-lg p-6 text-white">
          <div>
            <BadgeCheck className="size-9 text-leaf" aria-hidden="true" />
            <p className="mt-3 font-display text-2xl leading-snug">Registered with {siteConfig.registration.authority}</p>
          </div>
          <dl className="mt-6">
            <dt className="text-sm text-white/85">Registration number</dt>
            <dd className="text-[1.75rem] font-semibold tracking-wide">{siteConfig.registration.number}</dd>
          </dl>
        </div>
        <div>
          <h2 id="why" className="h2">Why choose {siteConfig.name}</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <Icon className="mt-0.5 size-6 shrink-0 text-green" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p className="mt-0.5 text-[0.9375rem] leading-snug text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
