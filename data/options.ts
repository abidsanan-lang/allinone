import { destinations } from "./destinations";
import { packages } from "./packages";

/** Names only, so client components do not ship the full content files. */
export const inquiryOptions = {
  destinations: destinations.map((d) => d.name),
  packages: packages.map((p) => p.title),
};

export const durationOptions = [
  { value: "5", label: "5 days" },
  { value: "6", label: "6 days" },
  { value: "7", label: "7 days" },
];
