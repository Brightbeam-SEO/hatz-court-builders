import { generatePmServiceMetadata, PmServicePage } from "@/lib/pm-service-page-route";

const SLUG = "tennis-court-construction-glendale-az";

export const generateMetadata = () => generatePmServiceMetadata(SLUG);

export const dynamic = "force-dynamic";

export default function TennisCourtConstructionGlendaleAzPage() {
  return <PmServicePage slug={SLUG} />;
}
