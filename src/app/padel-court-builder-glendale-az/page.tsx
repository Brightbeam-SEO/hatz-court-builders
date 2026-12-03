import { generatePmServiceMetadata, PmServicePage } from "@/lib/pm-service-page-route";

const SLUG = "padel-court-builder-glendale-az";

export const generateMetadata = () => generatePmServiceMetadata(SLUG);

export const dynamic = "force-dynamic";

export default function PadelCourtBuilderGlendaleAzPage() {
  return <PmServicePage slug={SLUG} />;
}
