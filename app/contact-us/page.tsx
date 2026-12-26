import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/Icons";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { inquiryOptions } from "@/data/options";
import { siteConfig, whatsappLink } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us: Plan Your Kashmir Trip | All In One Holidays",
  description: "Call, WhatsApp or email All In One Holidays in Khawaja Bagh, Baramulla. Send your travel dates and group size for a customized Kashmir tour quote.",
  path: "/contact-us",
});

export default function ContactPage() {
  const { address, email, maps, name, owner, phones, registration, social } = siteConfig;
  return (
    <>
      <PageHero title="Contact us" text="Tell us when you want to travel and who is coming. We will help with the rest." crumbs={[{ name: "Contact Us", href: "/contact-us" }]} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>
            <h2 className="h2">Talk to us</h2>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-4"><WhatsAppIcon /> Chat on WhatsApp</a>
            <address className="mt-5 grid gap-4 not-italic">
              <div className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-green" aria-hidden="true" />
                <div><h3>Phone</h3><ul>{phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="inline-block py-1 text-lg hover:text-green">{p.display}</a></li>)}</ul></div>
              </div>
              <div className="flex gap-3"><Mail className="mt-0.5 size-5 shrink-0 text-green" aria-hidden="true" />
                <div><h3>Email</h3><a href={`mailto:${email}`} className="inline-block py-1 break-all hover:text-green">{email}</a></div>
              </div>
              <div className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-green" aria-hidden="true" />
                <div><h3>Office</h3><p className="py-1">{name}<br />{address.full}</p><a href={maps.link} target="_blank" rel="noopener noreferrer" className="link inline-block py-1">Open in Google Maps</a></div>
              </div>
            </address>
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 text-[0.9375rem]">
              <div><dt className="text-ink-soft">Owner</dt><dd className="font-semibold text-navy">{owner}</dd></div>
              <div><dt className="text-ink-soft">{registration.authority} registration</dt><dd className="font-semibold text-navy">{registration.number}</dd></div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-line"><InstagramIcon /> Instagram</a>
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-line"><FacebookIcon /> Facebook</a>
            </div>
          </div>
          <div id="inquiry" className="self-start rounded-lg border border-line bg-ivory p-5 sm:p-7">
            <h2 className="h2">Send an enquiry</h2>
            <p className="mt-1.5 mb-5 text-ink-soft">Approximate dates are fine. You can change anything later.</p>
            <InquiryForm {...inquiryOptions} />
          </div>
        </div>
      </section>
      <section aria-label="Office location" className="border-t border-line">
        <iframe src={maps.embed} title={`Map of ${address.full}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-80 w-full border-0 bg-navy-tint sm:h-96" />
      </section>
    </>
  );
}
