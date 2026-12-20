import { contactEmail } from "@/data/site";

export function buildMailto(subject, body) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
