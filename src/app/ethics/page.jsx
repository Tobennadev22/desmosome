import LegalPage from "@/components/LegalPage";
import { legalPages } from "@/data/legalPages";

export const metadata = { title: legalPages.ethics.title };

export default function EthicsPage() {
  return <LegalPage page={legalPages.ethics} />;
}
