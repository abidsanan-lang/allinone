import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { pngSize, publicFile } from "@/lib/assets";

/**
 * The official round logo, unaltered. The header shows the company name beside it,
 * because the lettering inside the badge is too small to read at that size.
 * Without public/images/logo.png only the name is shown.
 */
export function Logo({ large = false }: { large?: boolean }) {
  const { logo } = siteConfig.images;
  const size = publicFile(logo) && pngSize(logo);
  if (size && large) {
    return <Image src={logo} alt={`${siteConfig.name} logo`} {...size} sizes="96px" className="h-auto w-24" />;
  }
  return (
    <span className="flex items-center gap-2.5">
      {size && <Image src={logo} alt="" {...size} sizes="80px" loading="eager" className="h-14 w-auto sm:h-16" />}
      <span className={`font-display text-xl leading-none whitespace-nowrap sm:text-[1.375rem] ${large ? "text-white" : "text-navy"} ${size ? "lg:max-xl:sr-only" : ""}`}>{siteConfig.name}</span>
    </span>
  );
}
