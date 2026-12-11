import { PageHeroCtaButtons } from "@/components/layout/page-hero-cta-buttons";
import { ServicePageBentoGallery } from "@/components/landing/service-page-bento-gallery";
import type { PropertyGalleryImage } from "@/lib/property-management-gallery-section";

export function PropertyManagementGallerySection({
  eyebrow,
  heading,
  subheading,
  images,
  className = "",
}: {
  eyebrow: string;
  heading: string;
  subheading: string;
  images: readonly PropertyGalleryImage[];
  className?: string;
}) {
  if (images.length === 0) return null;

  return (
    <section
      className={`property-management-gallery-section section-pad pb-36 md:pb-48 relative overflow-x-clip bg-zen-rice text-zen-espresso light:bg-zen-rice light:text-zen-espresso ${className}`.trim()}
      aria-labelledby="property-management-gallery-heading"
    >
      <div className="shell relative z-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
          <div className="text-center text-black">
            <p className="section-eyebrow !text-black">{eyebrow}</p>
            <h2
              id="property-management-gallery-heading"
              className="text-balance font-heading text-3xl font-bold tracking-wide text-black md:text-4xl lg:text-5xl xl:text-6xl xl:font-extrabold"
            >
              {heading}
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-black/90 sm:text-lg">
              {subheading}
            </p>
            <PageHeroCtaButtons
              align="center"
              onDark={false}
              secondaryHref="#property-management-booking-form"
              className="mx-auto"
              secondaryClassName="!border-zen-espresso !text-zen-espresso hover:!bg-zen-espresso hover:!text-white focus-visible:!outline-zen-espresso"
            />
          </div>

          <ServicePageBentoGallery images={images} />
        </div>
      </div>
    </section>
  );
}
