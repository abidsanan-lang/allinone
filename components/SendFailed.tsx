import { enquiryGmail, enquiryMailto, type Inquiry } from "@/lib/inquiry";

/** Shown when an enquiry could not be emailed: other ways to send the same details. */
export function SendFailed({ values }: { values: Inquiry }) {
  return (
    <p role="alert" className="mt-3 rounded-md bg-notice p-3 text-sm">
      Your enquiry was not sent. Try again in a minute, or send it from <a className="link" href={enquiryMailto(values)}>your email app</a> or <a className="link" href={enquiryGmail(values)} target="_blank" rel="noopener noreferrer">Gmail</a>.
    </p>
  );
}
