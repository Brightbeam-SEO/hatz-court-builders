import { pmServicePagePath } from "@/lib/pm-service-pages";

/** Court builder location pages. */
export const PROPERTY_MANAGEMENT_SERVICE_SLUGS = [
  "court-builders-boise-id",
  "pickleball-court-builder-boise-id",
  "court-builder-meridian-id",
  "court-builder-nampa-id",
  "court-builder-caldwell-id",
  "court-builder-middleton-id",
  "court-builder-star-id",
  "court-builder-eagle-id",
  "court-builder-scottsdale-az",
  "tennis-court-contractor-scottsdale-az",
  "basketball-court-installation-scottsdale-az",
  "pickleball-court-installation-scottsdale-az",
  "bocce-court-builder-scottsdale-az",
  "padel-court-builder-scottsdale-az",
  "court-builder-phoenix-az",
  "pickleball-court-builder-phoenix-az",
  "tennis-court-builders-phoenix-az",
  "basketball-court-construction-phoenix-az",
  "bocce-court-installation-phoenix-az",
  "padel-court-builder-phoenix-az",
  "court-builder-mesa-az",
  "pickleball-court-builders-mesa-az",
  "court-builder-gilbert-az",
  "tennis-court-contractor-gilbert-az",
  "basketball-court-installation-gilbert-az",
  "pickleball-court-builder-gilbert-az",
  "bocce-court-installation-gilbert-az",
  "padel-court-builder-gilbert-az",
  "court-builder-chandler-az",
  "basketball-court-builder-chandler-az",
  "tennis-court-builder-chandler-az",
  "pickleball-court-builder-chandler-az",
  "padel-court-builder-chandler-az",
  "bocce-court-builder-chandler-az",
  "racquetball-courts-chandler-az",
  "court-builder-glendale-az",
  "basketball-court-builder-glendale-az",
  "tennis-court-construction-glendale-az",
  "pickleball-court-installation-glendale-az",
  "padel-court-builder-glendale-az",
  "bocce-court-installation-glendale-az",
  "court-builder-peoria-az",
  "court-builder-tempe-az",
] as const;

export type PropertyManagementServiceSlug = (typeof PROPERTY_MANAGEMENT_SERVICE_SLUGS)[number];

const SERVICE_LABELS: Record<PropertyManagementServiceSlug, string> = {
  "court-builders-boise-id": "Court Builders Boise, ID",
  "pickleball-court-builder-boise-id": "Pickleball Court Builder Boise, ID",
  "court-builder-meridian-id": "Court Builder Meridian, ID",
  "court-builder-nampa-id": "Court Builder Nampa, ID",
  "court-builder-caldwell-id": "Court Builder Caldwell, ID",
  "court-builder-middleton-id": "Court Builder Middleton, ID",
  "court-builder-star-id": "Court Builder Star, ID",
  "court-builder-eagle-id": "Court Builder Eagle, ID",
  "court-builder-scottsdale-az": "Court Builder Scottsdale, AZ",
  "tennis-court-contractor-scottsdale-az": "Tennis Court Contractor Scottsdale, AZ",
  "basketball-court-installation-scottsdale-az": "Basketball Court Installation Scottsdale, AZ",
  "pickleball-court-installation-scottsdale-az": "Pickleball Court Installation Scottsdale, AZ",
  "bocce-court-builder-scottsdale-az": "Bocce Court Builder Scottsdale, AZ",
  "padel-court-builder-scottsdale-az": "Padel Court Builder Scottsdale, AZ",
  "court-builder-phoenix-az": "Court Builder Phoenix, AZ",
  "pickleball-court-builder-phoenix-az": "Pickleball Court Builder Phoenix, AZ",
  "tennis-court-builders-phoenix-az": "Tennis Court Builders Phoenix, AZ",
  "basketball-court-construction-phoenix-az": "Basketball Court Construction Phoenix, AZ",
  "bocce-court-installation-phoenix-az": "Bocce Court Installation Phoenix, AZ",
  "padel-court-builder-phoenix-az": "Padel Court Builder Phoenix, AZ",
  "court-builder-mesa-az": "Court Builder Mesa, AZ",
  "pickleball-court-builders-mesa-az": "Pickleball Court Builders Mesa, AZ",
  "court-builder-gilbert-az": "Court Builder Gilbert, AZ",
  "tennis-court-contractor-gilbert-az": "Tennis Court Contractor Gilbert, AZ",
  "basketball-court-installation-gilbert-az": "Basketball Court Installation Gilbert, AZ",
  "pickleball-court-builder-gilbert-az": "Pickleball Court Builder Gilbert, AZ",
  "bocce-court-installation-gilbert-az": "Bocce Court Installation Gilbert, AZ",
  "padel-court-builder-gilbert-az": "Padel Court Builder Gilbert, AZ",
  "court-builder-chandler-az": "Court Builder Chandler, AZ",
  "basketball-court-builder-chandler-az": "Basketball Court Builder Chandler, AZ",
  "tennis-court-builder-chandler-az": "Tennis Court Builder Chandler, AZ",
  "pickleball-court-builder-chandler-az": "Pickleball Court Builder Chandler, AZ",
  "padel-court-builder-chandler-az": "Padel Court Builder Chandler, AZ",
  "bocce-court-builder-chandler-az": "Bocce Court Builder Chandler, AZ",
  "racquetball-courts-chandler-az": "Racquetball Courts Chandler, AZ",
  "court-builder-glendale-az": "Court Builder Glendale, AZ",
  "basketball-court-builder-glendale-az": "Basketball Court Builder Glendale, AZ",
  "tennis-court-construction-glendale-az": "Tennis Court Construction Glendale, AZ",
  "pickleball-court-installation-glendale-az": "Pickleball Court Installation Glendale, AZ",
  "padel-court-builder-glendale-az": "Padel Court Builder Glendale, AZ",
  "bocce-court-installation-glendale-az": "Bocce Court Installation Glendale, AZ",
  "court-builder-peoria-az": "Court Builder Peoria, AZ",
  "court-builder-tempe-az": "Court Builder Tempe, AZ",
};

export const PROPERTY_MANAGEMENT_SERVICE_NAV_LINKS = PROPERTY_MANAGEMENT_SERVICE_SLUGS.map(
  (slug) => ({
    slug,
    label: SERVICE_LABELS[slug],
    href: pmServicePagePath(slug),
  }),
);

/** Nested flyout under Services — empty after site trim (overview linked from parent row). */
export const PROPERTY_MANAGEMENT_SERVICE_SUB_NAV_LINKS: typeof PROPERTY_MANAGEMENT_SERVICE_NAV_LINKS =
  [];

export function isPropertyManagementServiceSlug(slug: string): slug is PropertyManagementServiceSlug {
  return (PROPERTY_MANAGEMENT_SERVICE_SLUGS as readonly string[]).includes(slug);
}
