import LegalPage from "@/components/LegalPage";
import { legalPages } from "@/data/legalPages";

export const metadata = { title: legalPages.accessibility.title };

export default function AccessibilityPage() {
  return <LegalPage page={legalPages.accessibility} />;
}
