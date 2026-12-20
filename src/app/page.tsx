import Hero from '@/components/sections/Hero';
import FeaturedCategories from '@/components/sections/FeaturedCategories';
import CategoryProductRow from '@/components/sections/CategoryProductRow';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BlogSection from '@/components/sections/BlogSection';
import EventsSection from '@/components/sections/EventsSection';
import MagicProcessing from '@/components/sections/MagicProcessing';
import { prisma } from '@/lib/db';

export default async function Home() {
  const [rowCategories, storeSetting] = await Promise.all([
    prisma.category.findMany({
      where: { showAsProductRow: true, isVisible: true },
      orderBy: { productRowOrder: "asc" },
    }),
    prisma.storeSetting.findUnique({
      where: { id: "global" },
    }),
  ]);

  const showHero = storeSetting?.showHero ?? true;
  const showFeaturedCategories = storeSetting?.showFeaturedCategories ?? true;
  const showProductRows = storeSetting?.showProductRows ?? true;
  const showTestimonials = storeSetting?.showTestimonials ?? true;
  const showBlogSection = storeSetting?.showBlogSection ?? true;
  const showEventsSection = storeSetting?.showEventsSection ?? true;
  const showMagicProcessing = storeSetting?.showMagicProcessing ?? true;

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://zaynoora.store";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Zaynoora Olive",
    "image": `${appUrl}/logo.png`,
    "@id": appUrl,
    "url": appUrl,
    "description": "100% pure first cold-pressed Extra Virgin Olive Oil and curated organic wellness products.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gulberg III",
      "addressLocality": "Lahore",
      "addressCountry": "PK"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    },
    "priceRange": "Rs."
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {showHero && <Hero />}
      {showFeaturedCategories && <FeaturedCategories />}
      {showProductRows &&
        rowCategories.map((cat, index) => (
          <CategoryProductRow key={cat.id} title={cat.name} categorySlug={cat.slug} isAlternate={index % 2 === 0} />
        ))}
      {showTestimonials && <TestimonialsSection />}
      {showBlogSection && <BlogSection />}
      {showEventsSection && <EventsSection />}
      {showMagicProcessing && <MagicProcessing />}
    </main>
  );
}
