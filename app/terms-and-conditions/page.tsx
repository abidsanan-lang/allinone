import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | All In One Holidays",
  description: "Terms for using this website and booking Kashmir tours with All In One Holidays: quotes, payments, changes, cancellations, documents and weather.",
  path: "/terms-and-conditions",
});

const { name, address, email, registration } = siteConfig;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      updated="25 December 2026"
      intro={`These terms apply when you use this website or book a tour with ${name}. The written confirmation we send for your booking takes priority over general information on this site.`}
      sections={[
        { heading: "About us", body: <p>{name} is a travel agency at {address.full}, registered with {registration.authority} under number {registration.number}.</p> },
        { heading: "Prices and quotes", body: <p>Prices on this website are starting prices and may be indicative. Your final price depends on dates, group size, hotels and vehicle. It is fixed only when we confirm it to you in writing.</p> },
        { heading: "Bookings and payment", body: <p>A booking is made when you accept our written quote and pay the advance stated in it. The quote also gives the date for the balance. Please confirm payment details with us by phone, on a number listed on this website, before you transfer money.</p> },
        { heading: "Changes and cancellations", body: <p>Cancellation charges depend on the hotels, dates and services booked, and are set out in your quote. Tell us in writing as early as you can. We pass on any amount that suppliers refund, after the charges stated in your quote.</p> },
        { heading: "Weather, roads and access", body: <p>Snow, landslides, security orders and other events outside our control can close roads or destinations. We will suggest a reasonable alternative. Extra nights, transport or flight changes caused by such events are paid by the traveller.</p> },
        { heading: "Documents and permits", body: <p>Every guest must carry valid original photo ID. Foreign nationals need a passport and visa, and may need prior permission for some areas. We can guide you, but permission is granted only by the authorities.</p> },
        { heading: "Health and safety", body: <p>Some destinations are at high altitude. Tell us about medical conditions before you book and follow the advice of drivers, guides and operators. Activities such as skiing, rafting and pony rides are run by independent operators. We recommend travel insurance.</p> },
        { heading: "Website content", body: <p>We work to keep this website accurate, but seasons, fares and rules change. Check important details with us before you rely on them. Some pictures are illustrative, and photos may not match conditions on your dates.</p> },
        { heading: "Governing law", body: <p>These terms are governed by the laws of India, and disputes are subject to the courts of Jammu &amp; Kashmir.</p> },
        { heading: "Questions", body: <p>Write to <a href={`mailto:${email}`} className="link">{email}</a>.</p> },
      ]}
    />
  );
}
