import { CartDrawer } from '@/components/cart/cart-drawer';
import { BrandStory } from '@/components/home/brand-story';
import { Experience } from '@/components/home/experience';
import { Hero } from '@/components/home/hero';
import { QuickSafetyStrip } from '@/components/home/quick-safety-strip';
import { ProductCatalog } from '@/components/home/product-catalog';
import { SafetyComplianceSection } from '@/components/home/safety-compliance';
import { LanternVideoShowcase } from '@/components/home/lantern-video-showcase';
import { TrustBadges } from '@/components/home/trust-badges';
import { CustomerReviews } from '@/components/home/customer-reviews';
import { NewYearCampaign } from '@/components/home/new-year-campaign';
import { FaqSection } from '@/components/home/faq-section';
import { StickyBuyBar } from '@/components/home/sticky-buy-bar';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* 1. Hero with Instant Video & Wish Customizer in Top Fold */}
        <Hero />

        {/* 2. Quick Safety & Legal Certification Ribbon */}
        <QuickSafetyStrip />

        {/* 3. Product Catalog directly accessible right at the top */}
        <ProductCatalog />

        {/* 4. Official Indian Legal Status & Flight Safety Hub */}
        <SafetyComplianceSection />

        {/* 5. Full Cinematic Sky Lantern Festival Video Experience */}
        <LanternVideoShowcase />

        {/* 6. Comparative Safety Matrix vs Dangerous Roadside Copies */}
        <TrustBadges />

        {/* 7. The Midnight Flight Experience */}
        <Experience />

        {/* 8. Craft Heritage & Ethical Materials */}
        <BrandStory />

        {/* 9. Verified Customer Reviews & Testimonials */}
        <CustomerReviews />

        {/* 10. Midnight 2027 Countdown Campaign */}
        <NewYearCampaign />

        {/* 11. Store & Order FAQs */}
        <FaqSection />
      </main>
      <SiteFooter />
      <CartDrawer />
      <StickyBuyBar />
    </>
  );
}
