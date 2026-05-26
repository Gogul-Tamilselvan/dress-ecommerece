import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { TrustFeatures } from "@/components/sections/TrustFeatures";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { FestiveBanner } from "@/components/sections/FestiveBanner";
import { NewCollections } from "@/components/sections/NewCollections";
import { RealLooks } from "@/components/sections/RealLooks";
import { OccasionGrid } from "@/components/sections/OccasionGrid";
import { WatchAndShop } from "@/components/sections/WatchAndShop";
import { Testimonials } from "@/components/sections/Testimonials";
import { Newsletter } from "@/components/sections/Newsletter";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustFeatures />
      <CategoryGrid />
      <ProductShowcase />
      <FestiveBanner />
      <NewCollections />
      <RealLooks />
      <OccasionGrid />
      <WatchAndShop />
      <Testimonials />
      <Newsletter />
    </>
  );
}
