import Link from "next/link";
import { whatsappLink } from "@/lib/config";
import { WhatsAppIcon } from "./Icons";

export function CTA({ title = "Your Kashmir Journey Starts Here", text = "Let us help you plan a memorable Kashmir holiday.", message, packagesHref = "/kashmir-packages" }: { title?: string; text?: string; message?: string; packagesHref?: string }) {
  return (
    <section className="bg-navy">
      <div className="wrap flex flex-col gap-4 py-6 sm:py-7 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="h2 text-white">{title}</h2>
          <p className="mt-1 text-white/85">{text}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 *:max-sm:!px-2 sm:flex">
          <Link href={packagesHref} className="btn btn-light">Explore Packages</Link>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-white"><WhatsAppIcon /> Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
