import { HOMEPAGE_SIDEBAR_LABEL } from "@/lib/business";
import {
  PROPERTY_MANAGEMENT_SERVICE_NAV_LINKS,
  isPropertyManagementServiceSlug,
} from "@/lib/property-management-services-nav";

const SCOTTSDALE_CHILD_SLUGS = new Set([
  "tennis-court-contractor-scottsdale-az",
  "basketball-court-installation-scottsdale-az",
  "pickleball-court-installation-scottsdale-az",
  "bocce-court-builder-scottsdale-az",
  "padel-court-builder-scottsdale-az",
]);
const PHOENIX_CHILD_SLUGS = new Set([
  "pickleball-court-builder-phoenix-az",
  "tennis-court-builders-phoenix-az",
  "basketball-court-construction-phoenix-az",
  "bocce-court-installation-phoenix-az",
  "padel-court-builder-phoenix-az",
]);
const MESA_CHILD_SLUGS = new Set(["pickleball-court-builders-mesa-az"]);
const GILBERT_CHILD_SLUGS = new Set([
  "tennis-court-contractor-gilbert-az",
  "basketball-court-installation-gilbert-az",
  "pickleball-court-builder-gilbert-az",
  "bocce-court-installation-gilbert-az",
  "padel-court-builder-gilbert-az",
]);
const GLENDALE_CHILD_SLUGS = new Set([
  "basketball-court-builder-glendale-az",
  "tennis-court-construction-glendale-az",
  "pickleball-court-installation-glendale-az",
  "padel-court-builder-glendale-az",
  "bocce-court-installation-glendale-az",
]);
const CHANDLER_CHILD_SLUGS = new Set([
  "basketball-court-builder-chandler-az",
  "tennis-court-builder-chandler-az",
  "pickleball-court-builder-chandler-az",
  "padel-court-builder-chandler-az",
  "bocce-court-builder-chandler-az",
  "racquetball-courts-chandler-az",
]);

/** Sidebar: homepage plus other PM service pages. */
export function getPropertyManagementServiceSidebarLinks(currentSlug: string) {
  if (currentSlug === "pickleball-court-builder-boise-id") {
    return [
      { href: "/", label: "Hatz Court Builders" },
      { href: "/court-builders-boise-id/", label: "Court Builder Boise" },
    ];
  }

  const isArizonaPage = currentSlug.includes("-az");
  const isIdahoCityPage =
    currentSlug === "court-builders-boise-id" || currentSlug.startsWith("court-builder-");
  const isCourtBuilderCityPage =
    currentSlug.startsWith("court-builder-") ||
    currentSlug === "court-builders-boise-id" ||
    isArizonaPage;
  const homeLinkLabel = isCourtBuilderCityPage ? "Best Court Builders" : HOMEPAGE_SIDEBAR_LABEL;
  const meridian = { href: "/", label: homeLinkLabel };
  const services = PROPERTY_MANAGEMENT_SERVICE_NAV_LINKS.filter(
    (link) => link.slug !== currentSlug,
  )
    .filter((link) => {
      if (SCOTTSDALE_CHILD_SLUGS.has(currentSlug)) {
        return link.slug === "court-builder-scottsdale-az" || SCOTTSDALE_CHILD_SLUGS.has(link.slug);
      }
      if (MESA_CHILD_SLUGS.has(currentSlug)) {
        return link.slug === "court-builder-mesa-az" || MESA_CHILD_SLUGS.has(link.slug);
      }
      if (GILBERT_CHILD_SLUGS.has(currentSlug)) {
        return link.slug === "court-builder-gilbert-az" || GILBERT_CHILD_SLUGS.has(link.slug);
      }
      if (CHANDLER_CHILD_SLUGS.has(currentSlug)) {
        return link.slug === "court-builder-chandler-az" || CHANDLER_CHILD_SLUGS.has(link.slug);
      }
      if (GLENDALE_CHILD_SLUGS.has(currentSlug)) {
        return link.slug === "court-builder-glendale-az" || GLENDALE_CHILD_SLUGS.has(link.slug);
      }
      if (isIdahoCityPage && !isArizonaPage) {
        return (
          link.slug === "court-builders-boise-id" ||
          (link.slug.startsWith("court-builder-") && link.slug.endsWith("-id"))
        );
      }
      if (!isArizonaPage) return true;
      if (!link.slug.includes("-az")) return false;
      if (PHOENIX_CHILD_SLUGS.has(currentSlug)) {
        return link.slug === "court-builder-phoenix-az" || PHOENIX_CHILD_SLUGS.has(link.slug);
      }
      const currentIsScottsdaleHubOrChild =
        currentSlug === "court-builder-scottsdale-az" || SCOTTSDALE_CHILD_SLUGS.has(currentSlug);
      if (SCOTTSDALE_CHILD_SLUGS.has(link.slug) && !currentIsScottsdaleHubOrChild) {
        return false;
      }
      const currentIsPhoenixHubOrChild =
        currentSlug === "court-builder-phoenix-az" || PHOENIX_CHILD_SLUGS.has(currentSlug);
      if (PHOENIX_CHILD_SLUGS.has(link.slug) && !currentIsPhoenixHubOrChild) {
        return false;
      }
      const currentIsMesaHubOrChild =
        currentSlug === "court-builder-mesa-az" || MESA_CHILD_SLUGS.has(currentSlug);
      if (MESA_CHILD_SLUGS.has(link.slug) && !currentIsMesaHubOrChild) {
        return false;
      }
      const currentIsGilbertHubOrChild =
        currentSlug === "court-builder-gilbert-az" || GILBERT_CHILD_SLUGS.has(currentSlug);
      if (GILBERT_CHILD_SLUGS.has(link.slug) && !currentIsGilbertHubOrChild) {
        return false;
      }
      const currentIsChandlerHubOrChild =
        currentSlug === "court-builder-chandler-az" || CHANDLER_CHILD_SLUGS.has(currentSlug);
      if (CHANDLER_CHILD_SLUGS.has(link.slug) && !currentIsChandlerHubOrChild) {
        return false;
      }
      const currentIsGlendaleHubOrChild =
        currentSlug === "court-builder-glendale-az" || GLENDALE_CHILD_SLUGS.has(currentSlug);
      if (GLENDALE_CHILD_SLUGS.has(link.slug) && !currentIsGlendaleHubOrChild) {
        return false;
      }
      return true;
    })
    .map(({ href, label }) => ({ href, label }));

  return [meridian, ...services];
}

export { isPropertyManagementServiceSlug };
