import { LegalPage } from "@/components/LegalPage";
import { siteConfig } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | All In One Holidays",
  description: "How All In One Holidays collects, uses and protects the details you share through this website, WhatsApp, phone and email when you plan a trip.",
  path: "/privacy-policy",
});

const { name, email, address, phones, analyticsId } = siteConfig;
const mail = <a href={`mailto:${email}`} className="link">{email}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="25 December 2026"
      intro={`This policy explains what ${name} does with the personal details you share with us.`}
      sections={[
        { heading: "What we collect", body: <><p>When you send an enquiry we receive the details you enter: your name, mobile number, email address if you give one, travel date, number of travellers, destination, package and message.</p><p>If you book, we may also need ID details for hotels, checkpoints or permits. We ask for these separately and only when they are required.</p></> },
        { heading: "How the enquiry form works", body: <p>When you press send, this website emails your details to our Gmail inbox so that we can reply to you. The website itself does not keep a copy.</p> },
        { heading: "How we use your details", body: <p>We use them to answer your enquiry, prepare a quote, arrange your trip and contact you while you travel. We do not sell your personal details.</p> },
        { heading: "Who we share them with", body: <p>We share only what is needed with the hotels, houseboats, drivers and authorities involved in your booking. We may also share information when the law requires it.</p> },
        { heading: "Other services", body: <p>WhatsApp, Gmail, Google Maps, Instagram and Facebook have their own privacy policies. Our contact page shows a Google map, which may set cookies. {analyticsId ? "We use Google Analytics to understand how visitors use the site, and it sets cookies for that purpose." : "We do not use analytics or advertising cookies on this website."}</p> },
        { heading: "How long we keep information", body: <p>We keep enquiry and booking records for as long as we need them to serve you and to meet tax and legal duties, and then delete them.</p> },
        { heading: "Your choices", body: <p>You can ask to see, correct or delete the details we hold about you, or withdraw your consent, by writing to {mail}.</p> },
        { heading: "Contact", body: <p>{name}, {address.full}. Phone: {phones[0].display}. Email: {mail}.</p> },
      ]}
    />
  );
}
