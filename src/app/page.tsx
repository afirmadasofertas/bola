import { Header } from "@/components/adidas/header";
import { PromoStorySections } from "@/components/adidas/promo-story-sections";
import { ProductStory } from "@/components/adidas/product-story";
import { SiteFooter } from "@/components/adidas/site-footer";
import { WorldCupHero } from "@/components/adidas/world-cup-hero";
import { WorldwideProvider } from "@/hooks/useWorldwide";

export default function Home() {
  return (
    <div className="page-container">
      <WorldwideProvider>
        <Header />

        <WorldCupHero />

        <PromoStorySections />

        <ProductStory variantId="pro" />

        <SiteFooter />
      </WorldwideProvider>
    </div>
  );
}
